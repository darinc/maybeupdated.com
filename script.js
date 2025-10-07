document.addEventListener('DOMContentLoaded', () => {

    class User {
        constructor(id, config) {
            this.id = id;
            this.name = config.name;
            this.color = config.color;
            this.typingSpeed = config.typingSpeed;
            this.persona = config.persona;
            this.isOnline = false;
            this.isBusy = false;

            this.cursor = document.createElement('div');
            this.cursor.className = 'cursor';
            this.cursor.innerHTML = `<div class="cursor-bar" style="background-color: ${this.color};"></div><div class="cursor-label" style="background-color: ${this.color};">${this.name}</div>`;
            document.querySelector('.document-wrapper').appendChild(this.cursor);

            this.avatar = document.getElementById(`avatar-${this.id}`);
        }

        toggleOnline(status) {
            this.isOnline = status;
            this.avatar.classList.toggle('online', status);
            if (!status) this.cursor.classList.remove('visible');
        }

        async typeText(paragraph, index, text, docManager) {
            this.isBusy = true;
            const beforeText = paragraph.textContent.slice(0, index);
            const afterText = paragraph.textContent.slice(index);
            let insertedText = '';

            for (let i = 0; i < text.length; i++) {
                if (Math.random() < 0.08) {
                    const typoChar = String.fromCharCode(97 + Math.floor(Math.random() * 26));
                    insertedText += typoChar;
                    paragraph.textContent = beforeText + insertedText + afterText;
                    await this.sleep(this.typingSpeed * 1.5);
                    // Delete the typo
                    insertedText = insertedText.slice(0, -1);
                }
                insertedText += text[i];
                paragraph.textContent = beforeText + insertedText + afterText;
                docManager.updateCursorPosition(this.cursor, paragraph, index + insertedText.length);
                await this.sleep(this.typingSpeed * (Math.random() * 0.5 + 0.75));
            }
            this.isBusy = false;
        }

        async deleteText(paragraph, index, length, docManager) {
            this.isBusy = true;

            const originalText = paragraph.textContent;
            const targetText = originalText.substring(index, index + length);

            // Legal deletes faster
            const deleteSpeed = this.name === 'Legal' ? 20 : 50;
            const highlightDuration = this.name === 'Legal' ? 300 : 700;

            if (targetText) {
                paragraph.innerHTML = originalText.substring(0, index) +
                    `<span class="highlight" style="background-color:${this.color}40">${targetText}</span>` +
                    originalText.substring(index + length);
                await this.sleep(highlightDuration);
            }

            let currentText = paragraph.textContent;
            for (let i = length - 1; i >= 0; i--) {
                currentText = currentText.slice(0, index + i) + currentText.slice(index + i + 1);
                paragraph.textContent = currentText;
                docManager.updateCursorPosition(this.cursor, paragraph, index + i);
                await this.sleep(deleteSpeed);
            }
            this.isBusy = false;
        }
	
	// Inside the User class in script.js
        async rewriteText(paragraph, newText, docManager) {
            this.isBusy = true;

            const originalText = paragraph.textContent;
            const oldTextLength = originalText.length;

            if (oldTextLength > 0) {
                // Highlight the entire text
                paragraph.innerHTML = `<span class="highlight" style="background-color:${this.color}40">${originalText}</span>`;

                // Wait a moment with text highlighted
                const highlightDuration = this.name === 'Legal' ? 500 : 1000;
                await this.sleep(highlightDuration);

                // Delete all at once
                paragraph.textContent = '';
                docManager.updateCursorPosition(this.cursor, paragraph, 0);
                await this.sleep(200);
            }

            this.isBusy = false;

            // Then, type the new text
            await this.typeText(paragraph, 0, newText, docManager);
        }

        findDuplicatePhrases(text) {
            const minWords = 3; // Minimum phrase length
            const words = text.split(/\s+/);
            const duplicates = [];

            // Check phrases of different lengths (3-10 words)
            for (let phraseLen = minWords; phraseLen <= Math.min(10, words.length); phraseLen++) {
                for (let i = 0; i <= words.length - phraseLen; i++) {
                    const phrase = words.slice(i, i + phraseLen).join(' ');

                    // Count occurrences
                    const regex = new RegExp(phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
                    const matches = text.match(regex);

                    if (matches && matches.length > 1) {
                        duplicates.push({
                            phrase: phrase,
                            count: matches.length,
                            length: phraseLen
                        });
                    }
                }
            }

            // Sort by longest phrase first (most significant duplicates)
            return duplicates.sort((a, b) => b.length - a.length);
        }

        async highlightDuplicate(paragraph, firstPos, secondPos, length, docManager) {
            const text = paragraph.textContent;
            const before = text.substring(0, firstPos);
            const first = text.substring(firstPos, firstPos + length);
            const middle = text.substring(firstPos + length, secondPos);
            const second = text.substring(secondPos, secondPos + length);
            const after = text.substring(secondPos + length);

            paragraph.innerHTML =
                before +
                `<span class="highlight" style="background-color:${this.color}40">${first}</span>` +
                middle +
                `<span class="highlight" style="background-color:${this.color}40">${second}</span>` +
                after;
        }

        async deduplicateText(paragraph, docManager) {
            this.isBusy = true;
            const text = paragraph.textContent;

            // Find repeated phrases (3+ words)
            const duplicates = this.findDuplicatePhrases(text);

            if (duplicates.length > 0) {
                // Pick the first/most significant duplicate
                const dup = duplicates[0];

                // Find both occurrences
                const firstOccurrence = text.indexOf(dup.phrase);
                const secondOccurrence = text.indexOf(dup.phrase, firstOccurrence + 1);

                // Show both instances highlighted
                await this.highlightDuplicate(paragraph, firstOccurrence, secondOccurrence, dup.phrase.length, docManager);
                await this.sleep(1000);

                // Delete the second occurrence
                await this.deleteText(paragraph, secondOccurrence, dup.phrase.length, docManager);
            }

            this.isBusy = false;
        }

        sleep(ms) {
            return new Promise(resolve => setTimeout(resolve, ms));
        }
    }

    class DocumentManager {
        constructor(usersConfig, playbook) { // Modified constructor
            this.docContent = document.getElementById('document-content');

            // Populate document from content.js
            this.initializeDocument();

            this.paragraphs = Array.from(this.docContent.querySelectorAll('p'));
            this.lockedParagraphs = new Set();
            this.users = {};
            this.acceptBtn = document.getElementById('accept-btn');
            this.acceptStatus = document.getElementById('accept-status');
            this.activityTimeout = null;

            // Create per-user queues from the playbook
            this.userQueues = {};

            for (const id in usersConfig) {
                this.users[id] = new User(id, usersConfig[id]);
                this.userQueues[id] = [];
            }

            // Distribute playbook actions to user queues
            playbook.forEach(action => {
                if (this.userQueues[action.user]) {
                    this.userQueues[action.user].push(action);
                }
            });

            // Users start offline - they'll come online when they start editing
            // (toggleOnline is called in runUserEditor)

            this.termsAccepted = false;

            this.acceptBtn.addEventListener('click', () => {
                this.acceptBtn.disabled = true;
                this.acceptStatus.textContent = 'Terms accepted. Thank you!';
                this.termsAccepted = true;
            });
        }

        initializeDocument() {
            DOCUMENT_CONTENT.forEach(section => {
                const heading = document.createElement('h3');
                heading.textContent = section.heading;
                this.docContent.appendChild(heading);

                const paragraph = document.createElement('p');
                paragraph.setAttribute('data-p-id', section.id);
                paragraph.textContent = section.text;
                this.docContent.appendChild(paragraph);
            });
        }
    
        // --- REPLACED runSimulation ---
        runSimulation() {
            // Legal starts first (they're always on top of things)
            const legalDelay = 2000 + Math.random() * 2000; // 2-4 seconds
            console.log(`Legal starting in ${(legalDelay/1000).toFixed(1)}s`);
            setTimeout(() => this.runUserEditor('legal'), legalDelay);

            // Other users join after 5-15 seconds, staggered
            const otherUsers = ['marketing', 'engineering', 'product', 'ceo'];
            otherUsers.forEach((userId, index) => {
                const baseDelay = 5000 + (index * 2000); // Stagger by 2 seconds each
                const delay = baseDelay + Math.random() * 3000; // Add 0-3 seconds of randomness
                console.log(`${userId} starting in ${(delay/1000).toFixed(1)}s`);
                setTimeout(() => this.runUserEditor(userId), delay);
            });

            // Copy editor joins later and auto-scans
            const copyEditorDelay = 20000 + Math.random() * 10000; // 20-30 seconds
            console.log(`Copy Editor starting in ${(copyEditorDelay/1000).toFixed(1)}s`);
            setTimeout(() => this.runCopyEditor(), copyEditorDelay);
        }

        async runCopyEditor() {
            const user = this.users['copyeditor'];
            if (!user) {
                console.error('Copy editor user not found!');
                return;
            }

            console.log('Copy Editor initialized and starting scans...');

            while (true) {
                // Wait between scans - scan frequently!
                await new Promise(resolve => setTimeout(resolve, 3000 + Math.random() * 3000)); // 3-6 seconds

                console.log('Copy Editor scanning for duplicates...');

                // Check if user is busy
                if (user.isBusy) {
                    continue;
                }

                // Check all paragraphs for duplicates
                let foundAny = false;
                for (const p of this.paragraphs) {
                    const pId = p.dataset.pId;

                    if (this.lockedParagraphs.has(pId) || user.isBusy) {
                        continue;
                    }

                    // Check if this paragraph has duplicates
                    const text = p.textContent;
                    const duplicates = user.findDuplicatePhrases(text);

                    if (duplicates.length > 0) {
                        foundAny = true;
                        // Found duplicates - fix them!
                        console.log(`Copy Editor found duplicate in paragraph ${pId}: "${duplicates[0].phrase}"`);

                        // Come online now that we have work to do
                        user.toggleOnline(true);

                        this.lockedParagraphs.add(pId);
                        user.isBusy = true;

                        if (this.activityTimeout) clearTimeout(this.activityTimeout);
                        this.acceptBtn.disabled = true;
                        this.acceptStatus.textContent = 'Terms are being updated. Please wait to accept.';

                        try {
                            await this.moveCursorTo(user, p, 0);
                            await user.deduplicateText(p, this);
                        } catch (e) {
                            console.error("Copy editor action failed:", e);
                        } finally {
                            await new Promise(resolve => setTimeout(resolve, 300));

                            user.cursor.classList.remove('visible');
                            this.lockedParagraphs.delete(pId);
                            user.isBusy = false;

                            this.activityTimeout = setTimeout(() => {
                                this.acceptBtn.disabled = false;
                                if (this.termsAccepted) {
                                    this.acceptStatus.textContent = 'Terms invalidated. Please review and accept new terms.';
                                } else {
                                    this.acceptStatus.textContent = 'Terms have been updated. You may now accept.';
                                }
                            }, 3000 + Math.random() * 1500);

                            // Go back offline after work is done
                            user.toggleOnline(false);
                            console.log('Copy Editor going offline after fixing duplicate');
                        }

                        break; // Only fix one at a time
                    }
                }

                if (!foundAny) {
                    console.log('Copy Editor: No duplicates found in this scan');
                }
            }
        }

        async runUserEditor(userId) {
            const user = this.users[userId];
            const queue = this.userQueues[userId];

            if (!queue || queue.length === 0) return;

            // User-specific delays between actions
            const userDelays = {
                legal: { min: 300, max: 800 },    // Legal is super fast, constantly fixing
                marketing: { min: 1500, max: 3000 },  // Marketing takes time to craft their spin
                engineering: { min: 2000, max: 4000 }, // Engineers are methodical
                product: { min: 1200, max: 2500 },    // Product moves at medium pace
                ceo: { min: 2000, max: 4000 },        // CEO makes quick strategic changes
                copyeditor: { min: 8000, max: 15000 } // Copy editor checks periodically
            };

            // User-specific disconnect behavior
            const disconnectConfig = {
                legal: {
                    enabled: true,
                    chance: 0.1,  // 10% chance to disconnect after each edit
                    offlineDuration: { min: 3000, max: 8000 }  // 3-8 seconds offline
                },
                marketing: {
                    enabled: true,
                    chance: 0.15,  // 15% chance
                    offlineDuration: { min: 5000, max: 15000 }  // 5-15 seconds offline
                },
                engineering: {
                    enabled: true,
                    chance: 0.2,  // 20% chance
                    offlineDuration: { min: 8000, max: 20000 }  // 8-20 seconds offline
                },
                product: {
                    enabled: true,
                    chance: 0.12,  // 12% chance
                    offlineDuration: { min: 4000, max: 12000 }  // 4-12 seconds offline
                },
                ceo: {
                    enabled: true,
                    chance: 1.0,  // 100% - always disconnect between edits!
                    offlineDuration: { min: 30000, max: 180000 }  // 30-180 seconds offline
                },
                copyeditor: {
                    enabled: true,
                    chance: 0.3,  // 30% chance - reviews in bursts
                    offlineDuration: { min: 15000, max: 30000 }  // 15-30 seconds offline
                }
            };

            const delays = userDelays[userId] || { min: 1500, max: 3000 };

            while (true) {
                // Ensure user is marked as online when actively editing
                if (!user.isOnline && !user.isBusy) {
                    user.toggleOnline(true);
                }

                // If user is already busy, wait
                if (user.isBusy) {
                    await new Promise(resolve => setTimeout(resolve, 500));
                    continue;
                }

                // Try to find an action that can be executed
                let actionExecuted = false;
                for (let i = 0; i < queue.length; i++) {
                    const entry = queue[i];
                    const p = this.paragraphs[entry.paragraphId];
                    const pId = p.dataset.pId;

                    // Check if paragraph is locked
                    if (this.lockedParagraphs.has(pId)) {
                        continue; // Try next action in queue
                    }

                    // Check if action can be performed
                    if (entry.action === 'replace') {
                        const regex = new RegExp(entry.targetText, 'i');
                        if (!p.textContent.match(regex)) {
                            continue; // Target text not found, try next action
                        }
                    } else if (entry.action === 'add') {
                        // For add actions, check if the text already exists in the paragraph
                        // This prevents ANY duplicate additions
                        const textToAdd = entry.text.trim();
                        // Check for the core content (ignore punctuation differences)
                        const coreText = textToAdd.replace(/[.,!?;:]/g, '').toLowerCase();
                        const paragraphText = p.textContent.replace(/[.,!?;:]/g, '').toLowerCase();

                        if (paragraphText.includes(coreText)) {
                            continue; // Text already exists, skip this action entirely
                        }
                    }

                    // Execute this action
                    await this.executeAction(user, entry, p, pId);

                    // Move successful action to end of queue
                    queue.splice(i, 1);
                    queue.push(entry);
                    actionExecuted = true;
                    break;
                }

                // If no action could be executed, wait a bit before trying again
                if (!actionExecuted) {
                    // Wait half the normal time if couldn't execute
                    const waitTime = delays.min / 2 + Math.random() * (delays.max - delays.min) / 2;
                    await new Promise(resolve => setTimeout(resolve, waitTime));
                } else {
                    // Wait the user-specific time before next action
                    const waitTime = delays.min + Math.random() * (delays.max - delays.min);
                    await new Promise(resolve => setTimeout(resolve, waitTime));

                    // Check if user should disconnect
                    const config = disconnectConfig[userId];
                    if (config && config.enabled && Math.random() < config.chance) {
                        // User goes offline
                        user.toggleOnline(false);
                        const offlineTime = config.offlineDuration.min +
                            Math.random() * (config.offlineDuration.max - config.offlineDuration.min);
                        console.log(`${userId} disconnected for ${(offlineTime/1000).toFixed(1)}s`);
                        await new Promise(resolve => setTimeout(resolve, offlineTime));
                        // User comes back online
                        user.toggleOnline(true);
                        console.log(`${userId} reconnected`);
                    }
                }
            }
        }

        async executeAction(user, entry, p, pId) {
            this.lockedParagraphs.add(pId);
            user.isBusy = true;

            if (this.activityTimeout) clearTimeout(this.activityTimeout);
            this.acceptBtn.disabled = true;
            this.acceptStatus.textContent = 'Terms are being updated. Please wait to accept.';

            try {
                switch (entry.action) {
                    case 'add':
                        const index = entry.index === 'end' ? p.textContent.length : entry.index;
                        await this.moveCursorTo(user, p, index);
                        await user.typeText(p, index, entry.text, this);
                        break;

                    case 'replace':
                        const regex = new RegExp(entry.targetText, 'i');
                        const match = p.textContent.match(regex);
                        if (match) {
                            const replaceIndex = match.index;
                            await this.moveCursorTo(user, p, replaceIndex + match[0].length);
                            await user.deleteText(p, replaceIndex, match[0].length, this);
                            await user.typeText(p, replaceIndex, entry.newText, this);
                        }
                        break;

                    case 'rewrite':
                        await this.moveCursorTo(user, p, 0);
                        await user.rewriteText(p, entry.text, this);
                        break;

                    case 'deduplicate':
                        await this.moveCursorTo(user, p, 0);
                        await user.deduplicateText(p, this);
                        break;
                }
            } catch (e) {
                console.error("Action failed:", entry, e);
            } finally {
                // Small delay before releasing locks to make it visible
                await new Promise(resolve => setTimeout(resolve, 300));

                user.cursor.classList.remove('visible');
                this.lockedParagraphs.delete(pId);
                user.isBusy = false;

                this.activityTimeout = setTimeout(() => {
                    this.acceptBtn.disabled = false;
                    if (this.termsAccepted) {
                        this.acceptStatus.textContent = 'Terms invalidated. Please review and accept new terms.';
                    } else {
                        this.acceptStatus.textContent = 'Terms have been updated. You may now accept.';
                    }
                }, 3000 + Math.random() * 1500);
            }
        }
        async moveCursorTo(user, paragraph, index) {
            this.updateCursorPosition(user.cursor, paragraph, index);

            const wrapper = this.docContent.parentElement;
            const cursorTop = user.cursor.offsetTop;
            const wrapperViewTop = wrapper.scrollTop;
            const wrapperViewBottom = wrapper.scrollTop + wrapper.clientHeight;
            const buffer = 60;

            // Check if any *other* user's cursor is already visible on screen.
            let anotherCursorIsVisible = false;
            for (const otherUserId in this.users) {
                const otherUser = this.users[otherUserId];
                // We only care about other users who are currently active.
                if (otherUser.id !== user.id && otherUser.cursor.classList.contains('visible')) {
                    const otherCursorTop = otherUser.cursor.offsetTop;
                    if (otherCursorTop >= wrapperViewTop && otherCursorTop <= wrapperViewBottom) {
                        anotherCursorIsVisible = true;
                        break; // An active cursor is in view, so we stop checking.
                    }
                }
            }

            // Only scroll if the target cursor is out of view AND no other cursors are currently visible.
            if (!anotherCursorIsVisible && (cursorTop < wrapperViewTop + buffer || cursorTop > wrapperViewBottom - buffer)) {
                paragraph.scrollIntoView({ behavior: 'smooth', block: 'center' });
                // Give the smooth scroll animation time to complete
                await user.sleep(700);
            }

            user.cursor.classList.add('visible');
            await user.sleep(500 + Math.random() * 500);
        }

        updateCursorPosition(cursor, paragraph, index) {
            const text = paragraph.textContent;
            index = Math.max(0, Math.min(index, text.length));
            const preText = text.slice(0, index);
            const postText = text.slice(index);

            const tempSpan = document.createElement('span');
            paragraph.innerHTML = '';
            paragraph.appendChild(document.createTextNode(preText));
            paragraph.appendChild(tempSpan);
            paragraph.appendChild(document.createTextNode(postText));

            const wrapper = this.docContent.parentElement;
            const wrapperRect = wrapper.getBoundingClientRect();
            const spanRect = tempSpan.getBoundingClientRect();
            const scrollTop = wrapper.scrollTop;

            cursor.style.left = `${spanRect.left - wrapperRect.left}px`;
            cursor.style.top = `${(spanRect.top - wrapperRect.top) + scrollTop}px`;

            paragraph.textContent = text;
        }
    }

    const manager = new DocumentManager(USER_CONFIG, PLAYBOOK);
    manager.runSimulation();

});
