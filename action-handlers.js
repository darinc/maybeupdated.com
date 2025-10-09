// Action handlers - each handles a specific action type
// All handlers receive (manager, user, action) and return true/false

async function handleResetAction(manager, user, action) {
    const p = document.getElementById(`paragraph-${action.paragraphId}`);
    const paragraphId = action.paragraphId;

    // Check if paragraph is locked
    if (manager.lockedParagraphs.has(paragraphId)) {
        return false; // Someone else is editing this paragraph
    }

    if (p) {
        manager.lockedParagraphs.add(paragraphId); // Lock it
        await user.goOnline();
        logger.info(`[${user.id}] Resetting paragraph ${paragraphId}`);

        // Check if we need to scroll BEFORE creating cursor
        const shouldScroll = !manager.anyEditsVisible();

        user.createCursor(p, 0);

        // Scroll to edit if no edits were visible
        if (shouldScroll) {
            manager.scrollToElement(p);
            await sleep(700); // Wait for scroll animation
        }

        await sleep(500);
        p.style.backgroundColor = user.config.color + '20';
        await sleep(300);
        p.textContent = DOCUMENT_CONTENT[paragraphId].text;
        await sleep(randomBetween(500, 1500));
        user.removeCursor();
        p.style.backgroundColor = '';
        await user.goOffline();
        manager.lockedParagraphs.delete(paragraphId); // Unlock
        return true;
    }
    manager.lockedParagraphs.delete(paragraphId); // Unlock if failed
    return false;
}

async function handleRewriteAction(manager, user, action) {
    const p = document.getElementById(`paragraph-${action.paragraphId}`);
    const paragraphId = action.paragraphId;

    // Check if paragraph is locked
    if (manager.lockedParagraphs.has(paragraphId)) {
        return false; // Someone else is editing this paragraph
    }

    if (p) {
        manager.lockedParagraphs.add(paragraphId); // Lock it
        await user.goOnline();
        logger.info(`[${user.id}] Rewriting paragraph ${paragraphId}`);

        // Check if we need to scroll BEFORE creating cursor
        const shouldScroll = !manager.anyEditsVisible();

        user.createCursor(p, 0);

        // Scroll to edit if no edits were visible
        if (shouldScroll) {
            manager.scrollToElement(p);
            await sleep(700); // Wait for scroll animation
        }

        // Highlight the entire paragraph
        const originalText = p.textContent;
        p.style.backgroundColor = user.config.color + '20';
        await sleep(500);

        // Delete all text at once
        p.textContent = '';
        await sleep(300);

        // Create an empty text node for typeText to work with
        const textNode = document.createTextNode('');
        p.appendChild(textNode);

        // Type the new text from DOCUMENT_CONTENT
        const newText = DOCUMENT_CONTENT[paragraphId].text;
        await user.typeText(p, newText, { node: 0, offset: 0 });

        await sleep(randomBetween(500, 1500));
        user.removeCursor();
        p.style.backgroundColor = '';
        await user.goOffline();
        manager.lockedParagraphs.delete(paragraphId); // Unlock
        return true;
    }
    manager.lockedParagraphs.delete(paragraphId); // Unlock if failed
    return false;
}

async function handleDisconnectAction(manager, user, action) {
    const disconnectTime = randomBetween(action.minTime, action.maxTime);
    logger.info(`[${user.id}] Disconnecting for ${(disconnectTime/1000).toFixed(1)}s`);
    await user.goOffline();
    await sleep(disconnectTime);
    return true;
}

