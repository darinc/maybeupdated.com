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
        if (this.isOnline) {
            logger.warn(`[${this.id}] goOnline called but user is already online`);
            return;
        }
        logger.debug(`[${this.id}] Going online`);
        this.isOnline = true;
        this.avatar?.classList.add('online');

        // Notify document manager that someone is online
        if (this.onStatusChange) {
            this.onStatusChange();
        }

        await sleep(300);
    }

    async goOffline() {
        if (!this.isOnline) {
            logger.warn(`[${this.id}] goOffline called but user is already offline`);
            return;
        }
        logger.debug(`[${this.id}] Going offline`);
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
