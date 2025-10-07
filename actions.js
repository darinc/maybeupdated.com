const USER_ACTIONS = {
    legal: [
        // Remove marketing/product language
        { find: /revolutionary/gi, replace: 'standard' },
        { find: /game-changing/gi, replace: 'basic' },
        { find: /seamless/gi, replace: 'limited' },
        { find: /world-class/gi, replace: 'standard' },
        { find: /unlimited/gi, replace: 'restricted' },
        { find: /guaranteed/gi, replace: 'not guaranteed' },
        { find: /we will/gi, replace: 'we may, at our sole discretion,' },
        { find: /your data is our top priority/gi, replace: 'your data is subject to our policies' },
        { find: /100%/gi, replace: '0%' },
        { find: /partnership/gi, replace: 'binding legal agreement' },
        { find: /valued (customer|partner)/gi, replace: 'User' },

        // Add legal language
        { find: /\. /g, replace: ', subject to the fullest extent of the law. ', chance: 0.15 },
        { find: /agreement/gi, replace: 'binding agreement, as defined in section 7.4a,' },
        { find: /damages/gi, replace: 'indirect, incidental, special, or consequential damages' },

        // Reset paragraphs when they get too crazy
        { action: 'reset', paragraphId: 0, chance: 0.02 },
        { action: 'reset', paragraphId: 1, chance: 0.02 },
        { action: 'reset', paragraphId: 4, chance: 0.02 }
    ],

    marketing: [
        // Replace boring with exciting
        { find: /standard/gi, replace: 'revolutionary' },
        { find: /basic/gi, replace: 'premium' },
        { find: /limited/gi, replace: 'unlimited' },
        { find: /restricted/gi, replace: 'flexible' },
        { find: /the service/gi, replace: 'the game-changing platform' },
        { find: /our service/gi, replace: 'our seamless service experience' },
        { find: /this service/gi, replace: 'this revolutionary platform' },
        { find: /platform/gi, replace: 'ecosystem', chance: 0.3 },
        { find: /user/gi, replace: 'valued customer' },
        { find: /data/gi, replace: 'precious data' },
        { find: /may/gi, replace: 'will definitely' },
        { find: /not guaranteed/gi, replace: 'fully guaranteed' },
        { find: /0%/gi, replace: '100%' },

        // Add marketing fluff
        { find: /\./g, replace: '. Experience the future today!', chance: 0.1 },
        { find: /good/gi, replace: 'incredible' },
        { find: /we reserve/gi, replace: 'we are excited to' }
    ],

    engineering: [
        // Technical replacements - more context-aware for grammar
        { find: /your data is/gi, replace: 'your asynchronous data streams are' },
        { find: /this data is/gi, replace: 'these asynchronous data streams are' },
        { find: /data generated/gi, replace: 'asynchronous data streams generated' },
        { find: /system/gi, replace: 'distributed microservices architecture' },
        { find: /software/gi, replace: 'cloud-native SaaS platform' },
        { find: /storage/gi, replace: 'blockchain-powered storage' },
        { find: /process/gi, replace: 'kubernetes-orchestrated process' },
        { find: /provide notice/gi, replace: 'deploy notifications via our CI/CD pipeline' },

        // Add technical details
        { find: /uptime/gi, replace: '99.999% uptime' },
        { find: /encrypted/gi, replace: 'military-grade AES-256 encrypted' },
        { find: /\./g, replace: '. Powered by our proprietary AI engine.', chance: 0.08 },
        { find: /api/gi, replace: 'RESTful API with GraphQL support' },
        { find: /performance/gi, replace: 'sub-millisecond latency performance' }
    ],

    product: [
        // User-focused language
        { find: /user/gi, replace: 'valued partner' },
        { find: /customer/gi, replace: 'cherished user' },
        { find: /contract/gi, replace: 'partnership' },
        { find: /terminate/gi, replace: 'pause to improve' },
        { find: /restrict/gi, replace: 'optimize' },
        { find: /limited/gi, replace: 'flexible' },

        // Add product features
        { find: /interface/gi, replace: 'delightful interface' },
        { find: /\./g, replace: ' with upcoming dark mode support.', chance: 0.1 },
        { find: /experience/gi, replace: 'user journey' },
        { find: /usage/gi, replace: 'engagement metrics' },
        { find: /problem/gi, replace: 'opportunity' }
    ],

    ceo: [
        // Strategic language - context-aware to preserve grammar
        { find: /the service/gi, replace: 'the strategic platform' },
        { find: /our service/gi, replace: 'our strategic platform' },
        { find: /to improve/gi, replace: 'to synergize' },
        { find: /right to change/gi, replace: 'right to pivot' },
        { find: /material changes/gi, replace: 'paradigm shifts' },
        { find: /goal/gi, replace: 'north star metric' },
        { find: /we work/gi, replace: 'we leverage our core competencies' },
        { find: /the plan/gi, replace: 'the strategic initiative' },

        // Add business speak
        { find: /\./g, replace: ' to maximize shareholder value.', chance: 0.1 },
        { find: /team/gi, replace: 'cross-functional stakeholders' },
        { find: /solution/gi, replace: 'holistic solution' },
        { find: /growth/gi, replace: 'hockey-stick growth' },

        // Disconnect for meetings (special action)
        { action: 'disconnect', minTime: 30000, maxTime: 180000, chance: 0.01 }
    ],

    compliance: [
        // Rewrite any paragraph back to original when it gets too corrupted
        // Very low chance so it happens roughly every 2-3 minutes
        { action: 'rewrite', paragraphId: 0, chance: 0.005 },
        { action: 'rewrite', paragraphId: 1, chance: 0.005 },
        { action: 'rewrite', paragraphId: 2, chance: 0.005 },
        { action: 'rewrite', paragraphId: 3, chance: 0.005 },
        { action: 'rewrite', paragraphId: 4, chance: 0.005 },
        { action: 'rewrite', paragraphId: 5, chance: 0.005 },
        { action: 'rewrite', paragraphId: 6, chance: 0.005 }
    ]
};

// Copy Editor just has the deduplicate action
const COPYEDITOR_ACTION = { action: 'deduplicate' };