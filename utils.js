// Simple animation helpers
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function randomBetween(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Text highlighting helpers
function wrapTextInSpan(element, startOffset, length, color) {
    const textNode = element.childNodes[0];
    if (!textNode || textNode.nodeType !== Node.TEXT_NODE) {
        return null;
    }

    // Create range for the text to wrap
    const range = document.createRange();
    range.setStart(textNode, startOffset);
    range.setEnd(textNode, startOffset + length);

    // Create span with background color
    const span = document.createElement('span');
    span.style.backgroundColor = color + '40'; // 40 for more opacity
    span.className = 'text-highlight';

    // Wrap the range in the span
    try {
        range.surroundContents(span);
        return span;
    } catch (e) {
        // If surroundContents fails, use manual approach
        const contents = range.extractContents();
        span.appendChild(contents);
        range.insertNode(span);
        return span;
    }
}

function unwrapSpan(span) {
    if (!span || !span.parentNode) return;

    const parent = span.parentNode;

    // Move all children out of span
    while (span.firstChild) {
        parent.insertBefore(span.firstChild, span);
    }

    // Remove the empty span
    parent.removeChild(span);

    // Merge adjacent text nodes
    parent.normalize();
}
