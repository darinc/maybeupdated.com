/**
 * maybeupdated.com - Main Application Script
 *
 * This script manages the dynamic updating of Terms of Service text.
 * It fetches a playbook of content states and smoothly transitions between them
 * using a text diffing algorithm to highlight additions and deletions.
 */

(function() {
    'use strict';

    // Configuration
    const CONFIG = {
        playbookUrl: 'playbook.json',
        updateInterval: 10000,      // Time between state updates (ms)
        commitDelay: 3000,          // Time before committing visual changes (ms)
        loopPlaybook: true          // Whether to loop back to start
    };

    // Application state
    let playbook = [];
    let currentStateIndex = 0;
    let updateTimer = null;

    // DOM elements
    const termsContent = document.getElementById('terms-content');

    /**
     * Initialize the application
     */
    async function init() {
        try {
            showLoading();
            await loadPlaybook();
            startUpdateCycle();
        } catch (error) {
            showError('Failed to load terms of service. Please refresh the page.');
            console.error('Initialization error:', error);
        }
    }

    /**
     * Load the playbook from JSON file
     */
    async function loadPlaybook() {
        const response = await fetch(CONFIG.playbookUrl);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        playbook = await response.json();

        if (!playbook || playbook.length === 0) {
            throw new Error('Playbook is empty');
        }

        // Display the first state immediately
        renderState(playbook[0].content, '');
    }

    /**
     * Start the update cycle
     */
    function startUpdateCycle() {
        updateTimer = setInterval(() => {
            advanceToNextState();
        }, CONFIG.updateInterval);
    }

    /**
     * Advance to the next state in the playbook
     */
    function advanceToNextState() {
        const nextIndex = currentStateIndex + 1;

        // Check if we've reached the end
        if (nextIndex >= playbook.length) {
            if (CONFIG.loopPlaybook) {
                currentStateIndex = 0;
            } else {
                clearInterval(updateTimer);
                return;
            }
        } else {
            currentStateIndex = nextIndex;
        }

        // Get current and next state content
        const previousContent = currentStateIndex === 0 && nextIndex >= playbook.length
            ? playbook[playbook.length - 1].content
            : playbook[Math.max(0, currentStateIndex - 1)].content;
        const currentContent = playbook[currentStateIndex].content;

        // Render the diff
        renderState(currentContent, previousContent);
    }

    /**
     * Render a state with diff highlighting
     * @param {string} newText - The new text content
     * @param {string} oldText - The previous text content
     */
    function renderState(newText, oldText) {
        if (!oldText) {
            // First render, no diff needed
            termsContent.textContent = newText;
            return;
        }

        // Compute the diff
        const diff = computeDiff(oldText, newText);

        // Render the diff with styled spans
        const html = renderDiff(diff);
        termsContent.innerHTML = html;

        // Schedule commit of changes
        setTimeout(() => {
            commitChanges();
        }, CONFIG.commitDelay);
    }

    /**
     * Simple word-based diff algorithm
     * Returns an array of diff operations: {type: 'equal'|'delete'|'insert', text: string}
     *
     * This is a simplified implementation optimized for readability.
     * For production, consider using a library like diff-match-patch.
     */
    function computeDiff(oldText, newText) {
        const oldWords = oldText.split(/(\s+)/); // Split on whitespace, keep delimiters
        const newWords = newText.split(/(\s+)/);

        const diff = [];
        let i = 0, j = 0;

        while (i < oldWords.length || j < newWords.length) {
            // If we've exhausted old text, remaining new text is all insertions
            if (i >= oldWords.length) {
                diff.push({ type: 'insert', text: newWords.slice(j).join('') });
                break;
            }

            // If we've exhausted new text, remaining old text is all deletions
            if (j >= newWords.length) {
                diff.push({ type: 'delete', text: oldWords.slice(i).join('') });
                break;
            }

            // If words match, it's equal
            if (oldWords[i] === newWords[j]) {
                diff.push({ type: 'equal', text: oldWords[i] });
                i++;
                j++;
            } else {
                // Look ahead to find matches
                const oldLookAhead = findInArray(newWords[j], oldWords, i, 5);
                const newLookAhead = findInArray(oldWords[i], newWords, j, 5);

                if (oldLookAhead !== -1 && (newLookAhead === -1 || oldLookAhead < newLookAhead)) {
                    // Found new word in old text ahead - delete from old
                    const deleted = oldWords.slice(i, oldLookAhead).join('');
                    if (deleted) diff.push({ type: 'delete', text: deleted });
                    i = oldLookAhead;
                } else if (newLookAhead !== -1) {
                    // Found old word in new text ahead - insert from new
                    const inserted = newWords.slice(j, newLookAhead).join('');
                    if (inserted) diff.push({ type: 'insert', text: inserted });
                    j = newLookAhead;
                } else {
                    // No match found in lookahead - treat as replace
                    diff.push({ type: 'delete', text: oldWords[i] });
                    diff.push({ type: 'insert', text: newWords[j] });
                    i++;
                    j++;
                }
            }
        }

        return mergeDiff(diff);
    }

    /**
     * Find element in array within a limited range
     */
    function findInArray(element, array, startIndex, maxLookAhead) {
        const endIndex = Math.min(startIndex + maxLookAhead, array.length);
        for (let i = startIndex; i < endIndex; i++) {
            if (array[i] === element) {
                return i;
            }
        }
        return -1;
    }

    /**
     * Merge consecutive diff operations of the same type
     */
    function mergeDiff(diff) {
        const merged = [];
        let current = null;

        for (const op of diff) {
            if (!current || current.type !== op.type) {
                if (current) merged.push(current);
                current = { type: op.type, text: op.text };
            } else {
                current.text += op.text;
            }
        }

        if (current) merged.push(current);
        return merged;
    }

    /**
     * Render diff operations as HTML
     * @param {Array} diff - Array of diff operations
     * @returns {string} HTML string with styled spans
     */
    function renderDiff(diff) {
        let html = '';

        for (const op of diff) {
            const escapedText = escapeHtml(op.text);

            switch (op.type) {
                case 'equal':
                    html += escapedText;
                    break;
                case 'insert':
                    html += `<span class="added">${escapedText}</span>`;
                    break;
                case 'delete':
                    html += `<span class="deleted">${escapedText}</span>`;
                    break;
            }
        }

        return html;
    }

    /**
     * Commit changes by removing deleted text and unwrapping added text
     * This creates the fade-out effect via CSS transitions
     */
    function commitChanges() {
        // Remove all deleted spans
        const deletedSpans = termsContent.querySelectorAll('.deleted');
        deletedSpans.forEach(span => {
            span.remove();
        });

        // Unwrap added spans (replace with text content)
        const addedSpans = termsContent.querySelectorAll('.added');
        addedSpans.forEach(span => {
            // First add committed class to trigger fade transition
            span.classList.add('committed');

            // After transition, unwrap the span
            setTimeout(() => {
                const textNode = document.createTextNode(span.textContent);
                span.parentNode.replaceChild(textNode, span);
            }, 2000); // Match CSS transition duration
        });

        // Normalize the text content to merge adjacent text nodes
        termsContent.normalize();
    }

    /**
     * Escape HTML special characters
     */
    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    /**
     * Show loading message
     */
    function showLoading() {
        termsContent.innerHTML = '<div class="loading">Loading terms of service...</div>';
    }

    /**
     * Show error message
     */
    function showError(message) {
        termsContent.innerHTML = `<div class="loading" style="color: #e74c3c;">${escapeHtml(message)}</div>`;
    }

    // Start the application when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