async function handleDeduplicateAction(manager, user, action) {
    // Copy editor removes duplicates - check first before going online
    for (let i = 0; i < DOCUMENT_CONTENT.length; i++) {
        // Skip if paragraph is locked
        if (manager.lockedParagraphs.has(i)) {
            continue;
        }

        const p = document.getElementById(`paragraph-${i}`);
        if (p) {
            const text = p.textContent;
            const words = text.split(/\s+/);
            const seen = new Set();
            const deduped = [];
            let firstDuplicatePosition = -1;
            let currentPosition = 0;

            let prevClean = '';
            for (const word of words) {
                const clean = word.toLowerCase().replace(/[.,!?;]/g, '');
                // Only keep if: not seen OR (is short word AND not immediately repeated)
                if (!seen.has(clean) || (clean.length < 3 && clean !== prevClean)) {
                    deduped.push(word);
                    seen.add(clean);
                    prevClean = clean;
                    currentPosition += word.length + 1; // +1 for space
                } else {
                    // This is a duplicate - record position if it's the first
                    if (firstDuplicatePosition === -1) {
                        firstDuplicatePosition = currentPosition;
                    }
                }
            }

            const newText = deduped.join(' ');
            // Only proceed if the text actually changes
            if (deduped.length < words.length && newText !== text) {
                // Lock the paragraph
                manager.lockedParagraphs.add(i);

                // Found duplicates - now go online
                await user.goOnline();
                logger.info(`[${user.id}] Found duplicates in paragraph ${i}, fixing...`);

                // Check if we need to scroll BEFORE creating cursor
                const shouldScroll = !manager.anyEditsVisible();

                // Position cursor at first duplicate word
                const cursorPosition = firstDuplicatePosition >= 0 ? firstDuplicatePosition : 0;
                user.createCursor(p, cursorPosition);

                // Scroll to edit if no edits were visible
                if (shouldScroll) {
                    manager.scrollToElement(p);
                    await sleep(700); // Wait for scroll animation
                }

                await sleep(500);

                // Wrap duplicate words in highlighted spans
                const duplicateSpans = [];
                const words = text.split(/\s+/);
                const seenForHighlight = new Set();
                let currentPos = 0;
                let prevCleanForHighlight = '';

                for (const word of words) {
                    const clean = word.toLowerCase().replace(/[.,!?;]/g, '');
                    // If this word is a duplicate (seen before OR immediate repeat of short word)
                    if (seenForHighlight.has(clean) || (clean.length < 3 && clean === prevCleanForHighlight)) {
                        // Wrap this duplicate word
                        const span = wrapTextInSpan(p, currentPos, word.length, user.config.color);
                        if (span) duplicateSpans.push(span);
                    }
                    seenForHighlight.add(clean);
                    prevCleanForHighlight = clean;
                    currentPos += word.length + 1; // +1 for space
                }

                await sleep(500);

                // Replace with deduplicated text
                p.textContent = newText;

                await sleep(500);
                user.removeCursor();

                // Unwrap all duplicate spans (they're already removed but cleanup)
                for (const span of duplicateSpans) {
                    unwrapSpan(span);
                }

                await user.goOffline();
                manager.lockedParagraphs.delete(i); // Unlock
                return true;
            }
        }
    }
    // Don't come online if no duplicates found
    logger.debug(`[${user.id}] No duplicates found`);
    return false;
}

async function handleCapitalizeAction(manager, user, action) {
    // Copy editor fixes capitalization - check first before going online
    for (let i = 0; i < DOCUMENT_CONTENT.length; i++) {
        // Skip if paragraph is locked
        if (manager.lockedParagraphs.has(i)) {
            continue;
        }

        const p = document.getElementById(`paragraph-${i}`);
        if (p) {
            const text = p.textContent;
            // Look for periods/question marks/exclamation followed by space and lowercase letter
            const capitalizationNeeded = /([.!?])\s+([a-z])/;
            const match = text.match(capitalizationNeeded);

            if (match) {
                // Lock the paragraph
                manager.lockedParagraphs.add(i);

                // Found capitalization issue - now go online
                await user.goOnline();
                logger.info(`[${user.id}] Found capitalization issue in paragraph ${i}, fixing...`);

                // Check if we need to scroll BEFORE creating cursor
                const shouldScroll = !manager.anyEditsVisible();

                // Position cursor at the lowercase letter that needs capitalizing
                const cursorPosition = match.index + match[1].length + 1; // After punctuation and space
                user.createCursor(p, cursorPosition);

                // Scroll to edit if no edits were visible
                if (shouldScroll) {
                    manager.scrollToElement(p);
                    await sleep(700); // Wait for scroll animation
                }

                await sleep(500);

                // Find and wrap all lowercase letters that need capitalizing
                const capitalizeSpans = [];
                const regex = /([.!?])\s+([a-z])/g;
                let matchResult;

                while ((matchResult = regex.exec(text)) !== null) {
                    // Wrap just the lowercase letter (not the punctuation/space)
                    const letterPosition = matchResult.index + matchResult[1].length + 1; // After punctuation and space
                    const span = wrapTextInSpan(p, letterPosition, 1, user.config.color);
                    if (span) capitalizeSpans.push(span);
                }

                await sleep(500);

                // Fix all capitalization issues
                const newText = text.replace(/([.!?])\s+([a-z])/g, (match, punctuation, letter) => {
                    return punctuation + ' ' + letter.toUpperCase();
                });
                p.textContent = newText;

                await sleep(500);
                user.removeCursor();

                // Unwrap all capitalized letter spans
                for (const span of capitalizeSpans) {
                    unwrapSpan(span);
                }

                await user.goOffline();
                manager.lockedParagraphs.delete(i); // Unlock
                return true;
            }
        }
    }
    // Don't come online if no capitalization issues found
    logger.debug(`[${user.id}] No capitalization issues found`);
    return false;
}

