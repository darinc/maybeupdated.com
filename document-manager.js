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
        this.buttonWasEnabled = true; // Track if button was just enabled - starts enabled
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

        // Dispatch to appropriate handler based on action type
        if (action.action === 'reset') {
            return await handleResetAction(this, user, action);
        } else if (action.action === 'rewrite') {
            return await handleRewriteAction(this, user, action);
        } else if (action.action === 'disconnect') {
            return await handleDisconnectAction(this, user, action);
        } else if (action.action === 'copy-edit') {
            return await handleCopyEditAction(this, user, action);
        } else if (action.action === 'deduplicate') {
            return await handleDeduplicateAction(this, user, action);
        } else if (action.action === 'capitalize') {
            return await handleCapitalizeAction(this, user, action);
        } else if (action.find && action.replace) {
            return await handleFindReplaceAction(this, user, action);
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
                    logger.debug(`[${userId}] Failed to find valid action after ${maxTries} tries`);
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
