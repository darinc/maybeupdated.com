const USER_CONFIG = {
    legal: {
        name: 'Legal',
        color: '#d93025',
        typingSpeed: 40,  // Super fast typing - they're in a hurry to fix everything
        persona: {
            add: [' subject to the fullest extent of the law ', ', without limitation, ', ', as defined in section 7.4a, ', ' notwithstanding the foregoing '],
            remove: ['guaranteed', 'unlimited', 'instantly', 'free', 'seamless', 'revolutionary', 'game-changing'],
            replace: { 'your data': 'certain anonymized usage data', 'we will': 'we may, at our sole discretion,', 'is': 'may be considered', 'partnership': 'binding legal agreement'}
        }
    },
    marketing: {
        name: 'Marketing',
        color: '#1a73e8',
        typingSpeed: 80,
        persona: {
            add: [' revolutionary ', ' seamless ', ' world-class ', ' game-changing ', ' experience '],
            remove: ['limited', 'no warranties', 'not responsible', 'restrictions', 'binding contract'],
            replace: { 'good': 'incredible', 'service': 'ecosystem', 'platform': 'synergistic platform' }
        }
    },
    engineering: {
        name: 'Engineering',
        color: '#1e8e3e',
        typingSpeed: 100,
        persona: {
            add: [' powered by our proprietary blockchain AI ', ' with 99.999% uptime ', ' leveraging a microservice architecture '],
            remove: ['liability', 'damages', 'non-exclusive', 'if', 'may not'],
            replace: { 'data': 'asynchronous data streams', 'improve': 'optimize the algorithm for', 'change': 'deprecate' }
        }
    },
    product: {
        name: 'Product',
        color: '#f9ab00',
        typingSpeed: 90,
        persona: {
            add: [' with upcoming dark mode support ', ' to delight our users ', ' for a better user journey '],
            remove: ['In no event', 'heretofore', 'whatsoever', 'strictly limited'],
            replace: { 'user': 'valued customer', 'contract': 'partnership', 'agree to': 'help us build' }
        }
    },
    ceo: {
        name: 'C-Suite',
        color: '#5f6368',
        typingSpeed: 70,
        persona: {
            add: [' to synergize our core competencies ', ' to deliver a paradigm shift ', ' leveraging next-generation platforms '],
            remove: ['limited', 'strictly', 'basic', 'standard'],
            replace: { 'service': 'platform', 'improve': 'optimize', 'change': 'shift' }
        }
    },
    copyeditor: {
        name: 'Copy Editor',
        color: '#9334e6',
        typingSpeed: 60,
        persona: {}
    },
    compliance: {
        name: 'Compliance',
        color: '#f57c00',  // Orange/amber for caution
        typingSpeed: 50,
        persona: {}
    }
};
