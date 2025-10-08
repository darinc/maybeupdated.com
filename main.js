// Share button functionality
function initializeShareButton() {
    const shareBtn = document.querySelector('.share-btn');

    // Create modal element
    const modal = document.createElement('div');
    modal.className = 'share-modal';
    modal.textContent = 'Link copied to clipboard!';
    document.body.appendChild(modal);

    shareBtn.addEventListener('click', async () => {
        try {
            // Copy current URL to clipboard
            await navigator.clipboard.writeText(window.location.href);
            logger.debug('URL copied to clipboard:', window.location.href);

            // Show modal
            modal.classList.add('show');

            // Hide modal after 2 seconds
            setTimeout(() => {
                modal.classList.remove('show');
            }, 2000);
        } catch (err) {
            logger.error('Failed to copy URL to clipboard:', err);
            modal.textContent = 'Failed to copy link';
            modal.classList.add('show');
            setTimeout(() => {
                modal.classList.remove('show');
                modal.textContent = 'Link copied to clipboard!';
            }, 2000);
        }
    });
}

// Start the simulation
document.addEventListener('DOMContentLoaded', () => {
    initializeShareButton();
    const manager = new DocumentManager();
    manager.start();
});
