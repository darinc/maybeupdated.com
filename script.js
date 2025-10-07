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
        await sleep(300);
    }

    async goOffline() {
        if (!this.isOnline) return;
        this.isOnline = false;
        this.avatar?.classList.remove('online');
        this.removeCursor();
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
        this.initializeDocument();
        this.initializeUsers();
        this.initializeAcceptButton();
        this.termsAccepted = false;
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
            this.users[id] = new User(id, config);
        }
    }

    initializeAcceptButton() {
        const acceptBtn = document.getElementById('accept-btn');
        const acceptStatus = document.getElementById('accept-status');

        acceptBtn.addEventListener('click', () => {
            acceptBtn.disabled = true;
            acceptStatus.textContent = 'Terms accepted. Thank you!';
            this.termsAccepted = true;

            setTimeout(() => {
                acceptStatus.textContent = 'Terms invalidated, please review and accept new terms';
                acceptBtn.disabled = false;
            }, 5000);
        });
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
            if (p) {
                await user.goOnline();
                console.log(`[${userId}] Resetting paragraph ${action.paragraphId}`);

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
                p.textContent = DOCUMENT_CONTENT[action.paragraphId].text;
                p.style.backgroundColor = '';
                await sleep(randomBetween(500, 1500));
                user.removeCursor();
                await user.goOffline();
                return true;
            }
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
                const p = document.getElementById(`paragraph-${i}`);
                if (p) {
                    const text = p.textContent;
                    const words = text.split(/\s+/);
                    const seen = new Set();
                    const deduped = [];

                    for (const word of words) {
                        const clean = word.toLowerCase().replace(/[.,!?;]/g, '');
                        if (!seen.has(clean) || clean.length < 3) {
                            deduped.push(word);
                            seen.add(clean);
                        }
                    }

                    const newText = deduped.join(' ');
                    // Only proceed if the text actually changes
                    if (deduped.length < words.length && newText !== text) {
                        // Found duplicates - now go online
                        await user.goOnline();
                        console.log(`[${userId}] Found duplicates in paragraph ${i}, fixing...`);

                        // Check if we need to scroll BEFORE creating cursor
                        const shouldScroll = !this.anyEditsVisible();

                        user.createCursor(p, 0);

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
                        return true;
                    }
                }
            }
            // Don't come online if no duplicates found
            console.log(`[${userId}] No duplicates found`);
            return false;
        } else if (action.find && action.replace) {
            // Find and replace action - search first before going online
            for (let i = 0; i < DOCUMENT_CONTENT.length; i++) {
                const p = document.getElementById(`paragraph-${i}`);
                if (p && action.find.test(p.textContent)) {
                    const match = p.textContent.match(action.find);
                    if (match) {
                        const pos = this.findTextInParagraph(i, match[0]);
                        if (pos) {
                            // Found a match - now go online
                            await user.goOnline();
                            console.log(`[${userId}] Replacing "${match[0]}" with "${action.replace}" in paragraph ${i}`);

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
                            await user.typeText(pos.element, action.replace, pos);
                            await sleep(randomBetween(500, 1500));
                            user.removeCursor();
                            await user.goOffline();
                            return true;
                        }
                    }
                }
            }
            // No match found - never went online
            console.log(`[${userId}] No match found for pattern: ${action.find}`);
            return false;
        }

        return false;
    }

    async start() {
        // Enable accept button after initial delay
        setTimeout(() => {
            document.getElementById('accept-btn').disabled = false;
            document.getElementById('accept-status').textContent = '';
        }, 8000);

        // Stagger user appearances - Legal first, then others gradually
        const userStartDelays = {
            legal: 2000,        // Legal starts first at 2 seconds
            marketing: 6000,    // Marketing at 6 seconds
            engineering: 10000, // Engineering at 10 seconds
            product: 14000,     // Product at 14 seconds
            ceo: 18000,         // CEO at 18 seconds
            copyeditor: 25000   // Copy Editor last at 25 seconds
        };

        // Start each user with their staggered delay
        for (const [userId, delay] of Object.entries(userStartDelays)) {
            if (this.users[userId]) {
                if (userId === 'copyeditor') {
                    setTimeout(() => this.runCopyEditor(), delay);
                } else {
                    setTimeout(() => this.runUser(userId), delay);
                }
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
                        if (attempt > 0) {
                            console.log(`[${userId}] Retry attempt ${attempt + 1}/${maxTries}`);
                        }
                        success = await this.performAction(userId, action);
                    }
                }

                if (!success) {
                    console.log(`[${userId}] Failed to find valid action after ${maxTries} tries`);
                }
            }

            await sleep(randomBetween(2000, 8000));
        }
    }

    async runCopyEditor() {
        while (true) {
            await sleep(randomBetween(5000, 10000));
            await this.performAction('copyeditor', COPYEDITOR_ACTION);
        }
    }
}

// Start the simulation
document.addEventListener('DOMContentLoaded', () => {
    const manager = new DocumentManager();
    manager.start();
});
