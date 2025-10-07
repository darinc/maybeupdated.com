// Simple animation helpers
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function randomBetween(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// User class handles typing animations and online status
class User {
    constructor(id, config) {
        this.id = id;
        this.config = config;
        this.avatar = document.getElementById(`avatar-${id}`);
        this.cursor = null;
        this.isOnline = false;
        this.isTyping = false;
    }

    async goOnline() {
        if (this.isOnline) return;
        this.isOnline = true;
        this.avatar?.classList.add('online');

        // Notify document manager that someone is online
        if (this.onStatusChange) {
            this.onStatusChange();
        }

        await sleep(300);
    }

    async goOffline() {
        if (!this.isOnline) return;
        this.isOnline = false;
        this.avatar?.classList.remove('online');
        this.removeCursor();

        // Notify document manager that someone went offline
        if (this.onStatusChange) {
            this.onStatusChange();
        }

        await sleep(300);
    }

    createCursor(element, charOffset = 0) {
        this.removeCursor();
        this.cursor = document.createElement('div');
        this.cursor.className = 'cursor visible';
        this.cursor.innerHTML = `
            <div class="cursor-bar" style="background-color: ${this.config.color}"></div>
            <div class="cursor-label" style="background-color: ${this.config.color}">${this.config.name}</div>
        `;

        document.getElementById('document-content').appendChild(this.cursor);

        // Position cursor at character offset using Range API
        const textNode = element.childNodes[0] || element;
        if (textNode.nodeType === Node.TEXT_NODE) {
            const range = document.createRange();
            const offset = Math.min(charOffset, textNode.textContent.length);
            range.setStart(textNode, offset);
            range.collapse(true);
            const rect = range.getBoundingClientRect();
            const containerRect = document.getElementById('document-content').getBoundingClientRect();
            this.cursor.style.left = `${rect.left - containerRect.left}px`;
            this.cursor.style.top = `${rect.top - containerRect.top}px`;
        } else {
            // Fallback for non-text nodes
            const rect = element.getBoundingClientRect();
            const containerRect = document.getElementById('document-content').getBoundingClientRect();
            this.cursor.style.left = `${rect.left - containerRect.left}px`;
            this.cursor.style.top = `${rect.top - containerRect.top}px`;
        }
    }

    removeCursor() {
        if (this.cursor) {
            this.cursor.remove();
            this.cursor = null;
        }
    }

    isVisibleInViewport() {
        if (!this.cursor) return false;

        const wrapper = document.getElementById('document-content').parentElement;
        const cursorTop = this.cursor.offsetTop;
        const viewportTop = wrapper.scrollTop;
        const viewportBottom = viewportTop + wrapper.clientHeight;

        return cursorTop >= viewportTop && cursorTop <= viewportBottom;
    }

    async typeText(element, text, position) {
        this.isTyping = true;
        const textNode = element.childNodes[position.node];
        let currentText = textNode.textContent;

        for (let i = 0; i < text.length; i++) {
            if (!this.isTyping) break;

            const insertPos = position.offset + i;
            currentText = currentText.slice(0, insertPos) + text[i] + currentText.slice(insertPos);
            textNode.textContent = currentText;

            const range = document.createRange();
            range.setStart(textNode, insertPos + 1);
            range.collapse(true);
            const rect = range.getBoundingClientRect();
            const containerRect = document.getElementById('document-content').getBoundingClientRect();
            this.cursor.style.left = `${rect.left - containerRect.left}px`;
            this.cursor.style.top = `${rect.top - containerRect.top}px`;

            await sleep(this.config.typingSpeed + randomBetween(-10, 10));
        }

        this.isTyping = false;
    }

    async deleteText(element, startPos, length) {
        this.isTyping = true;
        const textNode = element.childNodes[startPos.node];
        let currentText = textNode.textContent;

        for (let i = 0; i < length; i++) {
            if (!this.isTyping) break;

            currentText = currentText.slice(0, startPos.offset) + currentText.slice(startPos.offset + 1);
            textNode.textContent = currentText;

            // Update cursor position as we delete
            const range = document.createRange();
            const offset = Math.min(startPos.offset, textNode.textContent.length);
            range.setStart(textNode, offset);
            range.collapse(true);
            const rect = range.getBoundingClientRect();
            const containerRect = document.getElementById('document-content').getBoundingClientRect();
            this.cursor.style.left = `${rect.left - containerRect.left}px`;
            this.cursor.style.top = `${rect.top - containerRect.top}px`;

            await sleep(this.config.typingSpeed / 2);
        }

        this.isTyping = false;
    }
}

// Main document manager
class DocumentManager {
    constructor() {
        this.users = {};
        this.lockedParagraphs = new Set(); // Track which paragraphs are being edited
        this.initializeDocument();
        this.initializeUsers();
        this.initializeAcceptButton();
        this.termsAccepted = false;
        this.statusMessagePaused = false;
        this.buttonWasEnabled = false; // Track if button was just enabled
    }

    initializeDocument() {
        const content = document.getElementById('document-content');
        content.innerHTML = DOCUMENT_CONTENT.map(section => `
            <h3>${section.heading}</h3>
            <p id="paragraph-${section.id}">${section.text}</p>
        `).join('');
    }

    initializeUsers() {
        for (const [id, config] of Object.entries(USER_CONFIG)) {
            const user = new User(id, config);
            // Set up callback to update button state when users go online/offline
            user.onStatusChange = () => this.updateAcceptButtonState();
            this.users[id] = user;
        }
    }

    initializeAcceptButton() {
        const acceptBtn = document.getElementById('accept-btn');
        const acceptStatus = document.getElementById('accept-status');

        acceptBtn.addEventListener('click', () => {
            acceptBtn.disabled = true;
            acceptStatus.textContent = 'Terms accepted. Thank you!';
            this.termsAccepted = true;
            this.statusMessagePaused = true; // Pause snarky messages

            // After 2 seconds, show invalidation message
            setTimeout(() => {
                acceptStatus.textContent = 'Terms of Service changed, please review and accept the new terms.';

                // After another 3 seconds, resume snarky messages and check button state
                setTimeout(() => {
                    this.statusMessagePaused = false;
                    this.updateAcceptButtonState(); // This will enable/disable based on editing state
                }, 3000);
            }, 2000);
        });
    }

    getActiveUsers() {
        // Return array of user IDs who are currently online
        const active = [];
        for (const userId in this.users) {
            if (this.users[userId].isOnline) {
                active.push(userId);
            }
        }
        return active;
    }

    anyoneEditing() {
        // Check if any user is currently online/editing
        for (const userId in this.users) {
            if (this.users[userId].isOnline) {
                return true;
            }
        }
        return false;
    }

    updateAcceptButtonState() {
        if (this.statusMessagePaused) return; // Don't update during accept flow

        const acceptBtn = document.getElementById('accept-btn');
        const acceptStatus = document.getElementById('accept-status');

        if (this.anyoneEditing()) {
            // Someone is editing - disable button
            const wasEnabled = this.buttonWasEnabled;
            acceptBtn.disabled = true;
            this.buttonWasEnabled = false;

            // If button was just enabled, show "missed opportunity" message
            if (wasEnabled) {
                const missedMsg = MISSED_OPPORTUNITY[Math.floor(Math.random() * MISSED_OPPORTUNITY.length)];
                acceptStatus.textContent = missedMsg;
            }
            // Otherwise status message will be updated by regular interval
        } else {
            // No one editing - enable button with prompt
            acceptBtn.disabled = false;
            this.buttonWasEnabled = true;
            const prompt = ACCEPT_PROMPTS[Math.floor(Math.random() * ACCEPT_PROMPTS.length)];
            acceptStatus.textContent = prompt;
        }
    }

    updateStatusMessage() {
        if (this.statusMessagePaused) return;

        const acceptStatus = document.getElementById('accept-status');
        const acceptBtn = document.getElementById('accept-btn');

        // Only show snarky messages when button is disabled (someone is editing)
        if (!acceptBtn.disabled) return;

        const activeUsers = this.getActiveUsers();
        let message;

        // 60% chance to use user-specific message if users are active
        if (activeUsers.length > 0 && Math.random() < 0.6) {
            // Pick a random active user
            const randomUser = activeUsers[Math.floor(Math.random() * activeUsers.length)];
            const userMessages = STATUS_MESSAGES[randomUser];
            if (userMessages && userMessages.length > 0) {
                message = userMessages[Math.floor(Math.random() * userMessages.length)];
            }
        }

        // If no user-specific message was chosen, use general
        if (!message) {
            const generalMessages = STATUS_MESSAGES.general;
            message = generalMessages[Math.floor(Math.random() * generalMessages.length)];
        }

        acceptStatus.textContent = message;
    }

    startStatusMessageUpdater() {
        const updateLoop = () => {
            this.updateStatusMessage();

            // Fuzzy timing: 4-10 seconds between updates
            const nextDelay = 4000 + Math.random() * 6000;
            setTimeout(updateLoop, nextDelay);
        };

        // Start after initial delay
        setTimeout(updateLoop, 5000);
    }

    findTextInParagraph(paragraphId, searchText) {
        const p = document.getElementById(`paragraph-${paragraphId}`);
        if (!p) return null;

        const text = p.textContent;
        const index = text.toLowerCase().indexOf(searchText.toLowerCase());
        if (index === -1) return null;

        return {
            element: p,
            node: 0,
            offset: index,
            length: searchText.length
        };
    }

    anyEditsVisible() {
        // Check if any user's cursor is currently visible in viewport
        for (const userId in this.users) {
            const user = this.users[userId];
            if (user.isVisibleInViewport()) {
                return true;
            }
        }
        return false;
    }

    scrollToElement(element) {
        const wrapper = document.getElementById('document-content').parentElement;
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    async performAction(userId, action) {
        const user = this.users[userId];
        if (!user || user.isTyping) return false;

        // Handle different action types
        if (action.action === 'reset') {
            const p = document.getElementById(`paragraph-${action.paragraphId}`);
            const paragraphId = action.paragraphId;

            // Check if paragraph is locked
            if (this.lockedParagraphs.has(paragraphId)) {
                return false; // Someone else is editing this paragraph
            }

            if (p) {
                this.lockedParagraphs.add(paragraphId); // Lock it
                await user.goOnline();
                console.log(`[${userId}] Resetting paragraph ${paragraphId}`);

                // Check if we need to scroll BEFORE creating cursor
                const shouldScroll = !this.anyEditsVisible();

                user.createCursor(p, 0);

                // Scroll to edit if no edits were visible
                if (shouldScroll) {
                    this.scrollToElement(p);
                    await sleep(700); // Wait for scroll animation
                }

                await sleep(500);
                p.style.backgroundColor = user.config.color + '20';
                await sleep(300);
                p.textContent = DOCUMENT_CONTENT[paragraphId].text;
                p.style.backgroundColor = '';
                await sleep(randomBetween(500, 1500));
                user.removeCursor();
                await user.goOffline();
                this.lockedParagraphs.delete(paragraphId); // Unlock
                return true;
            }
            this.lockedParagraphs.delete(paragraphId); // Unlock if failed
            return false;
        } else if (action.action === 'rewrite') {
            const p = document.getElementById(`paragraph-${action.paragraphId}`);
            const paragraphId = action.paragraphId;

            // Check if paragraph is locked
            if (this.lockedParagraphs.has(paragraphId)) {
                return false; // Someone else is editing this paragraph
            }

            if (p) {
                this.lockedParagraphs.add(paragraphId); // Lock it
                await user.goOnline();
                console.log(`[${userId}] Rewriting paragraph ${paragraphId}`);

                // Check if we need to scroll BEFORE creating cursor
                const shouldScroll = !this.anyEditsVisible();

                user.createCursor(p, 0);

                // Scroll to edit if no edits were visible
                if (shouldScroll) {
                    this.scrollToElement(p);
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

                p.style.backgroundColor = '';
                await sleep(randomBetween(500, 1500));
                user.removeCursor();
                await user.goOffline();
                this.lockedParagraphs.delete(paragraphId); // Unlock
                return true;
            }
            this.lockedParagraphs.delete(paragraphId); // Unlock if failed
            return false;
        } else if (action.action === 'disconnect') {
            const disconnectTime = randomBetween(action.minTime, action.maxTime);
            console.log(`[${userId}] Disconnecting for ${(disconnectTime/1000).toFixed(1)}s`);
            await user.goOffline();
            await sleep(disconnectTime);
            return true;
        } else if (action.action === 'deduplicate') {
            // Copy editor removes duplicates - check first before going online
            for (let i = 0; i < DOCUMENT_CONTENT.length; i++) {
                // Skip if paragraph is locked
                if (this.lockedParagraphs.has(i)) {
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
                        this.lockedParagraphs.add(i);

                        // Found duplicates - now go online
                        await user.goOnline();
                        console.log(`[${userId}] Found duplicates in paragraph ${i}, fixing...`);

                        // Check if we need to scroll BEFORE creating cursor
                        const shouldScroll = !this.anyEditsVisible();

                        // Position cursor at first duplicate word
                        const cursorPosition = firstDuplicatePosition >= 0 ? firstDuplicatePosition : 0;
                        user.createCursor(p, cursorPosition);

                        // Scroll to edit if no edits were visible
                        if (shouldScroll) {
                            this.scrollToElement(p);
                            await sleep(700); // Wait for scroll animation
                        }

                        await sleep(500);
                        p.textContent = newText;
                        await sleep(1000);
                        user.removeCursor();
                        await user.goOffline();
                        this.lockedParagraphs.delete(i); // Unlock
                        return true;
                    }
                }
            }
            // Don't come online if no duplicates found
            console.log(`[${userId}] No duplicates found`);
            return false;
        } else if (action.action === 'capitalize') {
            // Copy editor fixes capitalization - check first before going online
            for (let i = 0; i < DOCUMENT_CONTENT.length; i++) {
                // Skip if paragraph is locked
                if (this.lockedParagraphs.has(i)) {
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
                        this.lockedParagraphs.add(i);

                        // Found capitalization issue - now go online
                        await user.goOnline();
                        console.log(`[${userId}] Found capitalization issue in paragraph ${i}, fixing...`);

                        // Check if we need to scroll BEFORE creating cursor
                        const shouldScroll = !this.anyEditsVisible();

                        // Position cursor at the lowercase letter that needs capitalizing
                        const cursorPosition = match.index + match[1].length + 1; // After punctuation and space
                        user.createCursor(p, cursorPosition);

                        // Scroll to edit if no edits were visible
                        if (shouldScroll) {
                            this.scrollToElement(p);
                            await sleep(700); // Wait for scroll animation
                        }

                        await sleep(500);
                        // Fix all capitalization issues
                        const newText = text.replace(/([.!?])\s+([a-z])/g, (match, punctuation, letter) => {
                            return punctuation + ' ' + letter.toUpperCase();
                        });
                        p.textContent = newText;
                        await sleep(1000);
                        user.removeCursor();
                        await user.goOffline();
                        this.lockedParagraphs.delete(i); // Unlock
                        return true;
                    }
                }
            }
            // Don't come online if no capitalization issues found
            console.log(`[${userId}] No capitalization issues found`);
            return false;
        } else if (action.find && action.replace) {
            // Find and replace action - search first before going online
            for (let i = 0; i < DOCUMENT_CONTENT.length; i++) {
                // Skip if paragraph is locked
                if (this.lockedParagraphs.has(i)) {
                    continue;
                }

                const p = document.getElementById(`paragraph-${i}`);
                if (p && action.find.test(p.textContent)) {
                    const match = p.textContent.match(action.find);
                    if (match) {
                        const pos = this.findTextInParagraph(i, match[0]);
                        if (pos) {
                            // Lock the paragraph
                            this.lockedParagraphs.add(i);

                            // Found a match - now go online
                            await user.goOnline();

                            // Handle backreferences like $1, $2, etc.
                            const replacementText = match[0].replace(action.find, action.replace);
                            console.log(`[${userId}] Replacing "${match[0]}" with "${replacementText}" in paragraph ${i}`);

                            // Check if we need to scroll BEFORE creating cursor
                            const shouldScroll = !this.anyEditsVisible();

                            user.createCursor(pos.element, pos.offset);

                            // Scroll to edit if no edits were visible
                            if (shouldScroll) {
                                this.scrollToElement(pos.element);
                                await sleep(700); // Wait for scroll animation
                            }

                            await sleep(300);
                            await user.deleteText(pos.element, pos, pos.length);
                            await user.typeText(pos.element, replacementText, pos);
                            await sleep(randomBetween(500, 1500));
                            user.removeCursor();
                            await user.goOffline();
                            this.lockedParagraphs.delete(i); // Unlock
                            return true;
                        }
                    }
                }
            }
            // No match found - never went online
            return false;
        }

        return false;
    }

    async start() {
        // Start the status message updater
        this.startStatusMessageUpdater();

        // Stagger user appearances - Legal first, then others gradually
        const userStartDelays = {
            legal: 2000,        // Legal starts first at 2 seconds
            marketing: 6000,    // Marketing at 6 seconds
            engineering: 10000, // Engineering at 10 seconds
            product: 14000,     // Product at 14 seconds
            ceo: 18000,         // CEO at 18 seconds
            copyeditor: 25000,  // Copy Editor at 25 seconds
            compliance: 30000   // Compliance Officer at 30 seconds
        };

        // Start each user with their staggered delay
        for (const [userId, delay] of Object.entries(userStartDelays)) {
            if (this.users[userId]) {
                setTimeout(() => this.runUser(userId), delay);
            }
        }
    }

    async runUser(userId) {
        while (true) {
            const actions = USER_ACTIONS[userId];
            if (actions && actions.length > 0) {
                let success = false;
                const maxTries = 10;

                for (let attempt = 0; attempt < maxTries && !success; attempt++) {
                    const action = actions[Math.floor(Math.random() * actions.length)];

                    // Check chance if specified
                    if (!action.chance || Math.random() < action.chance) {
                        success = await this.performAction(userId, action);
                    }
                }

                if (!success) {
                    console.log(`[${userId}] Failed to find valid action after ${maxTries} tries`);
                }
            }

            // Copy editor runs twice as often as other users
            const sleepTime = userId === 'copyeditor'
                ? randomBetween(1000, 4000)  // 1-4 seconds
                : randomBetween(2000, 8000); // 2-8 seconds
            await sleep(sleepTime);
        }
    }
}

// Start the simulation
document.addEventListener('DOMContentLoaded', () => {
    const manager = new DocumentManager();
    manager.start();
});
