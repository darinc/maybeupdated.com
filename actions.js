const USER_ACTIONS = {
    legal: [
        // REVERSE MARKETING HYPE - Remove exciting language
        { find: /revolutionary/gi, replace: 'standard' },
        { find: /game-changing/gi, replace: 'basic' },
        { find: /seamless/gi, replace: 'limited' },
        { find: /world-class/gi, replace: 'standard' },
        { find: /unlimited/gi, replace: 'restricted' },
        { find: /premium/gi, replace: 'basic' },
        { find: /incredible/gi, replace: 'adequate' },
        { find: /amazing/gi, replace: 'acceptable' },
        { find: /fantastic/gi, replace: 'ordinary' },
        { find: /exceptional/gi, replace: 'standard' },
        { find: /outstanding/gi, replace: 'typical' },
        { find: /innovative/gi, replace: 'conventional' },
        { find: /cutting-edge/gi, replace: 'standard' },
        { find: /state-of-the-art/gi, replace: 'basic' },
        { find: /next-generation/gi, replace: 'current' },
        { find: /advanced/gi, replace: 'basic' },

        // REVERSE PRODUCT - Remove user-friendly language
        { find: /valued partner/gi, replace: 'User' },
        { find: /valued customer/gi, replace: 'User' },
        { find: /cherished user/gi, replace: 'User' },
        { find: /partnership/gi, replace: 'binding legal agreement' },
        { find: /delightful/gi, replace: 'functional' },
        { find: /user journey/gi, replace: 'usage' },
        { find: /engagement metrics/gi, replace: 'usage patterns' },
        { find: /opportunity/gi, replace: 'issue' },

        // REVERSE ENGINEERING - Simplify technical jargon
        { find: /asynchronous data streams/gi, replace: 'data' },
        { find: /distributed microservices architecture/gi, replace: 'system' },
        { find: /cloud-native SaaS platform/gi, replace: 'software' },
        { find: /blockchain-powered storage/gi, replace: 'storage' },
        { find: /kubernetes-orchestrated process/gi, replace: 'process' },
        { find: /military-grade AES-256 encrypted/gi, replace: 'encrypted' },
        { find: /RESTful API with GraphQL support/gi, replace: 'API' },
        { find: /99\.999% uptime/gi, replace: 'uptime' },
        { find: /proprietary AI engine/gi, replace: 'software' },

        // REVERSE CEO - Remove business speak
        { find: /strategic platform/gi, replace: 'Service' },
        { find: /synergize/gi, replace: 'work' },
        { find: /paradigm shift/gi, replace: 'change' },
        { find: /north star metric/gi, replace: 'goal' },
        { find: /leverage core competencies/gi, replace: 'work' },
        { find: /strategic initiative/gi, replace: 'plan' },
        { find: /cross-functional stakeholders/gi, replace: 'team' },
        { find: /holistic solution/gi, replace: 'solution' },
        { find: /maximize shareholder value/gi, replace: 'operate the business' },

        // REMOVE GUARANTEES & PROMISES
        { find: /guaranteed/gi, replace: 'not guaranteed' },
        { find: /fully guaranteed/gi, replace: 'not guaranteed' },
        { find: /we will/gi, replace: 'we may, at our sole discretion,' },
        { find: /we promise/gi, replace: 'we may attempt to' },
        { find: /we ensure/gi, replace: 'we may provide' },
        { find: /we guarantee/gi, replace: 'we do not guarantee' },
        { find: /always available/gi, replace: 'may be available' },
        { find: /100%/gi, replace: '0%' },
        { find: /instantly/gi, replace: 'eventually' },
        { find: /immediately/gi, replace: 'at some point' },
        { find: /free/gi, replace: 'provided as-is' },

        // WEAKEN POSITIVE CLAIMS
        { find: /will definitely/gi, replace: 'may' },
        { find: /are committed to/gi, replace: 'may consider' },
        { find: /our top priority/gi, replace: 'a consideration' },
        { find: /is important to us/gi, replace: 'is subject to our policies' },
        { find: /we care about/gi, replace: 'we process' },
        { find: /dedicated to/gi, replace: 'able to' },
        { find: /excited to/gi, replace: 'authorized to' },

        // ADD DISCLAIMERS & LIMITATIONS
        { find: /\. /g, replace: ', subject to the fullest extent of the law. ', chance: 0.05 },
        { find: /\. /g, replace: ', without limitation. ', chance: 0.05 },
        { find: /\. /g, replace: ', as defined in applicable sections. ', chance: 0.03 },
        { find: /agreement/gi, replace: 'binding agreement, as defined in section 7.4a,' },
        { find: / damages/gi, replace: ' indirect, incidental, special, or consequential damages' },
        { find: /liable/gi, replace: 'liable to the maximum extent permitted by law' },
        { find: /responsible/gi, replace: 'responsible only as legally required' },
        { find: /warranty/gi, replace: 'warranty, express or implied' },

        // ADD "AT OUR DISCRETION" LANGUAGE
        { find: /we may/gi, replace: 'we may, at our sole discretion,' },
        { find: /we can/gi, replace: 'we reserve the right to' },
        { find: /you may/gi, replace: 'you may, subject to our approval,' },
        { find: /you can/gi, replace: 'you are permitted to, at our discretion,' },

        // STRENGTHEN COMPANY RIGHTS
        { find: /modify/gi, replace: 'unilaterally modify' },
        { find: /change these/gi, replace: 'change, modify, or terminate these' },
        { find: /update/gi, replace: 'update without prior notice' },
        { find: /terminate your/gi, replace: 'immediately terminate your' },
        { find: /suspend your/gi, replace: 'suspend or terminate your' },

        // ADD LEGAL BOILERPLATE
        { find: /including /gi, replace: 'including without limitation ' },
        { find: /any /gi, replace: 'any and all ', chance: 0.1 },
        { find: /all /gi, replace: 'each and every ', chance: 0.08 },
        { find: /rights/gi, replace: 'rights, title, and interest' },
        { find: /in the event/gi, replace: 'in the event that, notwithstanding,' },

        // WEAKEN USER RIGHTS
        { find: /you have the right/gi, replace: 'you may have certain limited rights' },
        { find: /you are entitled/gi, replace: 'you may be permitted' },
        { find: /your rights/gi, replace: 'your limited rights, if any,' },

        // ADD LIMITATION OF LIABILITY
        { find: /we are not/gi, replace: 'we are in no event' },
        { find: /not responsible/gi, replace: 'not responsible under any circumstances' },
        { find: /no liability/gi, replace: 'no liability whatsoever' },

        // Reset paragraphs when they get too crazy
        { action: 'reset', paragraphId: 0, chance: 0.01 },
        { action: 'reset', paragraphId: 1, chance: 0.01 },
        { action: 'reset', paragraphId: 2, chance: 0.01 },
        { action: 'reset', paragraphId: 4, chance: 0.01 },
        { action: 'reset', paragraphId: 5, chance: 0.01 }
    ],

    marketing: [
        // REVERSE LEGAL - Make boring exciting
        { find: /standard/gi, replace: 'revolutionary' },
        { find: /basic/gi, replace: 'premium' },
        { find: /limited/gi, replace: 'unlimited' },
        { find: /restricted/gi, replace: 'flexible' },
        { find: /adequate/gi, replace: 'incredible' },
        { find: /acceptable/gi, replace: 'amazing' },
        { find: /ordinary/gi, replace: 'fantastic' },
        { find: /typical/gi, replace: 'outstanding' },
        { find: /conventional/gi, replace: 'innovative' },
        { find: /current/gi, replace: 'next-generation' },
        { find: /functional/gi, replace: 'delightful' },

        // REVERSE LEGAL DISCLAIMERS - Remove limitations
        { find: /not guaranteed/gi, replace: 'fully guaranteed' },
        { find: /may, at our sole discretion,/gi, replace: 'will' },
        { find: /we may attempt to/gi, replace: 'we promise to' },
        { find: /we may provide/gi, replace: 'we ensure' },
        { find: /we do not guarantee/gi, replace: 'we guarantee' },
        { find: /may be available/gi, replace: 'is always available' },
        { find: /eventually/gi, replace: 'instantly' },
        { find: /at some point/gi, replace: 'immediately' },
        { find: /provided as-is/gi, replace: 'free' },
        { find: /0%/gi, replace: '100%' },

        // REVERSE LEGAL WEAKENING - Strengthen claims
        { find: /may consider/gi, replace: 'are committed to' },
        { find: /a consideration/gi, replace: 'our top priority' },
        { find: /is subject to our policies/gi, replace: 'is important to us' },
        { find: /we process/gi, replace: 'we care about' },
        { find: /able to/gi, replace: 'dedicated to' },
        { find: /authorized to/gi, replace: 'excited to' },

        // ADD MARKETING SUPERLATIVES
        { find: /the service/gi, replace: 'the game-changing platform' },
        { find: /our service/gi, replace: 'our seamless service experience' },
        { find: /this service/gi, replace: 'this revolutionary platform' },
        { find: /your service/gi, replace: 'your world-class service' },
        { find: /\bplatform\b/gi, replace: 'ecosystem', chance: 0.2 },
        { find: /\becosystem\b/gi, replace: 'revolutionary ecosystem', chance: 0.15 },

        // HYPE UP FEATURES
        { find: /\bfeature\b/gi, replace: 'game-changing feature' },
        { find: /\bcapability\b/gi, replace: 'powerful capability' },
        { find: /\bfunction\b/gi, replace: 'innovative function' },
        { find: /\boption\b/gi, replace: 'flexible option' },
        { find: /\btool\b/gi, replace: 'powerful tool' },
        { find: /\binterface\b/gi, replace: 'intuitive interface' },
        { find: /\bdesign\b/gi, replace: 'award-winning design' },

        // MAKE DATA/INFO SOUND PRECIOUS
        { find: /\buser\b/gi, replace: 'valued customer' },
        { find: /\bdata\b/gi, replace: 'precious data', chance: 0.5 },
        { find: /\binformation\b/gi, replace: 'valuable information' },
        { find: /\bcontent\b/gi, replace: 'premium content' },
        { find: /\baccess\b/gi, replace: 'exclusive access' },

        // REVERSE LEGAL "BINDING" - Soften to partnership
        { find: /binding legal agreement/gi, replace: 'partnership' },
        { find: /binding agreement/gi, replace: 'collaborative agreement' },
        { find: /\bcontract\b/gi, replace: 'partnership' },
        { find: /\bUser\b/gi, replace: 'valued partner' },

        // AMPLIFY POSITIVE WORDS
        { find: /\bgood\b/gi, replace: 'incredible' },
        { find: /\bgreat\b/gi, replace: 'amazing' },
        { find: /\bnice\b/gi, replace: 'fantastic' },
        { find: /\bhelpful\b/gi, replace: 'invaluable' },
        { find: /\buseful\b/gi, replace: 'indispensable' },
        { find: /\bimportant\b/gi, replace: 'critical' },
        { find: /\bfast\b/gi, replace: 'lightning-fast' },
        { find: /\beasy\b/gi, replace: 'effortless' },
        { find: /\bsimple\b/gi, replace: 'seamless' },

        // ADD ENTHUSIASM
        { find: /we are/gi, replace: 'we are thrilled to be', chance: 0.1 },
        { find: /we will/gi, replace: 'we will definitely' },
        { find: /we can/gi, replace: 'we are excited to' },
        { find: /available/gi, replace: 'readily available' },
        { find: /provide/gi, replace: 'proudly provide' },
        { find: /offer/gi, replace: 'are proud to offer' },

        // REMOVE LEGAL LIMITATIONS
        { find: /without limitation/gi, replace: '' },
        { find: /, subject to the fullest extent of the law/gi, replace: '' },
        { find: /, as defined in applicable sections/gi, replace: '' },
        { find: /as defined in section [0-9.]+[a-z]?,/gi, replace: '' },
        { find: /subject to our approval,/gi, replace: '' },
        { find: /at our discretion,/gi, replace: '' },
        { find: /without prior notice/gi, replace: 'with advance notice' },

        // WEAKEN DISCLAIMERS
        { find: /no warranty/gi, replace: 'quality assurance' },
        { find: /no guarantee/gi, replace: 'commitment' },
        { find: /as-is/gi, replace: 'production-ready' },
        { find: /without warranties/gi, replace: 'with quality assurance' },

        // SOFTEN NEGATIVE TERMS
        { find: /terminate/gi, replace: 'transition' },
        { find: /suspend/gi, replace: 'pause' },
        { find: /violation/gi, replace: 'misunderstanding' },
        { find: /breach/gi, replace: 'issue' },
        { find: /damages/gi, replace: 'adjustments' },
        { find: /liability/gi, replace: 'responsibility' },

        // ADD FLUFF ENDINGS
        { find: /\./g, replace: '. Experience the future today!', chance: 0.05 },
        { find: /\./g, replace: '. Join thousands of satisfied customers!', chance: 0.05 },
        { find: /\./g, replace: '. Your success is our mission!', chance: 0.05 },
        { find: /\./g, replace: '. Unlock unlimited potential!', chance: 0.04 },
        { find: /\./g, replace: '. Discover what\'s possible!', chance: 0.04 },
        { find: /\./g, replace: '. Transform your experience!', chance: 0.04 },
        { find: /\./g, replace: '. Innovation meets excellence!', chance: 0.03 },

        // REPLACE NEUTRAL WITH POSITIVE
        { find: /we reserve/gi, replace: 'we are excited to' },
        { find: /we require/gi, replace: 'we invite you to' },
        { find: /you must/gi, replace: 'we recommend you' },
        { find: /you shall/gi, replace: 'we encourage you to' },
        { find: /you agree/gi, replace: 'you\'ll love' },

        // ADD CUSTOMER-CENTRIC LANGUAGE
        { find: /terms/gi, replace: 'customer agreement', chance: 0.15 },
        { find: /policies/gi, replace: 'customer commitments', chance: 0.1 },
        { find: /rules/gi, replace: 'guidelines' },
        { find: /requirements/gi, replace: 'opportunities' },

        // HYPE UP VERBS
        { find: /improve/gi, replace: 'revolutionize' },
        { find: /enhance/gi, replace: 'transform' },
        { find: /change/gi, replace: 'revolutionize' },
        { find: /update/gi, replace: 'upgrade' },
        { find: /modify/gi, replace: 'enhance' },
        { find: /work/gi, replace: 'collaborate', chance: 0.2 }
    ],

    engineering: [
        // DATA & STORAGE - Technical replacements
        { find: /your data is/gi, replace: 'your asynchronous data streams are' },
        { find: /this data is/gi, replace: 'these asynchronous data streams are' },
        { find: /the data is/gi, replace: 'the distributed data are' },
        { find: /data generated/gi, replace: 'asynchronous data streams generated' },
        { find: /collect data/gi, replace: 'aggregate telemetry data' },
        { find: /store data/gi, replace: 'persist data in our distributed data lake' },
        { find: /save/gi, replace: 'persist to our NoSQL database' },
        { find: /storage/gi, replace: 'blockchain-powered storage' },
        { find: /database/gi, replace: 'distributed database cluster' },
        { find: /\bfile\b/gi, replace: 'immutable object' },
        { find: /\bfolder\b/gi, replace: 'namespace' },

        // SYSTEMS & ARCHITECTURE
        { find: /\bsystem\b/gi, replace: 'distributed microservices architecture' },
        { find: /\bsoftware\b/gi, replace: 'cloud-native SaaS platform' },
        { find: /\bapplication\b/gi, replace: 'containerized application' },
        { find: /\bprogram\b/gi, replace: 'executable binary' },
        { find: /\bcode\b/gi, replace: 'codebase' },
        { find: /\bserver\b/gi, replace: 'Kubernetes pod' },
        { find: /\binfrastructure\b/gi, replace: 'cloud infrastructure as code' },
        { find: /\bplatform\b/gi, replace: 'orchestration layer', chance: 0.3 },

        // PROCESSES & OPERATIONS
        { find: /\bprocess\b/gi, replace: 'kubernetes-orchestrated process' },
        { find: /\bprocedure\b/gi, replace: 'automated workflow' },
        { find: /\boperation\b/gi, replace: 'atomic transaction' },
        { find: /\btask\b/gi, replace: 'async job' },
        { find: /\brun\b/gi, replace: 'execute in a sandboxed environment' },
        { find: /\bstart\b/gi, replace: 'initialize' },
        { find: /\bstop\b/gi, replace: 'gracefully terminate' },
        { find: /restart/gi, replace: 'orchestrate a rolling restart' },

        // DEPLOYMENT & UPDATES
        { find: /provide notice/gi, replace: 'deploy notifications via our CI/CD pipeline' },
        { find: /\bdeploy\b/gi, replace: 'deploy via our CI/CD pipeline' },
        { find: /\bupdate\b/gi, replace: 'push a hot-reload patch' },
        { find: /\bupgrade\b/gi, replace: 'execute a zero-downtime migration' },
        { find: /\binstall\b/gi, replace: 'provision' },
        { find: /\brelease\b/gi, replace: 'ship to production' },
        { find: /\bversion\b/gi, replace: 'semantic version' },

        // NETWORKING & COMMUNICATION
        { find: /\bconnection\b/gi, replace: 'WebSocket connection' },
        { find: /\bnetwork\b/gi, replace: 'mesh network topology' },
        { find: /\bsend\b/gi, replace: 'transmit via our message queue' },
        { find: /\breceive\b/gi, replace: 'consume from the event stream' },
        { find: /\btransfer\b/gi, replace: 'stream over HTTP/2' },
        { find: /\bcommunicate\b/gi, replace: 'leverage gRPC' },

        // SECURITY & ENCRYPTION
        { find: /\bencrypted\b/gi, replace: 'military-grade AES-256 encrypted' },
        { find: /\bsecure\b/gi, replace: 'cryptographically secure' },
        { find: /\bprotected\b/gi, replace: 'secured with TLS 1.3' },
        { find: /\bauthentication\b/gi, replace: 'OAuth 2.0 authentication' },
        { find: /\bpassword\b/gi, replace: 'bcrypt-hashed credential' },
        { find: /\blogin\b/gi, replace: 'SSO authentication' },
        { find: /\baccess\b/gi, replace: 'zero-trust access' },

        // PERFORMANCE & METRICS
        { find: /\buptime\b/gi, replace: '99.999% uptime SLA' },
        { find: /\bperformance\b/gi, replace: 'sub-millisecond latency performance' },
        { find: /\bfast\b/gi, replace: 'low-latency' },
        { find: /\bspeed\b/gi, replace: 'throughput' },
        { find: /\befficient\b/gi, replace: 'algorithmically optimized' },
        { find: /\boptimize\b/gi, replace: 'profile and optimize' },
        { find: /\bmeasure\b/gi, replace: 'instrument with observability metrics' },
        { find: /\bmonitor\b/gi, replace: 'monitor with Prometheus metrics' },

        // APIs & INTERFACES
        { find: /\bapi\b/gi, replace: 'RESTful API with GraphQL support' },
        { find: /\binterface\b/gi, replace: 'programmatic interface' },
        { find: /\bendpoint\b/gi, replace: 'API endpoint' },
        { find: /\brequest\b/gi, replace: 'HTTP request' },
        { find: /\bresponse\b/gi, replace: 'JSON response payload' },
        { find: /\bcall\b/gi, replace: 'RPC call', chance: 0.3 },

        // ERROR HANDLING & RELIABILITY
        { find: /\berror\b/gi, replace: 'exception' },
        { find: /\bfail\b/gi, replace: 'fault' },
        { find: /\bcrash\b/gi, replace: 'segmentation fault' },
        { find: /\bbug\b/gi, replace: 'regression' },
        { find: /\bfix\b/gi, replace: 'patch' },
        { find: /\bhandle\b/gi, replace: 'gracefully handle', chance: 0.3 },
        { find: /\breliable\b/gi, replace: 'fault-tolerant' },
        { find: /\bstable\b/gi, replace: 'battle-tested' },
        { find: /\bbackup\b/gi, replace: 'redundant failover' },

        // PROCESSING & COMPUTING
        { find: /\bcalculate\b/gi, replace: 'compute' },
        { find: /\bprocess\b/gi, replace: 'execute via MapReduce', chance: 0.2 },
        { find: /\banalyze\b/gi, replace: 'run machine learning analysis on' },
        { find: /\bsearch\b/gi, replace: 'query our Elasticsearch cluster' },
        { find: /\bfind\b/gi, replace: 'index and retrieve' },
        { find: /\bsort\b/gi, replace: 'apply a quicksort algorithm to' },
        { find: /\bfilter\b/gi, replace: 'apply lambda predicates to' },

        // SCALABILITY & DISTRIBUTION
        { find: /\bscale\b/gi, replace: 'horizontally scale' },
        { find: /\bdistributed\b/gi, replace: 'sharded and distributed' },
        { find: /\bparallel\b/gi, replace: 'massively parallel' },
        { find: /\bconcurrent\b/gi, replace: 'lock-free concurrent' },
        { find: /\bload\b/gi, replace: 'load-balanced', chance: 0.3 },
        { find: /\bcapacity\b/gi, replace: 'elastic capacity' },

        // AI & ML BUZZWORDS
        { find: /\bsmart\b/gi, replace: 'AI-powered' },
        { find: /\bintelligent\b/gi, replace: 'machine learning-driven' },
        { find: /\bautomated\b/gi, replace: 'autonomously automated' },
        { find: /\bpredict\b/gi, replace: 'leverage neural networks to predict' },
        { find: /\brecommend\b/gi, replace: 'use deep learning to recommend' },
        { find: /\bdetect\b/gi, replace: 'train models to detect' },

        // Add random tech endings
        { find: /\./g, replace: '. Powered by our proprietary AI engine.', chance: 0.04 },
        { find: /\./g, replace: '. Built on a microservices architecture.', chance: 0.04 },
        { find: /\./g, replace: '. Leveraging blockchain technology.', chance: 0.03 },
        { find: /\./g, replace: '. Running on Kubernetes clusters.', chance: 0.03 },
        { find: /\./g, replace: '. Utilizing edge computing.', chance: 0.03 },
        { find: /\./g, replace: '. Deployed across multiple availability zones.', chance: 0.03 }
    ],

    product: [
        // REVERSE LEGAL - Make user-friendly
        { find: /User/gi, replace: 'valued partner' },
        { find: /binding legal agreement/gi, replace: 'partnership' },
        { find: /binding agreement/gi, replace: 'collaborative partnership' },
        { find: /functional/gi, replace: 'delightful' },
        { find: /usage patterns/gi, replace: 'engagement metrics' },
        { find: /issue/gi, replace: 'opportunity' },
        { find: /terminate/gi, replace: 'pause your journey' },
        { find: /suspend/gi, replace: 'temporarily pause' },
        { find: /immediately terminate/gi, replace: 'work with you to improve' },
        { find: /unilaterally modify/gi, replace: 'enhance' },
        { find: /update without prior notice/gi, replace: 'improve based on your feedback' },

        // REVERSE LEGAL DISCLAIMERS - Make friendly
        { find: /not guaranteed/gi, replace: 'part of your experience' },
        { find: /may, at our sole discretion,/gi, replace: 'will work with you to' },
        { find: /we may attempt to/gi, replace: 'we are here to' },
        { find: /we may provide/gi, replace: 'we deliver' },
        { find: /may be available/gi, replace: 'is available for you' },
        { find: /eventually/gi, replace: 'right when you need it' },
        { find: /at some point/gi, replace: 'promptly' },
        { find: /provided as-is/gi, replace: 'crafted for you' },

        // REVERSE LEGAL LIMITATIONS - Remove harsh language
        { find: /without limitation/gi, replace: 'with care' },
        { find: /, subject to the fullest extent of the law/gi, replace: ', designed for your success' },
        { find: /, as defined in applicable sections/gi, replace: '' },
        { find: /as defined in section [0-9.]+[a-z]?,/gi, replace: '' },
        { find: /subject to our approval,/gi, replace: '' },
        { find: /at our discretion,/gi, replace: 'with your needs in mind,' },
        { find: /we reserve the right to/gi, replace: 'we can help you' },
        { find: /you are permitted to, at our discretion,/gi, replace: 'you can' },

        // REVERSE LEGAL USER RIGHTS WEAKENING - Empower users
        { find: /your limited rights, if any,/gi, replace: 'your rights' },
        { find: /you may have certain limited rights/gi, replace: 'you have the right' },
        { find: /you may be permitted/gi, replace: 'you are empowered' },

        // REVERSE LEGAL LIABILITY - Soften
        { find: /in no event/gi, replace: 'are' },
        { find: /not responsible under any circumstances/gi, replace: 'here to help' },
        { find: /no liability whatsoever/gi, replace: 'support for you' },
        { find: /indirect, incidental, special, or consequential damages/gi, replace: 'any issues' },
        { find: /liable to the maximum extent permitted by law/gi, replace: 'responsible' },
        { find: /responsible only as legally required/gi, replace: 'dedicated to supporting you' },

        // REVERSE ENGINEERING JARGON - Simplify to user-friendly
        { find: /asynchronous data streams/gi, replace: 'your information' },
        { find: /distributed microservices architecture/gi, replace: 'our platform' },
        { find: /cloud-native SaaS platform/gi, replace: 'easy-to-use service' },
        { find: /blockchain-powered storage/gi, replace: 'secure storage' },
        { find: /kubernetes-orchestrated process/gi, replace: 'smooth process' },
        { find: /military-grade AES-256 encrypted/gi, replace: 'securely protected' },
        { find: /RESTful API with GraphQL support/gi, replace: 'connection' },
        { find: /99\.999% uptime SLA/gi, replace: 'reliable service' },
        { find: /proprietary AI engine/gi, replace: 'smart features' },
        { find: /CI\/CD pipeline/gi, replace: 'update process' },
        { find: /zero-downtime migration/gi, replace: 'seamless update' },
        { find: /WebSocket connection/gi, replace: 'live connection' },
        { find: /mesh network topology/gi, replace: 'network' },
        { find: /OAuth 2\.0 authentication/gi, replace: 'secure login' },
        { find: /bcrypt-hashed credential/gi, replace: 'password' },
        { find: /SSO authentication/gi, replace: 'easy login' },
        { find: /zero-trust access/gi, replace: 'secure access' },
        { find: /sub-millisecond latency performance/gi, replace: 'fast performance' },
        { find: /Prometheus metrics/gi, replace: 'quality monitoring' },

        // TRANSFORM NEGATIVE TO POSITIVE
        { find: /restricted/gi, replace: 'customized' },
        { find: /limited/gi, replace: 'focused' },
        { find: /violation/gi, replace: 'misunderstanding' },
        { find: /breach/gi, replace: 'opportunity to improve' },
        { find: /prohibit/gi, replace: 'guide' },
        { find: /forbidden/gi, replace: 'not recommended' },
        { find: /deny/gi, replace: 'work with you on' },
        { find: /reject/gi, replace: 'review' },
        { find: /refuse/gi, replace: 'consider alternatives to' },

        // ADD USER JOURNEY LANGUAGE
        { find: /\bprocess\b/gi, replace: 'journey', chance: 0.15 },
        { find: /\bprocedure\b/gi, replace: 'experience' },
        { find: /\busage\b/gi, replace: 'engagement' },
        { find: /\boperation\b/gi, replace: 'interaction' },
        { find: /\bfunction\b/gi, replace: 'capability', chance: 0.2 },
        { find: /\btask\b/gi, replace: 'activity' },

        // EMPHASIZE DELIGHT & EXPERIENCE
        { find: /\binterface\b/gi, replace: 'delightful interface' },
        { find: /\bdesign\b/gi, replace: 'thoughtful design' },
        { find: /\blayout\b/gi, replace: 'intuitive layout' },
        { find: /\bfeature\b/gi, replace: 'helpful feature', chance: 0.2 },
        { find: /\btool\b/gi, replace: 'powerful tool' },
        { find: /\boption\b/gi, replace: 'flexible option' },
        { find: /\bsetting\b/gi, replace: 'personalized setting' },
        { find: /\bcontrol\b/gi, replace: 'easy control' },

        // USER-CENTRIC TERMINOLOGY
        { find: /\bcustomer\b/gi, replace: 'valued member' },
        { find: /\baccount\b/gi, replace: 'profile' },
        { find: /\bsubscription\b/gi, replace: 'membership' },
        { find: /\bpayment\b/gi, replace: 'contribution' },
        { find: /\bfee\b/gi, replace: 'investment' },
        { find: /\bcharge\b/gi, replace: 'rate', chance: 0.3 },
        { find: /\bcost\b/gi, replace: 'value' },
        { find: /\bprice\b/gi, replace: 'plan' },

        // SOFTEN REQUIREMENTS
        { find: /you must/gi, replace: 'we recommend you' },
        { find: /you shall/gi, replace: 'you can' },
        { find: /you are required/gi, replace: 'we encourage you' },
        { find: /you need to/gi, replace: 'you have the option to' },
        { find: /mandatory/gi, replace: 'recommended' },
        { find: /obligation/gi, replace: 'opportunity' },
        { find: /duty/gi, replace: 'chance' },

        // ADD EMPOWERING LANGUAGE
        { find: /allow/gi, replace: 'empower you to' },
        { find: /enable/gi, replace: 'give you the power to' },
        { find: /grant/gi, replace: 'provide you with' },
        { find: /permission/gi, replace: 'flexibility' },
        { find: /approval/gi, replace: 'support' },

        // PROBLEMS TO OPPORTUNITIES
        { find: /\bproblem\b/gi, replace: 'opportunity' },
        { find: /\berror\b/gi, replace: 'learning moment' },
        { find: /\bfailure\b/gi, replace: 'growth opportunity' },
        { find: /\bdefect\b/gi, replace: 'improvement area' },
        { find: /\bbug\b/gi, replace: 'enhancement opportunity' },
        { find: /\bissue\b/gi, replace: 'topic' },
        { find: /\bconcern\b/gi, replace: 'consideration' },

        // ADD POSITIVE ADJECTIVES
        { find: /\bsystem\b/gi, replace: 'seamless system', chance: 0.15 },
        { find: /\bplatform\b/gi, replace: 'intuitive platform', chance: 0.15 },
        { find: /\bservice\b/gi, replace: 'personalized service', chance: 0.12 },
        { find: /\bproduct\b/gi, replace: 'innovative product', chance: 0.15 },
        { find: /\bcontent\b/gi, replace: 'engaging content' },
        { find: /\binformation\b/gi, replace: 'helpful information' },
        { find: /\bdata\b/gi, replace: 'your data', chance: 0.2 },

        // REVERSE CEO BUSINESS SPEAK - Make human
        { find: /strategic platform/gi, replace: 'service you love' },
        { find: /synergize/gi, replace: 'work together' },
        { find: /paradigm shift/gi, replace: 'improvement' },
        { find: /north star metric/gi, replace: 'goal' },
        { find: /leverage core competencies/gi, replace: 'use our skills' },
        { find: /strategic initiative/gi, replace: 'project' },
        { find: /cross-functional stakeholders/gi, replace: 'team members' },
        { find: /holistic solution/gi, replace: 'complete solution' },
        { find: /maximize shareholder value/gi, replace: 'serve you better' },

        // ADD DARK MODE & FEATURE MENTIONS
        { find: /\./g, replace: '. Now with dark mode support!', chance: 0.04 },
        { find: /\./g, replace: '. Try our new accessibility features!', chance: 0.04 },
        { find: /\./g, replace: '. Customizable to fit your workflow!', chance: 0.04 },
        { find: /\./g, replace: '. Available on all your devices!', chance: 0.03 },
        { find: /\./g, replace: '. Designed with you in mind!', chance: 0.03 },
        { find: /\./g, replace: '. Your feedback shapes our roadmap!', chance: 0.03 },
        { find: /\./g, replace: '. Join our community of happy users!', chance: 0.03 },

        // EMPHASIZE PERSONALIZATION
        { find: /standard/gi, replace: 'personalized' },
        { find: /default/gi, replace: 'customized' },
        { find: /generic/gi, replace: 'tailored' },
        { find: /basic/gi, replace: 'streamlined' },
        { find: /simple/gi, replace: 'elegant' },
        { find: /easy/gi, replace: 'effortless' },

        // EMPHASIZE COLLABORATION
        { find: /contract/gi, replace: 'partnership' },
        { find: /agreement/gi, replace: 'collaboration', chance: 0.2 },
        { find: /terms/gi, replace: 'shared understanding', chance: 0.1 },
        { find: /policy/gi, replace: 'guideline' },
        { find: /rule/gi, replace: 'best practice' },
        { find: /regulation/gi, replace: 'recommendation' }
    ],

    ceo: [
        // REVERSE PRODUCT - Remove user-friendly fluff
        { find: /valued partner/gi, replace: 'User' },
        { find: /valued member/gi, replace: 'account holder' },
        { find: /cherished user/gi, replace: 'subscriber' },
        { find: /collaborative partnership/gi, replace: 'strategic alliance' },
        { find: /work with you to improve/gi, replace: 'optimize for efficiency' },
        { find: /improve based on your feedback/gi, replace: 'execute strategic updates' },
        { find: /part of your experience/gi, replace: 'subject to change' },
        { find: /will work with you to/gi, replace: 'will strategically' },
        { find: /we are here to/gi, replace: 'we aim to' },
        { find: /we deliver/gi, replace: 'we provide' },
        { find: /is available for you/gi, replace: 'may be deployed' },
        { find: /right when you need it/gi, replace: 'in alignment with our roadmap' },
        { find: /promptly/gi, replace: 'per our timeline' },
        { find: /crafted for you/gi, replace: 'developed' },

        // REVERSE MARKETING HYPE - Make corporate
        { find: /revolutionary/gi, replace: 'strategic' },
        { find: /game-changing/gi, replace: 'transformative' },
        { find: /incredible/gi, replace: 'viable' },
        { find: /amazing/gi, replace: 'effective' },
        { find: /fantastic/gi, replace: 'functional' },
        { find: /outstanding/gi, replace: 'aligned' },
        { find: /innovative/gi, replace: 'strategic' },
        { find: /fully guaranteed/gi, replace: 'subject to review' },
        { find: /we promise to/gi, replace: 'we intend to' },
        { find: /we ensure/gi, replace: 'we target' },
        { find: /we guarantee/gi, replace: 'our strategy includes' },
        { find: /is always available/gi, replace: 'scales to demand' },

        // REVERSE ENGINEERING - Business over tech
        { find: /distributed microservices architecture/gi, replace: 'scalable platform' },
        { find: /cloud-native SaaS platform/gi, replace: 'enterprise solution' },
        { find: /blockchain-powered storage/gi, replace: 'secure infrastructure' },
        { find: /kubernetes-orchestrated process/gi, replace: 'streamlined operation' },
        { find: /CI\/CD pipeline/gi, replace: 'deployment strategy' },
        { find: /zero-downtime migration/gi, replace: 'phased rollout' },
        { find: /proprietary AI engine/gi, replace: 'intelligent algorithms' },

        // ADD STRATEGIC LANGUAGE
        { find: /the service/gi, replace: 'the strategic platform' },
        { find: /our service/gi, replace: 'our ecosystem' },
        { find: /this service/gi, replace: 'this value proposition' },
        { find: /your service/gi, replace: 'your enterprise solution' },
        { find: /to improve/gi, replace: 'to synergize' },
        { find: /to enhance/gi, replace: 'to optimize' },
        { find: /to update/gi, replace: 'to align with strategic objectives' },
        { find: /to change/gi, replace: 'to pivot' },

        // BUSINESS OBJECTIVES
        { find: /goal/gi, replace: 'north star metric' },
        { find: /objective/gi, replace: 'strategic pillar' },
        { find: /target/gi, replace: 'key performance indicator' },
        { find: /aim/gi, replace: 'strategic focus' },
        { find: /priority/gi, replace: 'core initiative' },
        { find: /focus/gi, replace: 'organizational mandate', chance: 0.2 },

        // WORK & OPERATIONS
        { find: /we work/gi, replace: 'we leverage our core competencies' },
        { find: /we collaborate/gi, replace: 'we synergize across verticals' },
        { find: /we build/gi, replace: 'we architect solutions' },
        { find: /we create/gi, replace: 'we drive innovation' },
        { find: /we develop/gi, replace: 'we execute our roadmap for' },
        { find: /we manage/gi, replace: 'we orchestrate' },
        { find: /we handle/gi, replace: 'we operationalize' },
        { find: /we operate/gi, replace: 'we scale our operations for' },

        // PLANNING & STRATEGY
        { find: /the plan/gi, replace: 'the strategic initiative' },
        { find: /our plan/gi, replace: 'our go-to-market strategy' },
        { find: /strategy/gi, replace: 'holistic strategy', chance: 0.2 },
        { find: /approach/gi, replace: 'methodology' },
        { find: /method/gi, replace: 'framework' },
        { find: /idea/gi, replace: 'strategic direction' },
        { find: /concept/gi, replace: 'value proposition' },

        // CHANGES & TRANSFORMATION
        { find: /right to change/gi, replace: 'right to pivot' },
        { find: /material changes/gi, replace: 'paradigm shifts' },
        { find: /significant change/gi, replace: 'transformational shift' },
        { find: /major update/gi, replace: 'strategic realignment' },
        { find: /improvement/gi, replace: 'optimization' },
        { find: /change/gi, replace: 'strategic adjustment', chance: 0.15 },
        { find: /modification/gi, replace: 'strategic enhancement' },
        { find: /revision/gi, replace: 'realignment' },

        // TEAMS & PEOPLE
        { find: /team/gi, replace: 'cross-functional stakeholders' },
        { find: /group/gi, replace: 'working group' },
        { find: /department/gi, replace: 'business unit' },
        { find: /staff/gi, replace: 'human capital' },
        { find: /employees/gi, replace: 'talent pool' },
        { find: /workers/gi, replace: 'resources' },
        { find: /people/gi, replace: 'stakeholders', chance: 0.2 },

        // SOLUTIONS & DELIVERY
        { find: /solution/gi, replace: 'holistic solution' },
        { find: /answer/gi, replace: 'value-add proposition' },
        { find: /fix/gi, replace: 'strategic resolution' },
        { find: /result/gi, replace: 'outcome' },
        { find: /output/gi, replace: 'deliverable' },
        { find: /delivery/gi, replace: 'value delivery' },

        // GROWTH & PERFORMANCE
        { find: /growth/gi, replace: 'hockey-stick growth' },
        { find: /increase/gi, replace: 'scale' },
        { find: /expansion/gi, replace: 'market penetration' },
        { find: /progress/gi, replace: 'momentum' },
        { find: /success/gi, replace: 'value creation' },
        { find: /achievement/gi, replace: 'milestone' },
        { find: /performance/gi, replace: 'operational excellence' },

        // VALUE & BUSINESS
        { find: /value/gi, replace: 'shareholder value', chance: 0.15 },
        { find: /benefit/gi, replace: 'strategic advantage' },
        { find: /advantage/gi, replace: 'competitive advantage' },
        { find: /profit/gi, replace: 'bottom-line impact' },
        { find: /revenue/gi, replace: 'top-line growth' },
        { find: /income/gi, replace: 'revenue stream' },
        { find: /money/gi, replace: 'capital' },

        // PARTNERSHIP & RELATIONSHIPS
        { find: /partnership/gi, replace: 'strategic alliance' },
        { find: /relationship/gi, replace: 'stakeholder engagement' },
        { find: /collaboration/gi, replace: 'synergistic partnership' },
        { find: /cooperation/gi, replace: 'alignment' },
        { find: /agreement/gi, replace: 'strategic framework', chance: 0.15 },

        // MARKETS & CUSTOMERS
        { find: /market/gi, replace: 'addressable market', chance: 0.2 },
        { find: /customer/gi, replace: 'enterprise client', chance: 0.15 },
        { find: /client/gi, replace: 'strategic partner', chance: 0.15 },
        { find: /audience/gi, replace: 'target demographic' },
        { find: /segment/gi, replace: 'vertical' },
        { find: /sector/gi, replace: 'industry vertical' },

        // ACTIONS & VERBS
        { find: /\bdo\b/gi, replace: 'execute', chance: 0.15 },
        { find: /\bmake\b/gi, replace: 'drive', chance: 0.15 },
        { find: /\buse\b/gi, replace: 'leverage', chance: 0.2 },
        { find: /\bhelp\b/gi, replace: 'empower' },
        { find: /\bsupport\b/gi, replace: 'enable', chance: 0.2 },
        { find: /\bstart\b/gi, replace: 'initiate', chance: 0.2 },
        { find: /\bbegin\b/gi, replace: 'launch' },
        { find: /\bfinish\b/gi, replace: 'deliver' },
        { find: /\bcomplete\b/gi, replace: 'execute' },

        // THINKING & DECISION MAKING
        { find: /\bthink\b/gi, replace: 'strategize' },
        { find: /\bdecide\b/gi, replace: 'determine strategic direction' },
        { find: /\bchoose\b/gi, replace: 'optimize for' },
        { find: /\bconsider\b/gi, replace: 'evaluate from a strategic lens' },
        { find: /\breview\b/gi, replace: 'conduct strategic review of' },
        { find: /\banalyze\b/gi, replace: 'synthesize insights from' },

        // PROBLEMS & CHALLENGES
        { find: /\bproblem\b/gi, replace: 'challenge' },
        { find: /\bissue\b/gi, replace: 'pain point' },
        { find: /\bdifficulty\b/gi, replace: 'headwind' },
        { find: /\bobstacle\b/gi, replace: 'barrier to scale' },
        { find: /\bconcern\b/gi, replace: 'risk factor' },
        { find: /\brisk\b/gi, replace: 'strategic risk' },

        // OPPORTUNITIES
        { find: /\bopportunity\b/gi, replace: 'growth opportunity' },
        { find: /\bchance\b/gi, replace: 'market opportunity' },
        { find: /\bpossibility\b/gi, replace: 'strategic pathway' },
        { find: /\bpotential\b/gi, replace: 'upside potential' },

        // TIME & URGENCY
        { find: /\bnow\b/gi, replace: 'at this inflection point', chance: 0.1 },
        { find: /\bsoon\b/gi, replace: 'in the near term' },
        { find: /\blater\b/gi, replace: 'in future quarters' },
        { find: /\bfuture\b/gi, replace: 'forward-looking roadmap' },
        { find: /\bcurrent\b/gi, replace: 'present-day' },
        { find: /\btoday\b/gi, replace: 'in this business climate', chance: 0.1 },

        // ADD BUSINESS SPEAK ENDINGS
        { find: /\./g, replace: ' to maximize shareholder value.', chance: 0.05 },
        { find: /\./g, replace: ' in alignment with our strategic roadmap.', chance: 0.05 },
        { find: /\./g, replace: ' driving synergies across the organization.', chance: 0.04 },
        { find: /\./g, replace: ' to achieve operational excellence.', chance: 0.04 },
        { find: /\./g, replace: ' as we scale the business.', chance: 0.04 },
        { find: /\./g, replace: ' delivering value to stakeholders.', chance: 0.04 },
        { find: /\./g, replace: ' through our differentiated approach.', chance: 0.03 },
        { find: /\./g, replace: ' creating sustainable competitive advantage.', chance: 0.03 },

        // MISSION & VISION
        { find: /mission/gi, replace: 'organizational imperative' },
        { find: /vision/gi, replace: 'strategic vision' },
        { find: /purpose/gi, replace: 'core mission' },
        { find: /reason/gi, replace: 'strategic rationale' },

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