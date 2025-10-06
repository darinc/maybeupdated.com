/**
 * maybeupdated.com - Real-time Collaborative Document Editor Simulation
 *
 * Simulates a Google Docs-style collaborative editing experience with multiple
 * users making edits simultaneously to a Terms of Service document.
 */

(function() {
    'use strict';

    // Configuration
    const CONFIG = {
        updateInterval: 3000,       // Base time between actions (ms)
        typingSpeed: {              // Characters per second for each user
            Legal: 35,
            Marketing: 45,
            Compliance: 30,
            Executive: 40,
            Engineering: 50,
            Support: 38,
            Product: 42
        },
        cursorMovement: {
            speed: 400,             // Cursor move animation duration (ms)
            idleTime: 5000          // Time before cursor becomes idle (ms)
        },
        selectionDuration: {
            min: 1500,
            max: 3000
        }
    };

    // User color scheme - matching Google Docs colors
    const USER_COLORS = {
        Legal: '#1a73e8',       // Blue
        Marketing: '#e91e63',   // Pink
        Compliance: '#ff5722',  // Deep Orange
        Executive: '#ff9800',   // Orange
        Engineering: '#4caf50', // Green
        Support: '#9c27b0',     // Purple
        Product: '#00bcd4'      // Cyan
    };

    // Track active edits to prevent conflicts
    const activeEdits = new Map();

    // Active users in the document
    class User {
        constructor(name, color) {
            this.name = name;
            this.color = color;
            this.position = 0;
            this.isTyping = false;
            this.isSelecting = false;
            this.cursor = null;
            this.lastActivity = Date.now();
            this.typingSpeed = CONFIG.typingSpeed[name] || 40;
            this.currentParagraph = null;
        }

        createCursor() {
            const cursor = document.createElement('div');
            cursor.className = 'user-cursor';
            cursor.innerHTML = `
                <div class="cursor-caret" style="background-color: ${this.color}"></div>
                <div class="cursor-label" style="background-color: ${this.color}">${this.name}</div>
            `;
            cursor.style.display = 'block';
            return cursor;
        }

        moveToParagraph(paragraph) {
            this.currentParagraph = paragraph;
            const text = paragraph.textContent || '';
            const position = Math.floor(Math.random() * Math.max(1, text.length));
            this.updateCursorPosition(paragraph, position);
        }

        updateCursorPosition(element, position) {
            if (!this.cursor) {
                this.cursor = this.createCursor();
                document.body.appendChild(this.cursor);
            }

            if (!element || !element.parentElement) return;

            const rect = element.getBoundingClientRect();
            const charWidth = 7; // Approximate character width
            const lineHeight = 24; // Approximate line height

            // Estimate position within paragraph
            const charsPerLine = Math.floor((rect.width - 20) / charWidth);
            const line = Math.floor(position / charsPerLine);
            const charInLine = position % charsPerLine;

            const x = rect.left + (charInLine * charWidth);
            const y = rect.top + (line * lineHeight) + 10;

            this.cursor.style.position = 'fixed';
            this.cursor.style.left = `${x}px`;
            this.cursor.style.top = `${y}px`;
            this.cursor.style.zIndex = '2000';
            this.cursor.style.display = 'block';

            this.position = position;
            this.lastActivity = Date.now();

            if (this.isTyping) {
                this.cursor.classList.add('typing');
            } else {
                this.cursor.classList.remove('typing');
            }
        }
    }

    // Document state manager
    class DocumentManager {
        constructor() {
            this.users = new Map();
            this.element = null;
            this.paragraphs = [];
        }

        init(element) {
            this.element = element;
            this.setupUsers();
            this.loadInitialContent();
            this.startSimulation();
        }

        setupUsers() {
            const userNames = ['Legal', 'Marketing', 'Engineering', 'Product'];
            userNames.forEach(name => {
                const user = new User(name, USER_COLORS[name]);
                this.users.set(name, user);
            });
        }

        loadInitialContent() {
            const content = `Terms of Service

Last Updated: ${new Date().toLocaleDateString()}

1. ACCEPTANCE OF TERMS

By accessing and using this service, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.

2. USE LICENSE

Permission is granted to temporarily download one copy of the materials on our service for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not modify or copy the materials, use the materials for any commercial purpose or for any public display, attempt to reverse engineer any software contained on our service, or remove any copyright or other proprietary notations from the materials.

3. DISCLAIMER

The materials on our service are provided on an 'as is' basis. We make no warranties, expressed or implied, and hereby disclaim and negate all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights. Further, we do not warrant or make any representations concerning the accuracy, likely results, or reliability of the use of the materials on its Internet web site or otherwise relating to such materials or on any sites linked to this site.

4. LIMITATIONS

In no event shall our company or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on our service, even if we or our authorized representative has been notified orally or in writing of the possibility of such damage. Because some jurisdictions do not allow limitations on implied warranties, or limitations of liability for consequential or incidental damages, these limitations may not apply to you.

5. ACCURACY OF MATERIALS

The materials appearing on our service could include technical, typographical, or photographic errors. We do not warrant that any of the materials on its service are accurate, complete, or current. We may make changes to the materials contained on its service at any time without notice. However, we do not make any commitment to update the materials.

6. LINKS

We have not reviewed all of the sites linked to our service and are not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by us of the site. Use of any such linked web site is at the user's own risk.

7. MODIFICATIONS

We may revise these terms of service for its service at any time without notice. By using this service, you are agreeing to be bound by the then current version of these terms of service.

8. GOVERNING LAW

These terms and conditions are governed by and construed in accordance with the laws and you irrevocably submit to the exclusive jurisdiction of the courts in that State or location.`;

            this.renderContent(content);
        }

        renderContent(content) {
            if (this.element) {
                this.element.innerHTML = '';
                const lines = content.split('\n');
                this.paragraphs = [];

                lines.forEach((line, index) => {
                    // Skip empty lines - don't create paragraphs for them
                    if (line === '') {
                        return;
                    }

                    const p = document.createElement('p');
                    p.className = 'doc-paragraph';
                    p.dataset.pid = `p-${index}`;

                    if (line.match(/^\d+\./)) {
                        p.className += ' section-header';
                        p.style.fontWeight = 'bold';
                        p.style.marginTop = '16px';
                        p.style.marginBottom = '8px';
                    } else if (line === 'Terms of Service') {
                        p.className += ' doc-title';
                        p.style.fontSize = '24px';
                        p.style.fontWeight = 'bold';
                        p.style.marginBottom = '8px';
                    } else if (line.startsWith('Last Updated:')) {
                        p.style.color = '#666';
                        p.style.fontSize = '14px';
                        p.style.marginBottom = '16px';
                    } else {
                        // Regular paragraph
                        p.style.marginBottom = '12px';
                    }

                    p.textContent = line;
                    this.element.appendChild(p);

                    if (line.length > 10) {
                        this.paragraphs.push(p);
                    }
                });
            }
        }

        startSimulation() {
            // Start each user with a delay
            setTimeout(() => this.startUser('Legal'), 100);
            setTimeout(() => this.startUser('Marketing'), 800);
            setTimeout(() => this.startUser('Engineering'), 1600);
            setTimeout(() => this.startUser('Product'), 2400);

            // Periodically update cursor states
            setInterval(() => this.updateUserStates(), 100);
        }

        startUser(userName) {
            const user = this.users.get(userName);
            if (!user) return;

            const performUserAction = async () => {
                // Pick a random paragraph that's not being edited
                const availableParagraphs = this.paragraphs.filter(p =>
                    !activeEdits.has(p.dataset.pid) && p.textContent.length > 20
                );

                if (availableParagraphs.length === 0) {
                    // Wait and try again
                    setTimeout(performUserAction, 1000);
                    return;
                }

                const targetParagraph = availableParagraphs[
                    Math.floor(Math.random() * availableParagraphs.length)
                ];

                // Mark paragraph as being edited
                activeEdits.set(targetParagraph.dataset.pid, userName);

                // Move cursor to paragraph
                user.moveToParagraph(targetParagraph);

                // Perform an action
                const actions = [
                    () => this.addPhrase(user, targetParagraph),
                    () => this.replaceWord(user, targetParagraph),
                    () => this.highlightText(user, targetParagraph),
                    () => this.addComma(user, targetParagraph),
                    () => this.fixTypo(user, targetParagraph)
                ];

                const action = actions[Math.floor(Math.random() * actions.length)];
                await action();

                // Release the paragraph
                activeEdits.delete(targetParagraph.dataset.pid);

                // Schedule next action
                const delay = 2000 + Math.random() * 3000; // 2-5 seconds
                setTimeout(performUserAction, delay);
            };

            performUserAction();
        }

        async addPhrase(user, paragraph) {
            const phrases = {
                Legal: [', hereinafter referred to as "the User"', ', subject to the terms herein', ', as amended from time to time'],
                Marketing: [' for your convenience', ' to enhance user experience', ' designed with you in mind'],
                Engineering: [' (beta)', ' via API', ' using secure protocols'],
                Product: [' (coming soon)', ' based on user feedback', ' in our roadmap']
            };

            const userPhrases = phrases[user.name] || phrases.Legal;
            const phrase = userPhrases[Math.floor(Math.random() * userPhrases.length)];

            const text = paragraph.textContent;
            const words = text.split(' ');
            if (words.length < 5) return;

            const insertIndex = Math.floor(Math.random() * (words.length - 2)) + 1;
            const position = words.slice(0, insertIndex).join(' ').length;

            user.isTyping = true;
            user.updateCursorPosition(paragraph, position);

            // Type the phrase
            for (let i = 0; i < phrase.length; i++) {
                await this.typeCharacter(paragraph, position + i, phrase[i], user);
                await this.sleep(1000 / user.typingSpeed);
            }

            user.isTyping = false;
        }

        async replaceWord(user, paragraph) {
            const replacements = {
                'shall': 'will',
                'will': 'shall',
                'may': 'might',
                'must': 'shall',
                'service': 'platform',
                'website': 'service'
            };

            const text = paragraph.textContent.toLowerCase();
            let found = null;
            let position = -1;

            for (const [oldWord, newWord] of Object.entries(replacements)) {
                const idx = text.indexOf(oldWord);
                if (idx !== -1) {
                    found = { old: oldWord, new: newWord };
                    position = idx;
                    break;
                }
            }

            if (!found) return;

            // Highlight the word
            this.highlightTextRange(paragraph, position, position + found.old.length, user);
            await this.sleep(1000);

            // Delete and replace
            const originalText = paragraph.textContent;
            const before = originalText.substring(0, position);
            const after = originalText.substring(position + found.old.length);
            paragraph.textContent = before + found.new + after;

            user.updateCursorPosition(paragraph, position + found.new.length);
        }

        async highlightText(user, paragraph) {
            const text = paragraph.textContent;
            if (text.length < 20) return;

            const start = Math.floor(Math.random() * (text.length - 10));
            const length = 10 + Math.floor(Math.random() * 20);
            const end = Math.min(start + length, text.length);

            this.highlightTextRange(paragraph, start, end, user);
            await this.sleep(CONFIG.selectionDuration.min +
                Math.random() * (CONFIG.selectionDuration.max - CONFIG.selectionDuration.min));

            // Remove highlight
            paragraph.innerHTML = paragraph.textContent;
        }

        async addComma(user, paragraph) {
            const text = paragraph.textContent;
            const words = text.split(' ');
            if (words.length < 8) return;

            // Find a good spot for a comma
            const targetIndex = Math.floor(words.length / 2 + (Math.random() - 0.5) * 4);
            const position = words.slice(0, targetIndex).join(' ').length + words[targetIndex].length;

            user.isTyping = true;
            user.updateCursorPosition(paragraph, position);

            await this.typeCharacter(paragraph, position, ',', user);
            user.isTyping = false;
        }

        async fixTypo(user, paragraph) {
            const text = paragraph.textContent;
            if (text.length < 30) return;

            // Find a word to "typo" and fix
            const words = text.split(' ');
            const wordIndex = Math.floor(Math.random() * words.length);
            const word = words[wordIndex];
            if (word.length < 4) return;

            const position = text.indexOf(word);
            const typoPos = position + Math.floor(word.length / 2);

            user.isTyping = true;
            user.updateCursorPosition(paragraph, typoPos);

            // Type wrong character
            const wrongChar = String.fromCharCode(65 + Math.floor(Math.random() * 26));
            await this.typeCharacter(paragraph, typoPos, wrongChar, user);
            await this.sleep(300);

            // Delete it
            const currentText = paragraph.textContent;
            paragraph.textContent = currentText.substring(0, typoPos) + currentText.substring(typoPos + 1);
            await this.sleep(200);

            // Type correct character
            await this.typeCharacter(paragraph, typoPos, text[typoPos], user);
            user.isTyping = false;
        }

        async typeCharacter(paragraph, position, char, user) {
            const text = paragraph.textContent;
            const before = text.substring(0, position);
            const after = text.substring(position);

            // Add character with highlight
            const span = document.createElement('span');
            span.style.backgroundColor = `${user.color}33`;
            span.textContent = char;

            paragraph.innerHTML = '';
            paragraph.appendChild(document.createTextNode(before));
            paragraph.appendChild(span);
            paragraph.appendChild(document.createTextNode(after));

            // Update cursor position
            user.updateCursorPosition(paragraph, position + 1);

            // Fade out highlight
            setTimeout(() => {
                paragraph.textContent = before + char + after;
            }, 500);
        }

        highlightTextRange(paragraph, start, end, user) {
            const text = paragraph.textContent;
            const before = text.substring(0, start);
            const selected = text.substring(start, end);
            const after = text.substring(end);

            const span = document.createElement('span');
            span.style.backgroundColor = `${user.color}22`;
            span.textContent = selected;

            paragraph.innerHTML = '';
            paragraph.appendChild(document.createTextNode(before));
            paragraph.appendChild(span);
            paragraph.appendChild(document.createTextNode(after));
        }

        updateUserStates() {
            const now = Date.now();
            this.users.forEach(user => {
                if (user.cursor) {
                    const idle = now - user.lastActivity > CONFIG.cursorMovement.idleTime;
                    if (idle) {
                        user.cursor.classList.add('idle');
                    } else {
                        user.cursor.classList.remove('idle');
                    }
                }
            });
        }

        sleep(ms) {
            return new Promise(resolve => setTimeout(resolve, ms));
        }
    }

    // Initialize the application
    function init() {
        const termsContent = document.getElementById('terms-content');
        if (termsContent) {
            const docManager = new DocumentManager();
            docManager.init(termsContent);

            // Show active users panel
            showActiveUsers(docManager.users);
        }
    }

    // Show active users in the UI
    function showActiveUsers(users) {
        const panel = document.createElement('div');
        panel.className = 'active-users-panel';
        panel.innerHTML = '<div class="panel-title">Active Users</div>';

        const usersList = document.createElement('div');
        usersList.className = 'users-list';

        users.forEach(user => {
            const userItem = document.createElement('div');
            userItem.className = 'user-item';
            userItem.innerHTML = `
                <div class="user-avatar" style="background-color: ${user.color}">
                    ${user.name.charAt(0)}
                </div>
                <span class="user-name">${user.name}</span>
                <span class="user-status">Editing</span>
            `;
            usersList.appendChild(userItem);
        });

        panel.appendChild(usersList);
        document.body.appendChild(panel);
    }

    // Start when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();