async function handleCopyEditAction(manager, user, action) {
    // Copy editor checks one paragraph for ALL issues and fixes them

    // Pick a random paragraph to check
    const paragraphIds = [];
    for (let i = 0; i < DOCUMENT_CONTENT.length; i++) {
        if (!manager.lockedParagraphs.has(i)) {
            paragraphIds.push(i);
        }
    }

    if (paragraphIds.length === 0) {
        logger.debug(`[${user.id}] No unlocked paragraphs available`);
        return false;
    }

    const paragraphId = paragraphIds[Math.floor(Math.random() * paragraphIds.length)];
    const p = document.getElementById(`paragraph-${paragraphId}`);

    if (!p) return false;

    // Quick check: does this paragraph need any fixes?
    const text = p.textContent;

    // Check for consecutive duplicates only
    const words = text.split(/\s+/);
    let hasDuplicates = false;
    let prevClean = '';
    let firstDuplicatePosition = -1;
    let currentPos = 0;

    for (const word of words) {
        const clean = word.toLowerCase().replace(/[.,!?;]/g, '');
        // Only check for consecutive duplicates (same word right after itself)
        if (clean === prevClean && clean.length > 0) {
            hasDuplicates = true;
            if (firstDuplicatePosition === -1) {
                firstDuplicatePosition = currentPos;
            }
        }
        prevClean = clean;
        currentPos += word.length + 1;
    }

    // Check for capitalization issues
    const capitalMatch = text.match(/([.!?])\s+([a-z])/);
    const hasCapitalizationIssues = !!capitalMatch;
    const firstCapitalPosition = capitalMatch ? capitalMatch.index + capitalMatch[1].length + 1 : -1;

    // If no issues, don't lock paragraph
    if (!hasDuplicates && !hasCapitalizationIssues) {
        logger.debug(`[${user.id}] No copy editing issues found in paragraph ${paragraphId}`);
        return false;
    }

    // Determine first issue position for cursor
    let firstIssuePosition = 0;
    if (firstDuplicatePosition >= 0 && firstCapitalPosition >= 0) {
        firstIssuePosition = Math.min(firstDuplicatePosition, firstCapitalPosition);
    } else if (firstDuplicatePosition >= 0) {
        firstIssuePosition = firstDuplicatePosition;
    } else if (firstCapitalPosition >= 0) {
        firstIssuePosition = firstCapitalPosition;
    }

    // Lock the paragraph
    manager.lockedParagraphs.add(paragraphId);

    // Log what we found
    const issueTypes = [];
    if (hasDuplicates) issueTypes.push('duplicates');
    if (hasCapitalizationIssues) issueTypes.push('capitalization');
    logger.info(`[${user.id}] Copy editing paragraph ${paragraphId} - found: ${issueTypes.join(', ')}`);

    try {
        // Start editing
        await beginEdit(manager, user, p, firstIssuePosition);

        // Fix all issues found (one at a time)
        if (hasDuplicates) {
            logger.debug(`[${user.id}] Fixing duplicates...`);
            await fixDuplicatesInPlace(p, user);
        }

        if (hasCapitalizationIssues) {
            logger.debug(`[${user.id}] Fixing capitalization...`);
            await fixCapitalizationInPlace(p, user);
        }

        // Finish editing
        await finishEdit(user);
    } catch (error) {
        logger.error(`[${user.id}] Error during copy edit:`, error);
        // Ensure we clean up even if error occurred
        user.removeCursor();
        await user.goOffline();
    } finally {
        // Always unlock the paragraph
        manager.lockedParagraphs.delete(paragraphId);
    }

    return true;
}

async function handleFindReplaceAction(manager, user, action) {
    // Find and replace action - search first before going online
    for (let i = 0; i < DOCUMENT_CONTENT.length; i++) {
        // Skip if paragraph is locked
        if (manager.lockedParagraphs.has(i)) {
            continue;
        }

        const p = document.getElementById(`paragraph-${i}`);
        if (p && action.find.test(p.textContent)) {
            const match = p.textContent.match(action.find);
            if (match) {
                const pos = manager.findTextInParagraph(i, match[0]);
                if (pos) {
                    // Lock the paragraph
                    manager.lockedParagraphs.add(i);

                    // Found a match - now go online
                    await user.goOnline();

                    // Handle backreferences like $1, $2, etc.
                    const replacementText = match[0].replace(action.find, action.replace);
                    logger.info(`[${user.id}] Replacing "${match[0]}" with "${replacementText}" in paragraph ${i}`);

                    // Check if we need to scroll BEFORE creating cursor
                    const shouldScroll = !manager.anyEditsVisible();

                    user.createCursor(pos.element, pos.offset);

                    // Scroll to edit if no edits were visible
                    if (shouldScroll) {
                        manager.scrollToElement(pos.element);
                        await sleep(700); // Wait for scroll animation
                    }

                    await sleep(300);

                    // Wrap the text to be replaced in a highlighted span
                    const highlightSpan = wrapTextInSpan(pos.element, pos.offset, pos.length, user.config.color);

                    if (highlightSpan) {
                        // Update position to point to text inside span
                        const spanTextNode = highlightSpan.childNodes[0];
                        if (spanTextNode) {
                            // Delete highlighted text
                            await user.deleteText(highlightSpan, { node: 0, offset: 0 }, pos.length);

                            // Type replacement text (still highlighted)
                            await user.typeText(highlightSpan, replacementText, { node: 0, offset: 0 });
                        }
                    }

                    await sleep(randomBetween(500, 1500));
                    user.removeCursor();

                    // Remove highlight
                    if (highlightSpan) {
                        unwrapSpan(highlightSpan);
                    }

                    await user.goOffline();
                    manager.lockedParagraphs.delete(i); // Unlock
                    return true;
                }
            }
        }
    }
    // No match found - never went online
    return false;
}
