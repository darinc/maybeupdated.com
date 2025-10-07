const USER_ACTIONS = {
    legal: [
        // REVERSE MARKETING HYPE - Remove exciting language
        { find: /\brevolutionary\b/gi, replace: 'standard' },
        { find: /\bgame-changing\b/gi, replace: 'basic' },
        { find: /\bseamless\b/gi, replace: 'limited' },
        { find: /\bworld-class\b/gi, replace: 'standard' },
        { find: /\bunlimited\b/gi, replace: 'restricted' },
        { find: /\bpremium\b/gi, replace: 'basic' },
        { find: /\bincredible\b/gi, replace: 'adequate' },
        { find: /\bamazing\b/gi, replace: 'acceptable' },
        { find: /\bfantastic\b/gi, replace: 'ordinary' },
        { find: /\bexceptional\b/gi, replace: 'standard' },
        { find: /\boutstanding\b/gi, replace: 'typical' },
        { find: /\binnovative\b/gi, replace: 'conventional' },
        { find: /\bcutting-edge\b/gi, replace: 'standard' },
        { find: /\bstate-of-the-art\b/gi, replace: 'basic' },
        { find: /\bnext-generation\b/gi, replace: 'current' },
        { find: /\badvanced\b/gi, replace: 'basic' },

        // REVERSE PRODUCT - Remove user-friendly language
        { find: /\bvalued partner\b/gi, replace: 'User' },
        { find: /\bvalued customer\b/gi, replace: 'User' },
        { find: /\bcherished user\b/gi, replace: 'User' },
        { find: /\bpartnership\b/gi, replace: 'binding legal agreement' },
        { find: /\bdelightful\b/gi, replace: 'functional' },
        { find: /\buser journey\b/gi, replace: 'usage' },
        { find: /\bengagement metrics\b/gi, replace: 'usage patterns' },
        { find: /\bopportunity\b/gi, replace: 'issue' },

        // REVERSE ENGINEERING - Simplify technical jargon
        { find: /\basynchronous data streams\b/gi, replace: 'data' },
        { find: /\bdistributed microservices architecture\b/gi, replace: 'system' },
        { find: /\bcloud-native SaaS platform\b/gi, replace: 'software' },
        { find: /\bblockchain-powered storage\b/gi, replace: 'storage' },
        { find: /\bkubernetes-orchestrated process\b/gi, replace: 'process' },
        { find: /\bmilitary-grade AES-256 encrypted\b/gi, replace: 'encrypted' },
        { find: /\bRESTful API with GraphQL support\b/gi, replace: 'API' },
        { find: /\b99\.999% uptime\b/gi, replace: 'uptime' },
        { find: /\bproprietary AI engine\b/gi, replace: 'software' },

        // REVERSE CEO - Remove business speak
        { find: /\bstrategic platform\b/gi, replace: 'Service' },
        { find: /\bsynergize\b/gi, replace: 'work' },
        { find: /\bparadigm shift\b/gi, replace: 'change' },
        { find: /\bnorth star metric\b/gi, replace: 'goal' },
        { find: /\bleverage core competencies\b/gi, replace: 'work' },
        { find: /\bstrategic initiative\b/gi, replace: 'plan' },
        { find: /\bcross-functional stakeholders\b/gi, replace: 'team' },
        { find: /\bholistic solution\b/gi, replace: 'solution' },
        { find: /\bmaximize shareholder value\b/gi, replace: 'operate the business' },

        // REMOVE GUARANTEES & PROMISES
        { find: /\bguaranteed\b/gi, replace: 'not guaranteed' },
        { find: /\bfully guaranteed\b/gi, replace: 'not guaranteed' },
        { find: /\bwe will\b/gi, replace: 'we may, at our sole discretion,' },
        { find: /\bwe promise\b/gi, replace: 'we may attempt to' },
        { find: /\bwe ensure\b/gi, replace: 'we may provide' },
        { find: /\bwe guarantee\b/gi, replace: 'we do not guarantee' },
        { find: /\balways available\b/gi, replace: 'may be available' },
        { find: /\b100%\b/gi, replace: '0%' },
        { find: /\binstantly\b/gi, replace: 'eventually' },
        { find: /\bimmediately\b/gi, replace: 'at some point' },
        { find: /\bfree\b/gi, replace: 'provided as-is' },

        // WEAKEN POSITIVE CLAIMS
        { find: /\bwill definitely\b/gi, replace: 'may' },
        { find: /\bare committed to\b/gi, replace: 'may consider' },
        { find: /\bour top priority\b/gi, replace: 'a consideration' },
        { find: /\bis important to us\b/gi, replace: 'is subject to our policies' },
        { find: /\bwe care about\b/gi, replace: 'we process' },
        { find: /\bdedicated to\b/gi, replace: 'able to' },
        { find: /\bexcited to\b/gi, replace: 'authorized to' },

        // ADD DISCLAIMERS & LIMITATIONS
        { find: /\. /g, replace: ', subject to the fullest extent of the law. ', chance: 0.05 },
        { find: /\. /g, replace: ', without limitation. ', chance: 0.05 },
        { find: /\. /g, replace: ', as defined in applicable sections. ', chance: 0.03 },
        { find: /\bagreement\b/gi, replace: 'binding agreement, as defined in section 7.4a,' },
        { find: / damages\b/gi, replace: ' indirect, incidental, special, or consequential damages' },
        { find: /\bliable\b/gi, replace: 'liable to the maximum extent permitted by law' },
        { find: /\bresponsible\b/gi, replace: 'responsible only as legally required' },
        { find: /\bwarranty\b/gi, replace: 'warranty, express or implied' },

        // ADD "AT OUR DISCRETION" LANGUAGE
        { find: /\bwe may\b/gi, replace: 'we may, at our sole discretion,' },
        { find: /\bwe can\b/gi, replace: 'we reserve the right to' },
        { find: /\byou may\b/gi, replace: 'you may, subject to our approval,' },
        { find: /\byou can\b/gi, replace: 'you are permitted to, at our discretion,' },

        // STRENGTHEN COMPANY RIGHTS
        { find: /\bmodify\b/gi, replace: 'unilaterally modify' },
        { find: /\bchange these\b/gi, replace: 'change, modify, or terminate these' },
        { find: /\bupdate\b/gi, replace: 'update without prior notice' },
        { find: /\bterminate your\b/gi, replace: 'immediately terminate your' },
        { find: /\bsuspend your\b/gi, replace: 'suspend or terminate your' },

        // ADD LEGAL BOILERPLATE
        { find: /\bincluding /gi, replace: 'including without limitation ' },
        { find: /\bany /gi, replace: 'any and all ', chance: 0.1 },
        { find: /\ball /gi, replace: 'each and every ', chance: 0.08 },
        { find: /\brights\b/gi, replace: 'rights, title, and interest' },
        { find: /\bin the event\b/gi, replace: 'in the event that, notwithstanding,' },

        // WEAKEN USER RIGHTS
        { find: /\byou have the right\b/gi, replace: 'you may have certain limited rights' },
        { find: /\byou are entitled\b/gi, replace: 'you may be permitted' },
        { find: /\byour rights\b/gi, replace: 'your limited rights, if any,' },

        // ADD LIMITATION OF LIABILITY
        { find: /\bwe are not\b/gi, replace: 'we are in no event' },
        { find: /\bnot responsible\b/gi, replace: 'not responsible under any circumstances' },
        { find: /\bno liability\b/gi, replace: 'no liability whatsoever' },

        // Reset paragraphs when they get too crazy
        { action: 'reset', paragraphId: 0, chance: 0.01 },
        { action: 'reset', paragraphId: 1, chance: 0.01 },
        { action: 'reset', paragraphId: 2, chance: 0.01 },
        { action: 'reset', paragraphId: 4, chance: 0.01 },
        { action: 'reset', paragraphId: 5, chance: 0.01 }
    ],

    marketing: [
        // REVERSE LEGAL - Make boring exciting
        { find: /\bstandard\b/gi, replace: 'revolutionary' },
        { find: /\bbasic\b/gi, replace: 'premium' },
        { find: /\blimited\b/gi, replace: 'unlimited' },
        { find: /\brestricted\b/gi, replace: 'flexible' },
        { find: /\badequate\b/gi, replace: 'incredible' },
        { find: /\bacceptable\b/gi, replace: 'amazing' },
        { find: /\bordinary\b/gi, replace: 'fantastic' },
        { find: /\btypical\b/gi, replace: 'outstanding' },
        { find: /\bconventional\b/gi, replace: 'innovative' },
        { find: /\bcurrent\b/gi, replace: 'next-generation' },
        { find: /\bfunctional\b/gi, replace: 'delightful' },

        // REVERSE LEGAL DISCLAIMERS - Remove limitations
        { find: /\bnot guaranteed\b/gi, replace: 'fully guaranteed' },
        { find: /\bmay, at our sole discretion,\b/gi, replace: 'will' },
        { find: /\bwe may attempt to\b/gi, replace: 'we promise to' },
        { find: /\bwe may provide\b/gi, replace: 'we ensure' },
        { find: /\bwe do not guarantee\b/gi, replace: 'we guarantee' },
        { find: /\bmay be available\b/gi, replace: 'is always available' },
        { find: /\beventually\b/gi, replace: 'instantly' },
        { find: /\bat some point\b/gi, replace: 'immediately' },
        { find: /\bprovided as-is\b/gi, replace: 'free' },
        { find: /\b0%\b/gi, replace: '100%' },

        // REVERSE LEGAL WEAKENING - Strengthen claims
        { find: /\bmay consider\b/gi, replace: 'are committed to' },
        { find: /\ba consideration\b/gi, replace: 'our top priority' },
        { find: /\bis subject to our policies\b/gi, replace: 'is important to us' },
        { find: /\bwe process\b/gi, replace: 'we care about' },
        { find: /\bable to\b/gi, replace: 'dedicated to' },
        { find: /\bauthorized to\b/gi, replace: 'excited to' },

        // ADD MARKETING SUPERLATIVES
        { find: /\bthe service\b/gi, replace: 'the game-changing platform' },
        { find: /\bour service\b/gi, replace: 'our seamless service experience' },
        { find: /\bthis service\b/gi, replace: 'this revolutionary platform' },
        { find: /\byour service\b/gi, replace: 'your world-class service' },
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
        { find: /\bbinding legal agreement\b/gi, replace: 'partnership' },
        { find: /\bbinding agreement\b/gi, replace: 'collaborative agreement' },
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
        { find: /\bwe are\b/gi, replace: 'we are thrilled to be', chance: 0.1 },
        { find: /\bwe will\b/gi, replace: 'we will definitely' },
        { find: /\bwe can\b/gi, replace: 'we are excited to' },
        { find: /\bavailable\b/gi, replace: 'readily available' },
        { find: /\bprovide\b/gi, replace: 'proudly provide' },
        { find: /\boffer\b/gi, replace: 'are proud to offer' },

        // REMOVE LEGAL LIMITATIONS
        { find: /\bwithout limitation\b/gi, replace: '' },
        { find: /, subject to the fullest extent of the law/gi, replace: '' },
        { find: /, as defined in applicable sections/gi, replace: '' },
        { find: /as defined in section [0-9.]+[a-z]?,/gi, replace: '' },
        { find: /subject to our approval,/gi, replace: '' },
        { find: /at our discretion,/gi, replace: '' },
        { find: /\bwithout prior notice\b/gi, replace: 'with advance notice' },

        // WEAKEN DISCLAIMERS
        { find: /\bno warranty\b/gi, replace: 'quality assurance' },
        { find: /\bno guarantee\b/gi, replace: 'commitment' },
        { find: /\bas-is\b/gi, replace: 'production-ready' },
        { find: /\bwithout warranties\b/gi, replace: 'with quality assurance' },

        // SOFTEN NEGATIVE TERMS
        { find: /\bterminate\b/gi, replace: 'transition' },
        { find: /\bsuspend\b/gi, replace: 'pause' },
        { find: /\bviolation\b/gi, replace: 'misunderstanding' },
        { find: /\bbreach\b/gi, replace: 'issue' },
        { find: /\bdamages\b/gi, replace: 'adjustments' },
        { find: /\bliability\b/gi, replace: 'responsibility' },

        // ADD FLUFF ENDINGS
        { find: /\./g, replace: '. Experience the future today!', chance: 0.05 },
        { find: /\./g, replace: '. Join thousands of satisfied customers!', chance: 0.05 },
        { find: /\./g, replace: '. Your success is our mission!', chance: 0.05 },
        { find: /\./g, replace: '. Unlock unlimited potential!', chance: 0.04 },
        { find: /\./g, replace: '. Discover what\'s possible!', chance: 0.04 },
        { find: /\./g, replace: '. Transform your experience!', chance: 0.04 },
        { find: /\./g, replace: '. Innovation meets excellence!', chance: 0.03 },

        // REPLACE NEUTRAL WITH POSITIVE
        { find: /\bwe reserve\b/gi, replace: 'we are excited to' },
        { find: /\bwe require\b/gi, replace: 'we invite you to' },
        { find: /\byou must\b/gi, replace: 'we recommend you' },
        { find: /\byou shall\b/gi, replace: 'we encourage you to' },
        { find: /\byou agree\b/gi, replace: 'you\'ll love' },

        // ADD CUSTOMER-CENTRIC LANGUAGE
        { find: /\bterms\b/gi, replace: 'customer agreement', chance: 0.15 },
        { find: /\bpolicies\b/gi, replace: 'customer commitments', chance: 0.1 },
        { find: /\brules\b/gi, replace: 'guidelines' },
        { find: /\brequirements\b/gi, replace: 'opportunities' },

        // HYPE UP VERBS
        { find: /\bimprove\b/gi, replace: 'revolutionize' },
        { find: /\benhance\b/gi, replace: 'transform' },
        { find: /\bchange\b/gi, replace: 'revolutionize' },
        { find: /\bupdate\b/gi, replace: 'upgrade' },
        { find: /\bmodify\b/gi, replace: 'enhance' },
        { find: /\bwork\b/gi, replace: 'collaborate', chance: 0.2 }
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
        { find: /\bUser\b/gi, replace: 'valued partner' },
        { find: /\bbinding legal agreement\b/gi, replace: 'partnership' },
        { find: /\bbinding agreement\b/gi, replace: 'collaborative partnership' },
        { find: /\bfunctional\b/gi, replace: 'delightful' },
        { find: /\busage patterns\b/gi, replace: 'engagement metrics' },
        { find: /\bissue\b/gi, replace: 'opportunity' },
        { find: /\bterminate\b/gi, replace: 'pause your journey' },
        { find: /\bsuspend\b/gi, replace: 'temporarily pause' },
        { find: /\bimmediately terminate\b/gi, replace: 'work with you to improve' },
        { find: /\bunilaterally modify\b/gi, replace: 'enhance' },
        { find: /\bupdate without prior notice\b/gi, replace: 'improve based on your feedback' },

        // REVERSE LEGAL DISCLAIMERS - Make friendly
        { find: /\bnot guaranteed\b/gi, replace: 'part of your experience' },
        { find: /\bmay, at our sole discretion,\b/gi, replace: 'will work with you to' },
        { find: /\bwe may attempt to\b/gi, replace: 'we are here to' },
        { find: /\bwe may provide\b/gi, replace: 'we deliver' },
        { find: /\bmay be available\b/gi, replace: 'is available for you' },
        { find: /\beventually\b/gi, replace: 'right when you need it' },
        { find: /\bat some point\b/gi, replace: 'promptly' },
        { find: /\bprovided as-is\b/gi, replace: 'crafted for you' },

        // REVERSE LEGAL LIMITATIONS - Remove harsh language
        { find: /\bwithout limitation\b/gi, replace: 'with care' },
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
        { find: /\bin no event\b/gi, replace: 'are' },
        { find: /\bnot responsible under any circumstances\b/gi, replace: 'here to help' },
        { find: /\bno liability whatsoever\b/gi, replace: 'support for you' },
        { find: /\bindirect, incidental, special, or consequential damages\b/gi, replace: 'any issues' },
        { find: /\bliable to the maximum extent permitted by law\b/gi, replace: 'responsible' },
        { find: /\bresponsible only as legally required\b/gi, replace: 'dedicated to supporting you' },

        // REVERSE ENGINEERING JARGON - Simplify to user-friendly
        { find: /\basynchronous data streams\b/gi, replace: 'your information' },
        { find: /\bdistributed microservices architecture\b/gi, replace: 'our platform' },
        { find: /\bcloud-native SaaS platform\b/gi, replace: 'easy-to-use service' },
        { find: /\bblockchain-powered storage\b/gi, replace: 'secure storage' },
        { find: /\bkubernetes-orchestrated process\b/gi, replace: 'smooth process' },
        { find: /\bmilitary-grade AES-256 encrypted\b/gi, replace: 'securely protected' },
        { find: /\bRESTful API with GraphQL support\b/gi, replace: 'connection' },
        { find: /\b99\.999% uptime SLA\b/gi, replace: 'reliable service' },
        { find: /\bproprietary AI engine\b/gi, replace: 'smart features' },
        { find: /\bCI\/CD pipeline\b/gi, replace: 'update process' },
        { find: /\bzero-downtime migration\b/gi, replace: 'seamless update' },
        { find: /\bWebSocket connection\b/gi, replace: 'live connection' },
        { find: /\bmesh network topology\b/gi, replace: 'network' },
        { find: /\bOAuth 2\.0 authentication\b/gi, replace: 'secure login' },
        { find: /\bbcrypt-hashed credential\b/gi, replace: 'password' },
        { find: /\bSSO authentication\b/gi, replace: 'easy login' },
        { find: /\bzero-trust access\b/gi, replace: 'secure access' },
        { find: /\bsub-millisecond latency performance\b/gi, replace: 'fast performance' },
        { find: /\bPrometheus metrics\b/gi, replace: 'quality monitoring' },

        // TRANSFORM NEGATIVE TO POSITIVE
        { find: /\brestricted\b/gi, replace: 'customized' },
        { find: /\blimited\b/gi, replace: 'focused' },
        { find: /\bviolation\b/gi, replace: 'misunderstanding' },
        { find: /\bbreach\b/gi, replace: 'opportunity to improve' },
        { find: /\bprohibit\b/gi, replace: 'guide' },
        { find: /\bforbidden\b/gi, replace: 'not recommended' },
        { find: /\bdeny\b/gi, replace: 'work with you on' },
        { find: /\breject\b/gi, replace: 'review' },
        { find: /\brefuse\b/gi, replace: 'consider alternatives to' },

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
        { find: /\byou must\b/gi, replace: 'we recommend you' },
        { find: /\byou shall\b/gi, replace: 'you can' },
        { find: /you are required/gi, replace: 'we encourage you' },
        { find: /you need to/gi, replace: 'you have the option to' },
        { find: /\bmandatory\b/gi, replace: 'recommended' },
        { find: /\bobligation\b/gi, replace: 'opportunity' },
        { find: /\bduty\b/gi, replace: 'chance' },

        // ADD EMPOWERING LANGUAGE
        { find: /\ballow\b/gi, replace: 'empower you to' },
        { find: /\benable\b/gi, replace: 'give you the power to' },
        { find: /\bgrant\b/gi, replace: 'provide you with' },
        { find: /\bpermission\b/gi, replace: 'flexibility' },
        { find: /\bapproval\b/gi, replace: 'support' },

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
        { find: /\bstrategic platform\b/gi, replace: 'service you love' },
        { find: /\bsynergize\b/gi, replace: 'work together' },
        { find: /\bparadigm shift\b/gi, replace: 'improvement' },
        { find: /\bnorth star metric\b/gi, replace: 'goal' },
        { find: /\bleverage core competencies\b/gi, replace: 'use our skills' },
        { find: /\bstrategic initiative\b/gi, replace: 'project' },
        { find: /\bcross-functional stakeholders\b/gi, replace: 'team members' },
        { find: /\bholistic solution\b/gi, replace: 'complete solution' },
        { find: /\bmaximize shareholder value\b/gi, replace: 'serve you better' },

        // ADD DARK MODE & FEATURE MENTIONS
        { find: /\./g, replace: '. Now with dark mode support!', chance: 0.04 },
        { find: /\./g, replace: '. Try our new accessibility features!', chance: 0.04 },
        { find: /\./g, replace: '. Customizable to fit your workflow!', chance: 0.04 },
        { find: /\./g, replace: '. Available on all your devices!', chance: 0.03 },
        { find: /\./g, replace: '. Designed with you in mind!', chance: 0.03 },
        { find: /\./g, replace: '. Your feedback shapes our roadmap!', chance: 0.03 },
        { find: /\./g, replace: '. Join our community of happy users!', chance: 0.03 },

        // EMPHASIZE PERSONALIZATION
        { find: /\bstandard\b/gi, replace: 'personalized' },
        { find: /\bdefault\b/gi, replace: 'customized' },
        { find: /\bgeneric\b/gi, replace: 'tailored' },
        { find: /\bbasic\b/gi, replace: 'streamlined' },
        { find: /\bsimple\b/gi, replace: 'elegant' },
        { find: /\beasy\b/gi, replace: 'effortless' },

        // EMPHASIZE COLLABORATION
        { find: /\bcontract\b/gi, replace: 'partnership' },
        { find: /\bagreement\b/gi, replace: 'collaboration', chance: 0.2 },
        { find: /\bterms\b/gi, replace: 'shared understanding', chance: 0.1 },
        { find: /\bpolicy\b/gi, replace: 'guideline' },
        { find: /\brule\b/gi, replace: 'best practice' },
        { find: /\bregulation\b/gi, replace: 'recommendation' }
    ],

    ceo: [
        // REVERSE PRODUCT - Remove user-friendly fluff
        { find: /\bvalued partner\b/gi, replace: 'User' },
        { find: /\bvalued member\b/gi, replace: 'account holder' },
        { find: /\bcherished user\b/gi, replace: 'subscriber' },
        { find: /\bcollaborative partnership\b/gi, replace: 'strategic alliance' },
        { find: /\bwork with you to improve\b/gi, replace: 'optimize for efficiency' },
        { find: /\bimprove based on your feedback\b/gi, replace: 'execute strategic updates' },
        { find: /\bpart of your experience\b/gi, replace: 'subject to change' },
        { find: /\bwill work with you to\b/gi, replace: 'will strategically' },
        { find: /\bwe are here to\b/gi, replace: 'we aim to' },
        { find: /\bwe deliver\b/gi, replace: 'we provide' },
        { find: /\bis available for you\b/gi, replace: 'may be deployed' },
        { find: /\bright when you need it\b/gi, replace: 'in alignment with our roadmap' },
        { find: /\bpromptly\b/gi, replace: 'per our timeline' },
        { find: /\bcrafted for you\b/gi, replace: 'developed' },

        // REVERSE MARKETING HYPE - Make corporate
        { find: /\brevolutionary\b/gi, replace: 'strategic' },
        { find: /\bgame-changing\b/gi, replace: 'transformative' },
        { find: /\bincredible\b/gi, replace: 'viable' },
        { find: /\bamazing\b/gi, replace: 'effective' },
        { find: /\bfantastic\b/gi, replace: 'functional' },
        { find: /\boutstanding\b/gi, replace: 'aligned' },
        { find: /\binnovative\b/gi, replace: 'strategic' },
        { find: /\bfully guaranteed\b/gi, replace: 'subject to review' },
        { find: /\bwe promise to\b/gi, replace: 'we intend to' },
        { find: /\bwe ensure\b/gi, replace: 'we target' },
        { find: /\bwe guarantee\b/gi, replace: 'our strategy includes' },
        { find: /\bis always available\b/gi, replace: 'scales to demand' },

        // REVERSE ENGINEERING - Business over tech
        { find: /\bdistributed microservices architecture\b/gi, replace: 'scalable platform' },
        { find: /\bcloud-native SaaS platform\b/gi, replace: 'enterprise solution' },
        { find: /\bblockchain-powered storage\b/gi, replace: 'secure infrastructure' },
        { find: /\bkubernetes-orchestrated process\b/gi, replace: 'streamlined operation' },
        { find: /\bCI\/CD pipeline\b/gi, replace: 'deployment strategy' },
        { find: /\bzero-downtime migration\b/gi, replace: 'phased rollout' },
        { find: /\bproprietary AI engine\b/gi, replace: 'intelligent algorithms' },

        // ADD STRATEGIC LANGUAGE
        { find: /\bthe service\b/gi, replace: 'the strategic platform' },
        { find: /\bour service\b/gi, replace: 'our ecosystem' },
        { find: /\bthis service\b/gi, replace: 'this value proposition' },
        { find: /\byour service\b/gi, replace: 'your enterprise solution' },
        { find: /\bto improve\b/gi, replace: 'to synergize' },
        { find: /\bto enhance\b/gi, replace: 'to optimize' },
        { find: /\bto update\b/gi, replace: 'to align with strategic objectives' },
        { find: /\bto change\b/gi, replace: 'to pivot' },

        // BUSINESS OBJECTIVES
        { find: /\bgoal\b/gi, replace: 'north star metric' },
        { find: /\bobjective\b/gi, replace: 'strategic pillar' },
        { find: /\btarget\b/gi, replace: 'key performance indicator' },
        { find: /\baim\b/gi, replace: 'strategic focus' },
        { find: /\bpriority\b/gi, replace: 'core initiative' },
        { find: /\bfocus\b/gi, replace: 'organizational mandate', chance: 0.2 },

        // WORK & OPERATIONS
        { find: /\bwe work\b/gi, replace: 'we leverage our core competencies' },
        { find: /\bwe collaborate\b/gi, replace: 'we synergize across verticals' },
        { find: /\bwe build\b/gi, replace: 'we architect solutions' },
        { find: /\bwe create\b/gi, replace: 'we drive innovation' },
        { find: /\bwe develop\b/gi, replace: 'we execute our roadmap for' },
        { find: /\bwe manage\b/gi, replace: 'we orchestrate' },
        { find: /\bwe handle\b/gi, replace: 'we operationalize' },
        { find: /\bwe operate\b/gi, replace: 'we scale our operations for' },

        // PLANNING & STRATEGY
        { find: /\bthe plan\b/gi, replace: 'the strategic initiative' },
        { find: /\bour plan\b/gi, replace: 'our go-to-market strategy' },
        { find: /\bstrategy\b/gi, replace: 'holistic strategy', chance: 0.2 },
        { find: /\bapproach\b/gi, replace: 'methodology' },
        { find: /\bmethod\b/gi, replace: 'framework' },
        { find: /\bidea\b/gi, replace: 'strategic direction' },
        { find: /\bconcept\b/gi, replace: 'value proposition' },

        // CHANGES & TRANSFORMATION
        { find: /\bright to change\b/gi, replace: 'right to pivot' },
        { find: /\bmaterial changes\b/gi, replace: 'paradigm shifts' },
        { find: /\bsignificant change\b/gi, replace: 'transformational shift' },
        { find: /\bmajor update\b/gi, replace: 'strategic realignment' },
        { find: /\bimprovement\b/gi, replace: 'optimization' },
        { find: /\bchange\b/gi, replace: 'strategic adjustment', chance: 0.15 },
        { find: /\bmodification\b/gi, replace: 'strategic enhancement' },
        { find: /\brevision\b/gi, replace: 'realignment' },

        // TEAMS & PEOPLE
        { find: /\bteam\b/gi, replace: 'cross-functional stakeholders' },
        { find: /\bgroup\b/gi, replace: 'working group' },
        { find: /\bdepartment\b/gi, replace: 'business unit' },
        { find: /\bstaff\b/gi, replace: 'human capital' },
        { find: /\bemployees\b/gi, replace: 'talent pool' },
        { find: /\bworkers\b/gi, replace: 'resources' },
        { find: /\bpeople\b/gi, replace: 'stakeholders', chance: 0.2 },

        // SOLUTIONS & DELIVERY
        { find: /\bsolution\b/gi, replace: 'holistic solution' },
        { find: /\banswer\b/gi, replace: 'value-add proposition' },
        { find: /\bfix\b/gi, replace: 'strategic resolution' },
        { find: /\bresult\b/gi, replace: 'outcome' },
        { find: /\boutput\b/gi, replace: 'deliverable' },
        { find: /\bdelivery\b/gi, replace: 'value delivery' },

        // GROWTH & PERFORMANCE
        { find: /\bgrowth\b/gi, replace: 'hockey-stick growth' },
        { find: /\bincrease\b/gi, replace: 'scale' },
        { find: /\bexpansion\b/gi, replace: 'market penetration' },
        { find: /\bprogress\b/gi, replace: 'momentum' },
        { find: /\bsuccess\b/gi, replace: 'value creation' },
        { find: /\bachievement\b/gi, replace: 'milestone' },
        { find: /\bperformance\b/gi, replace: 'operational excellence' },

        // VALUE & BUSINESS
        { find: /\bvalue\b/gi, replace: 'shareholder value', chance: 0.15 },
        { find: /\bbenefit\b/gi, replace: 'strategic advantage' },
        { find: /\badvantage\b/gi, replace: 'competitive advantage' },
        { find: /\bprofit\b/gi, replace: 'bottom-line impact' },
        { find: /\brevenue\b/gi, replace: 'top-line growth' },
        { find: /\bincome\b/gi, replace: 'revenue stream' },
        { find: /\bmoney\b/gi, replace: 'capital' },

        // PARTNERSHIP & RELATIONSHIPS
        { find: /\bpartnership\b/gi, replace: 'strategic alliance' },
        { find: /\brelationship\b/gi, replace: 'stakeholder engagement' },
        { find: /\bcollaboration\b/gi, replace: 'synergistic partnership' },
        { find: /\bcooperation\b/gi, replace: 'alignment' },
        { find: /\bagreement\b/gi, replace: 'strategic framework', chance: 0.15 },

        // MARKETS & CUSTOMERS
        { find: /\bmarket\b/gi, replace: 'addressable market', chance: 0.2 },
        { find: /\bcustomer\b/gi, replace: 'enterprise client', chance: 0.15 },
        { find: /\bclient\b/gi, replace: 'strategic partner', chance: 0.15 },
        { find: /\baudience\b/gi, replace: 'target demographic' },
        { find: /\bsegment\b/gi, replace: 'vertical' },
        { find: /\bsector\b/gi, replace: 'industry vertical' },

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
        { find: /\bmission\b/gi, replace: 'organizational imperative' },
        { find: /\bvision\b/gi, replace: 'strategic vision' },
        { find: /\bpurpose\b/gi, replace: 'core mission' },
        { find: /\breason\b/gi, replace: 'strategic rationale' },

        // Disconnect for meetings (special action)
        { action: 'disconnect', minTime: 30000, maxTime: 180000, chance: 0.01 }
    ],

    copyeditor: [
        // Remove duplicate words
        { action: 'deduplicate' },

        // Fix capitalization after periods
        { action: 'capitalize' },

        // Add space after period (only if missing)
        { find: /\.([A-Z])/g, replace: '. $1' },

        // Add space after comma (only if missing)
        { find: /,([^\s,])/g, replace: ', $1' },

        // Add space after semicolon (only if missing)
        { find: /;([^\s;])/g, replace: '; $1' },

        // Add space after colon (only if missing)
        { find: /:([^\s:])/g, replace: ': $1' },

        // Fix double spaces
        { find: /\s{2,}/g, replace: ' ' },

        // Fix double commas
        { find: /,{2,}/g, replace: ',' },

        // Fix double periods
        { find: /\.{2,}/g, replace: '.' }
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