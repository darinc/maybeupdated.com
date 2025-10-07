const PLAYBOOK = [
    // Round 1
    {
        user: 'marketing',
        action: 'replace',
        paragraphId: 0,
        targetText: 'revolutionary service',
        newText: 'revolutionary, game-changing service'
    },
    {
        user: 'legal',
        action: 'replace',
        paragraphId: 0,
        targetText: 'revolutionary, game-changing service',
        newText: 'standard service'
    },
    {
        user: 'marketing',
        action: 'replace',
        paragraphId: 0,
        targetText: 'standard service',
        newText: 'world-class platform experience'
    },
    {
        user: 'legal',
        action: 'replace',
        paragraphId: 0,
        targetText: 'and us.',
        newText: 'and us, as defined herein.'
    },
    {
        user: 'product',
        action: 'replace',
        paragraphId: 0,
        targetText: 'the User',
        newText: 'our valued customer'
    },

    // Round 2 - Warranties section
    {
        user: 'marketing',
        action: 'replace',
        paragraphId: 1,
        targetText: 'without any representations or warranties',
        newText: 'with our commitment to excellence'
    },
    {
        user: 'legal',
        action: 'replace',
        paragraphId: 1,
        targetText: 'with our commitment to excellence',
        newText: 'without warranties of any kind, express or implied'
    },
    {
        user: 'engineering',
        action: 'replace',
        paragraphId: 1,
        targetText: 'and non-infringement.',
        newText: 'and non-infringement. We guarantee 99.999% uptime powered by our distributed microservices architecture.'
    },
    {
        user: 'legal',
        action: 'replace',
        paragraphId: 1,
        targetText: 'We guarantee',
        newText: 'We do not guarantee'
    },
    {
        user: 'ceo',
        action: 'replace',
        paragraphId: 1,
        targetText: 'Service',
        newText: 'revolutionary platform'
    },

    // Round 3 - Data & Privacy
    {
        user: 'product',
        action: 'replace',
        paragraphId: 2,
        targetText: 'Your data is important to us',
        newText: 'Your data is our top priority and we cherish it'
    },
    {
        user: 'legal',
        action: 'add',
        paragraphId: 2,
        text: ' We may share your data with third parties at our sole discretion.',
        index: 'end'
    },
    {
        user: 'marketing',
        action: 'replace',
        paragraphId: 2,
        targetText: 'may share',
        newText: 'partner with trusted allies to enhance'
    },
    {
        user: 'engineering',
        action: 'add',
        paragraphId: 2,
        text: ' All data is encrypted using military-grade blockchain AI.',
        index: 'end'
    },
    {
        user: 'legal',
        action: 'replace',
        paragraphId: 2,
        targetText: 'encrypted',
        newText: 'stored'
    },
    {
        user: 'legal',
        action: 'rewrite',
        paragraphId: 2,
        text: DOCUMENT_CONTENT[2].text
    },

    // Round 4 - Use License
    {
        user: 'product',
        action: 'replace',
        paragraphId: 3,
        targetText: 'limited',
        newText: 'flexible'
    },
    {
        user: 'legal',
        action: 'replace',
        paragraphId: 3,
        targetText: 'flexible',
        newText: 'strictly limited'
    },
    {
        user: 'marketing',
        action: 'replace',
        paragraphId: 3,
        targetText: 'Service.',
        newText: 'Service. Unlock unlimited possibilities with our seamless integration!'
    },
    {
        user: 'legal',
        action: 'replace',
        paragraphId: 3,
        targetText: 'unlimited possibilities',
        newText: 'specific use cases as outlined in Section 12.3'
    },
    {
        user: 'engineering',
        action: 'replace',
        paragraphId: 3,
        targetText: 'software',
        newText: 'cloud-native SaaS platform'
    },
    {
        user: 'legal',
        action: 'rewrite',
        paragraphId: 1,
        text: DOCUMENT_CONTENT[1].text
    },

    // Round 5 - Liability
    {
        user: 'ceo',
        action: 'rewrite',
        paragraphId: 4,
        text: 'We are committed to delivering exceptional value and will work tirelessly to ensure your satisfaction with our innovative solutions.'
    },
    {
        user: 'legal',
        action: 'rewrite',
        paragraphId: 4,
        text: 'Our liability is limited to the fullest extent permitted by law. In no event shall we be liable for any damages whatsoever.'
    },
    {
        user: 'product',
        action: 'replace',
        paragraphId: 4,
        targetText: 'damages',
        newText: 'issues'
    },
    {
        user: 'legal',
        action: 'replace',
        paragraphId: 4,
        targetText: 'issues',
        newText: 'indirect, incidental, special, or consequential damages'
    },
    {
        user: 'marketing',
        action: 'replace',
        paragraphId: 4,
        targetText: 'whatsoever.',
        newText: 'whatsoever. We stand behind our world-class product 100%!'
    },
    {
        user: 'legal',
        action: 'replace',
        paragraphId: 4,
        targetText: 'We stand behind our world-class product 100%!',
        newText: ''
    },
    {
        user: 'legal',
        action: 'rewrite',
        paragraphId: 3,
        text: DOCUMENT_CONTENT[3].text
    },

    // Round 6 - Modifications
    {
        user: 'legal',
        action: 'replace',
        paragraphId: 5,
        targetText: 'may change',
        newText: 'reserve the absolute right to unilaterally modify'
    },
    {
        user: 'product',
        action: 'replace',
        paragraphId: 5,
        targetText: 'unilaterally modify',
        newText: 'thoughtfully update'
    },
    {
        user: 'engineering',
        action: 'add',
        paragraphId: 5,
        text: ' All changes will be deployed via our continuous integration pipeline.',
        index: 'end'
    },
    {
        user: 'marketing',
        action: 'replace',
        paragraphId: 5,
        targetText: 'posting the new Terms',
        newText: 'seamlessly updating our living document'
    },
    {
        user: 'legal',
        action: 'add',
        paragraphId: 5,
        text: ' Your continued use constitutes binding acceptance.',
        index: 'end'
    },
    {
        user: 'legal',
        action: 'rewrite',
        paragraphId: 4,
        text: DOCUMENT_CONTENT[4].text
    },

    // Round 7 - Termination
    {
        user: 'product',
        action: 'replace',
        paragraphId: 6,
        targetText: 'terminate or suspend',
        newText: 'pause to improve'
    },
    {
        user: 'legal',
        action: 'replace',
        paragraphId: 6,
        targetText: 'pause to improve',
        newText: 'immediately terminate without notice'
    },
    {
        user: 'marketing',
        action: 'add',
        paragraphId: 6,
        text: ' We value our partnership with you!',
        index: 'end'
    },
    {
        user: 'legal',
        action: 'replace',
        paragraphId: 6,
        targetText: 'partnership',
        newText: 'contractual relationship'
    },
    {
        user: 'ceo',
        action: 'replace',
        paragraphId: 6,
        targetText: 'termination.',
        newText: 'termination. This aligns with our core mission to optimize stakeholder value.'
    },
    {
        user: 'legal',
        action: 'replace',
        paragraphId: 6,
        targetText: 'This aligns with our core mission to optimize stakeholder value.',
        newText: ''
    },
    {
        user: 'legal',
        action: 'rewrite',
        paragraphId: 5,
        text: DOCUMENT_CONTENT[5].text
    },
    {
        user: 'legal',
        action: 'rewrite',
        paragraphId: 6,
        text: DOCUMENT_CONTENT[6].text
    },

    // Round 8 - More chaos
    {
        user: 'marketing',
        action: 'replace',
        paragraphId: 0,
        targetText: 'confirm',
        newText: 'enthusiastically agree'
    },
    {
        user: 'legal',
        action: 'replace',
        paragraphId: 0,
        targetText: 'enthusiastically agree',
        newText: 'acknowledge'
    },
    {
        user: 'engineering',
        action: 'add',
        paragraphId: 1,
        text: ' Powered by our proprietary AI engine.',
        index: 0
    },
    {
        user: 'legal',
        action: 'replace',
        paragraphId: 1,
        targetText: 'Powered by our proprietary AI engine. ',
        newText: ''
    },
    {
        user: 'product',
        action: 'replace',
        paragraphId: 2,
        targetText: 'usage patterns',
        newText: 'engagement metrics to delight users'
    },
    {
        user: 'legal',
        action: 'add',
        paragraphId: 3,
        text: ' Subject to all applicable laws and regulations.',
        index: 'end'
    },
    {
        user: 'ceo',
        action: 'replace',
        paragraphId: 4,
        targetText: 'liability',
        newText: 'commitment to excellence'
    },
    {
        user: 'legal',
        action: 'rewrite',
        paragraphId: 0,
        text: DOCUMENT_CONTENT[0].text
    },

    // Round 9 - Even more edits
    {
        user: 'legal',
        action: 'replace',
        paragraphId: 4,
        targetText: 'commitment to excellence',
        newText: 'limitation of liability'
    },
    {
        user: 'engineering',
        action: 'replace',
        paragraphId: 2,
        targetText: 'data',
        newText: 'asynchronous data streams'
    },
    {
        user: 'marketing',
        action: 'add',
        paragraphId: 5,
        text: ' Experience the future today!',
        index: 0
    },
    {
        user: 'legal',
        action: 'replace',
        paragraphId: 5,
        targetText: 'Experience the future today! ',
        newText: ''
    },
    {
        user: 'product',
        action: 'add',
        paragraphId: 3,
        text: ' with upcoming dark mode support',
        index: 'end'
    },

    // Round 10 - Final chaos
    {
        user: 'ceo',
        action: 'replace',
        paragraphId: 0,
        targetText: 'This document constitutes',
        newText: 'This partnership creates'
    },
    {
        user: 'legal',
        action: 'replace',
        paragraphId: 0,
        targetText: 'disrupting',
        newText: 'operating within'
    },
    {
        user: 'marketing',
        action: 'replace',
        paragraphId: 1,
        targetText: 'as is',
        newText: 'in its revolutionary state'
    },
    {
        user: 'engineering',
        action: 'add',
        paragraphId: 3,
        text: ' Built on a scalable microservices architecture.',
        index: 0
    },
    {
        user: 'product',
        action: 'replace',
        paragraphId: 6,
        targetText: 'breach the Terms',
        newText: 'need additional guidance'
    },
    {
        user: 'legal',
        action: 'replace',
        paragraphId: 6,
        targetText: 'need additional guidance',
        newText: 'violate any provision herein'
    },
    {
        user: 'ceo',
        action: 'replace',
        paragraphId: 5,
        targetText: 'modify',
        newText: 'strategically evolve'
    },
    {
        user: 'marketing',
        action: 'add',
        paragraphId: 2,
        text: ' Your privacy journey matters to us!',
        index: 0
    },
    {
        user: 'legal',
        action: 'replace',
        paragraphId: 2,
        targetText: 'Your privacy journey matters to us! ',
        newText: ''
    },
    {
        user: 'engineering',
        action: 'replace',
        paragraphId: 5,
        targetText: 'changes',
        newText: 'deprecations'
    },
    {
        user: 'product',
        action: 'replace',
        paragraphId: 0,
        targetText: 'User',
        newText: 'valued partner'
    }
];
