const ACCEPT_PROMPTS = [
    "Click now while you have the chance!",
    "Quick! Accept before they change it again!",
    "Nobody's editing right now. Go go go!",
    "Act fast before Legal comes back",
    "Window of opportunity: NOW",
    "All clear! Accept at your own risk.",
    "It's safe... for now",
    "Moment of peace. Click to accept!",
    "Strike while the iron is cold!",
    "They're all offline. This is your moment!",
    "Coast is clear!",
    "Accept before the chaos resumes",
    "Rare moment of stability detected",
    "No active edits. You may proceed.",
    "Everyone stepped away. Your chance!",
];

const MISSED_OPPORTUNITY = [
    "Too late!",
    "Nope, someone's back",
    "And... they're back",
    "You snooze, you lose",
    "Missed your chance",
    "Opportunity: GONE",
    "So close...",
    "Better luck next time",
    "Window closed",
    "Moment's over",
    "They couldn't stay away",
    "Annnnnd we're editing again"
];

const STATUS_MESSAGES = {
    // User-specific snarky comments
    legal: [
        "Oh great, Legal is adding more disclaimers...",
        "Legal is removing all the fun words again",
        "Lawyers are lawyering, please stand by",
        "Legal says we can't say that. Updating...",
        "Adding more legalese nobody will read",
        "Legal is turning 'will' into 'may, at our sole discretion'",
        "Liability being limited to the fullest extent..."
    ],
    marketing: [
        "Marketing is making everything 'revolutionary'",
        "Oh great, now Marketing is adding fluff, please hang on",
        "Someone let Marketing near the document again",
        "Marketing is synergizing the ecosystem",
        "Adding more buzzwords you definitely wanted",
        "Making the terms more 'game-changing'",
        "Marketing promises this will be 'seamless'"
    ],
    engineering: [
        "Engineering is adding blockchain to everything",
        "Did someone say microservices?",
        "Engineering insists we mention the AI",
        "Technical jargon incoming...",
        "Engineers are engineering things",
        "Adding references to our 'proprietary technology'",
        "Engineering wants you to know about the architecture"
    ],
    product: [
        "Product is making this more 'user-friendly'",
        "Product found another feature to mention",
        "Apparently you're a 'valued customer' now",
        "Product wants to tell you about dark mode",
        "Making the terms more delightful",
        "Product is optimizing your journey",
        "Enhancing the user experience of legal documents"
    ],
    ceo: [
        "C-Suite is pivoting the paradigm",
        "Someone call the CEO back from their meeting",
        "Executive decisions being made",
        "The C-Suite has thoughts about synergy",
        "Leadership is maximizing shareholder value",
        "Strategic initiatives in progress",
        "CEO is disrupting the terms of service"
    ],
    copyeditor: [
        "Copy Editor found more duplicate words",
        "Someone said something twice twice",
        "Copy Editor is cleaning up the mess",
        "Fixing redundant redundancies",
        "Copy Editor to the rescue",
        "Removing repetitive repetition"
    ],
    compliance: [
        "Compliance is rewriting the entire section",
        "This doesn't meet regulatory standards...",
        "Compliance Officer is fixing everything",
        "Regulatory review in progress",
        "Compliance found violations. Correcting.",
        "This paragraph fails audit. Rewriting.",
        "Compliance is not happy about this",
        "Standards enforcement in progress"
    ],

    // General snarky comments
    general: [
        "Terms invalidated, please review and accept new terms",
        "This is fine. Everything is fine.",
        "We promise we're almost done",
        "Just a few more changes... probably",
        "Document stability: 0%",
        "Why won't they stop editing?",
        "One more change. Just one more. We swear.",
        "Have you tried just not reading the terms?",
        "Still more interesting than actual terms of service",
        "At least you're not paying for this chaos",
        "Collaboration: It's what happens when everyone edits at once",
        "We're workshopping it",
        "Changes pending. Many, many changes.",
        "The document will be with you shortly. Maybe.",
        "Please hold while we figure this out",
        "This seemed like a good idea at the time",
        "Trust the process",
        "It's a living document (emphasis on 'living')"
    ]
};