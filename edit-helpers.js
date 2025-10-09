// Reusable edit presentation helpers

async function beginEdit(manager, user, element, position) {
    await user.goOnline();
    const shouldScroll = !manager.anyEditsVisible();
    user.createCursor(element, position);
    if (shouldScroll) {
        manager.scrollToElement(element);
        await sleep(700);
    }
    await sleep(300);
}

async function finishEdit(user, spans = []) {
    await sleep(randomBetween(1000, 2000));

    // Clean up any remaining spans (though they're usually already destroyed)
    for (const span of spans) {
        try {
            unwrapSpan(span);
        } catch (error) {
            // Span might already be removed from DOM, that's ok
            logger.debug(`Failed to unwrap span:`, error);
        }
    }

    // goOffline will remove cursor, so we don't need to do it here
    await user.goOffline();
}

// Core editing operations that return spans for highlighting

async function fixDuplicatesInPlace(p, user) {
    // Loop: find and fix one duplicate at a time
    let duplicatesFixed = 0;

    while (true) {
        const text = p.textContent;
        const words = text.split(/\s+/);

        if (duplicatesFixed === 0) {
            logger.debug(`[${user.id}] Analyzing text: "${text.substring(0, 100)}${text.length > 100 ? '...' : ''}"`);
            logger.debug(`[${user.id}] Found ${words.length} words to check`);
        }

        let prevClean = '';
        let firstDuplicateIndex = -1;
        let firstDuplicatePosition = 0;
        let firstDuplicateLength = 0;
        let firstDuplicateWord = '';
        let currentPos = 0;

        // Find the FIRST consecutive duplicate
        for (let i = 0; i < words.length; i++) {
            const word = words[i];
            const clean = word.toLowerCase().replace(/[.,!?;]/g, '');

            // Check if this word is the same as the previous word (consecutive duplicate)
            if (clean === prevClean && clean.length > 0) {
                // Found first consecutive duplicate!
                firstDuplicateIndex = i;
                firstDuplicatePosition = currentPos;
                firstDuplicateLength = word.length;
                firstDuplicateWord = word;

                logger.debug(`[${user.id}] Found consecutive duplicate at index ${i}: word="${word}", clean="${clean}", previous="${prevClean}"`);
                break;
            }

            prevClean = clean;
            currentPos += word.length + 1; // +1 for space
        }

        // No more duplicates found
        if (firstDuplicateIndex === -1) {
            if (duplicatesFixed > 0) {
                logger.debug(`[${user.id}] Removed ${duplicatesFixed} duplicate word(s) - no more duplicates found`);
            }
            return [];
        }

        // Move cursor to this duplicate
        user.createCursor(p, firstDuplicatePosition);

        // Wrap and remove this one duplicate
        try {
            const span = wrapTextInSpan(p, firstDuplicatePosition, firstDuplicateLength, user.config.color);

            await sleep(300);

            // Remove the duplicate word by rebuilding without it
            words.splice(firstDuplicateIndex, 1);
            const newText = words.join(' ');
            p.textContent = newText;

            duplicatesFixed++;

            // Count remaining duplicates for logging
            const remaining = countRemainingDuplicates(words);
            logger.debug(`[${user.id}] Removed word "${firstDuplicateWord}" - ${remaining} more duplicate(s) remaining`);
            logger.debug(`[${user.id}] Text now: "${newText.substring(0, 100)}${newText.length > 100 ? '...' : ''}"`);

            await sleep(300);
        } catch (error) {
            logger.debug(`Failed to wrap/remove duplicate at position ${firstDuplicatePosition}:`, error);
            // If we can't wrap/remove this one, remove it without highlighting
            words.splice(firstDuplicateIndex, 1);
            p.textContent = words.join(' ');
            duplicatesFixed++;
        }
    }
}

// Helper function to count how many consecutive duplicates remain
function countRemainingDuplicates(words) {
    let prevClean = '';
    let count = 0;

    for (const word of words) {
        const clean = word.toLowerCase().replace(/[.,!?;]/g, '');
        // Only count if this word is the same as the previous word (consecutive)
        if (clean === prevClean && clean.length > 0) {
            count++;
        }
        prevClean = clean;
    }

    return count;
}

async function fixCapitalizationInPlace(p, user) {
    // Loop: find and fix one capitalization issue at a time
    let lettersFixed = 0;

    while (true) {
        const text = p.textContent;
        const regex = /([.!?])\s+([a-z])/;
        const match = text.match(regex);

        // No more capitalization issues found
        if (!match) {
            if (lettersFixed > 0) {
                logger.debug(`[${user.id}] Capitalized ${lettersFixed} letter(s)`);
            }
            return [];
        }

        // Found one - wrap and capitalize it
        const letterPosition = match.index + match[1].length + 1; // Position of lowercase letter
        const lowercaseLetter = match[2];

        // Move cursor to this letter
        user.createCursor(p, letterPosition);

        try {
            const span = wrapTextInSpan(p, letterPosition, 1, user.config.color);

            await sleep(300);

            // Capitalize just this one letter
            const newText = text.substring(0, letterPosition) +
                           lowercaseLetter.toUpperCase() +
                           text.substring(letterPosition + 1);
            p.textContent = newText;

            lettersFixed++;

            // Count remaining issues for logging
            const remaining = (newText.match(/([.!?])\s+([a-z])/g) || []).length;
            if (remaining > 0) {
                logger.debug(`[${user.id}] Capitalized '${lowercaseLetter}' (${remaining} more remaining)`);
            }

            await sleep(300);
        } catch (error) {
            logger.debug(`Failed to wrap/capitalize letter at position ${letterPosition}:`, error);
            // If we can't wrap, capitalize it anyway
            const newText = text.substring(0, letterPosition) +
                           lowercaseLetter.toUpperCase() +
                           text.substring(letterPosition + 1);
            p.textContent = newText;
            lettersFixed++;
        }
    }
}
