export const siteConfig = {
  name: "Suyash Agrawal",
  brand: "Founder OS",
  title: "Founder OS — Suyash Agrawal",
  description:
    "Founding engineer, backend architect, and AI systems builder. I take complex problems from zero to production with startup speed and systems-grade depth.",
  headline: "I architect systems, ship products, and build AI that works.",
  subheadline:
    "Founding engineer with 7+ years turning ambitious ideas into production systems — across backend infrastructure, AI products, and full-stack execution.",
  email: "suyash2702@gmail.com",
  github: "https://github.com/suyash2702",
  linkedin: "https://www.linkedin.com/in/suyash-agrawal-25204a131/",
  twitter: "https://x.com/suyash_2702",
};

export const stats = [
  {
    value: "7+",
    label: "Years Building Production Systems",
    detail: "Paytm, Samsung, Airblack, Dippy AI, and beyond",
  },
  {
    value: "IIT BHU",
    label: "B.Tech — Electronics Engineering",
    detail: "Indian Institute of Technology, Varanasi · 8.11 CGPA",
  },
  {
    value: "Full-Stack",
    label: "Backend · AI · Product",
    detail: "Java, Node.js, Python, AI/ML, system design",
  },
  {
    value: "0 → 1",
    label: "Zero to Production Builder",
    detail: "Founding engineer across 3+ ventures",
  },
];

export const missionControl = {
  identity:
    "I'm a founding engineer who builds the systems behind ambitious products. Backend architecture, AI pipelines, product logic — I work across the full depth of what makes software actually run.",
  whatIBuild:
    "Production backends that handle real load. AI systems that go beyond demos. Internal tools that make teams faster. Infrastructure that founders can bet on.",
  problems:
    "I'm drawn to problems where the business logic is tangled, the architecture decisions actually matter, and shipping fast means the difference between winning and irrelevance.",
  focus:
    "Right now, I'm deep in AI-powered product systems — memory architectures, intelligent automation, and building tools that compound value over time.",
  narrative:
    "IIT BHU grad. Started at Samsung building ML models with pyTorch and CUDA. Shipped a QR onboarding system at Paytm that acquired 1.5 lakh customers in two months. Then went deep into the founding trenches — the 2 AM deploys, the pivots, the 'we need this by Monday' sprints. Built CRMs from scratch, designed AI memory systems, launched products during COVID. I don't just write code. I build the machine.",
};

export const timeline = [
  {
    id: "samsung",
    period: "May 2018 – Jul 2018",
    company: "Samsung",
    role: "Software Development Intern",
    summary:
      "Implemented a gesture recognition model using pyTorch and CUDA for smart appliance control systems. Built multi-stage graph construction pipelines and integrated Kalman filters for smooth real-time pose estimation.",
    stack: ["Python", "PyTorch", "CUDA", "Computer Vision", "Kalman Filters"],
    impact:
      "Delivered a working gesture recognition pipeline for Samsung's smart appliance R&D — real-time inference on edge hardware.",
    highlight:
      "First taste of production ML at scale. Building models that had to work in real-time on constrained hardware, not just in a Jupyter notebook.",
  },
  {
    id: "paytm",
    period: "Jul 2019 – Jun 2020",
    company: "Paytm",
    role: "Software Engineer",
    summary:
      "Designed and developed a QR code-based customer onboarding system for Paytm Fastag — India's electronic toll collection product. Built the end-to-end backend using REST APIs, Java, Spring, Hibernate, and MySQL.",
    stack: ["Java", "Spring", "Hibernate", "REST APIs", "MySQL"],
    impact:
      "Acquired 1.5L+ new Fastag customers in just 2 months through the onboarding system — directly measurable business impact at massive scale.",
    highlight:
      "Building for scale at a company processing millions of transactions. Every API had to be bulletproof — real money, real users, real consequences.",
  },
  {
    id: "smartgym",
    period: "2020 – 2021",
    company: "SmartGym",
    role: "Co-Founder & Backend Engineer",
    summary:
      "Built a gym-at-home platform from scratch during COVID. Handled the entire backend, organized free trials, identified target demographics, scouted trainers, and managed a remote app development team.",
    stack: ["Java", "Spring Boot", "REST APIs", "PostgreSQL", "AWS"],
    impact:
      "Took the product from concept to live users with a distributed team during a global lockdown.",
    highlight:
      "Wore every hat — engineering, product, operations, hiring — while building a real product under extreme constraints.",
  },
  {
    id: "airblack",
    period: "2021 – 2023",
    company: "Airblack",
    role: "Founding Engineer",
    summary:
      "Joined as a founding engineer and built core backend systems from the ground up. Designed and deployed the Salesforce CRM integration, worked deeply with Java and Apex to build scalable sales and operations infrastructure.",
    stack: [
      "Node.js",
      "Express",
      "Java",
      "Apex",
      "Salesforce",
      "PostgreSQL",
      "AWS",
    ],
    impact:
      "Built the foundational backend and CRM layer that supported the company's growth trajectory.",
    highlight:
      "Bridged engineering and business operations — building systems that sales, ops, and product teams all depended on daily.",
  },
  {
    id: "dippy",
    period: "2023 – 2024",
    company: "Dippy AI",
    role: "Senior Software Development Engineer",
    summary:
      "Built core systems for a personalized AI companion app — persistent memory, character creation, roleplay engines, long-term interaction tracking, and chat summarization for context-aware conversations.",
    stack: [
      "Python",
      "Node.js",
      "OpenAI API",
      "Vector DBs",
      "Redis",
      "PostgreSQL",
    ],
    impact:
      "Shipped AI memory and retrieval systems that made conversations feel genuinely persistent and personal.",
    highlight:
      "Solved hard problems at the intersection of AI, UX, and backend — making LLMs feel less like chatbots and more like companions.",
  },
  {
    id: "current",
    period: "2024 – Present",
    company: "Independent / Consulting",
    role: "Founding Engineer & Systems Consultant",
    summary:
      "Designing and building AI-powered products — from HumanicAI (an intelligent email marketing platform) to compliance engines, automation systems, and technical consulting for early-stage startups.",
    stack: [
      "Node.js",
      "Python",
      "Next.js",
      "OpenAI API",
      "PostgreSQL",
      "Redis",
      "AWS",
    ],
    impact:
      "Shipping production-grade AI products and helping founders make critical architecture decisions.",
    highlight:
      "Operating at the intersection of AI product design, backend architecture, and startup strategy.",
  },
];

export const builds = [
  {
    id: "paytm-fastag",
    title: "Paytm Fastag Onboarding",
    subtitle: "QR-Based Customer Acquisition at Scale",
    problem:
      "Paytm Fastag needed to onboard millions of Indian drivers onto electronic toll collection — fast. The existing onboarding flow was friction-heavy and couldn't keep up with government-mandated adoption deadlines.",
    role: "Designed and built the QR code-based customer onboarding system end-to-end. Owned the backend architecture, API design, database schema, and integration with Paytm's core payment infrastructure.",
    architecture:
      "Java/Spring backend with Hibernate ORM and MySQL. RESTful APIs handling QR code generation, user verification, Fastag activation, and wallet linking. Built for high concurrency with connection pooling and optimistic locking for transactional safety.",
    outcome:
      "1.5L+ new customers acquired in 2 months. The system became a key acquisition channel, directly contributing to Paytm Fastag's rapid market penetration.",
    tech: ["Java", "Spring", "Hibernate", "MySQL", "REST APIs", "QR Systems"],
    difficulty:
      "Building a fintech onboarding system where every edge case has real financial consequences. Handling concurrent activations, idempotent transactions, and integrating with legacy payment infrastructure — all while shipping under aggressive timelines.",
  },
  {
    id: "smartgym",
    title: "SmartGym",
    subtitle: "Gym-at-Home Platform",
    problem:
      "COVID shut down gyms overnight. Millions of people lost access to structured fitness. We needed to build a full fitness platform — trainer marketplace, scheduling, live sessions — from zero, with a remote team, in weeks.",
    role: "Co-founded the startup. Designed and built the entire backend. Managed the remote development team. Ran operations, hiring, and product decisions simultaneously.",
    architecture:
      "Spring Boot backend with RESTful APIs, PostgreSQL for data persistence, AWS for hosting. Designed the service layer to handle trainer scheduling, user management, session booking, and payment flows.",
    outcome:
      "Launched to live users during peak COVID lockdown. Validated the market, onboarded trainers, and ran real paid sessions.",
    tech: ["Java", "Spring Boot", "PostgreSQL", "REST APIs", "AWS"],
    difficulty:
      "Building a multi-sided platform under extreme time pressure with a fully remote team, no prior startup infrastructure, and a market that was evolving weekly.",
  },
  {
    id: "airblack-infra",
    title: "Airblack Core Infrastructure",
    subtitle: "Founding Engineer — Backend & CRM",
    problem:
      "Airblack needed production-grade backend infrastructure and a CRM system that could support aggressive growth. Everything had to be built from scratch with founding-stage speed.",
    role: "Founding engineer. Built the core backend services and designed the Salesforce CRM integration end-to-end. Worked across Java, Apex, Node.js, and cloud infrastructure.",
    architecture:
      "Node.js + Express backend microservices feeding into a Salesforce CRM layer built with Java/Apex. Designed data flows between product, sales, and operations teams with automated sync pipelines.",
    outcome:
      "Delivered the foundational systems that the entire company ran on — from lead management to operations tracking to product analytics.",
    tech: ["Node.js", "Express", "Java", "Apex", "Salesforce", "PostgreSQL", "AWS"],
    difficulty:
      "Bridging the gap between modern backend engineering and enterprise CRM architecture while maintaining startup velocity. The system had to be robust enough for production and flexible enough to evolve weekly.",
  },
  {
    id: "ai-companion",
    title: "AI Companion & Memory Systems",
    subtitle: "Persistent AI at Dippy AI",
    problem:
      "Most AI chatbots forget everything between sessions. Dippy needed AI companions that remember past conversations, maintain character consistency, and build genuine long-term relationships with users.",
    role: "Senior SDE. Designed and built the memory retrieval pipeline, chat summarization system, character persistence layer, and long-term context management across millions of conversations.",
    architecture:
      "Hybrid memory architecture combining vector databases for semantic retrieval, structured summaries for long-term context, and a character state machine for personality consistency. Redis for real-time session management, PostgreSQL for durable state.",
    outcome:
      "Shipped a memory system that made AI companions feel genuinely persistent — users reported feeling like their AI 'remembered' them across weeks of interaction.",
    tech: [
      "Python",
      "OpenAI API",
      "Vector Databases",
      "Redis",
      "PostgreSQL",
      "Node.js",
    ],
    difficulty:
      "Balancing retrieval accuracy with latency at scale. Getting LLMs to use retrieved context naturally without breaking character. Building memory that felt organic, not mechanical.",
  },
  {
    id: "compliance-engine",
    title: "Compliance Intelligence Engine",
    subtitle: "AI-Powered Regulatory Checker",
    problem:
      "Organizations need to verify compliance against complex, evolving regulations. Manual review is slow, expensive, and error-prone. The challenge was to automate regulatory compliance checking using AI.",
    role: "Designed and built the entire system end-to-end — web scraping pipeline, document processing, OpenAI-powered analysis, and results interface.",
    architecture:
      "Web scraping layer to ingest regulatory documents, text extraction and chunking pipeline, OpenAI API integration for semantic compliance analysis, structured output with confidence scoring and citation tracking.",
    outcome:
      "Built a working compliance checker that could analyze documents against regulatory frameworks and surface potential issues with cited reasoning.",
    tech: ["Python", "OpenAI API", "Web Scraping", "BeautifulSoup", "FastAPI"],
    difficulty:
      "Regulations are ambiguous, context-dependent, and constantly changing. Getting AI to make defensible compliance judgments (not just summaries) required careful prompt engineering and output validation.",
  },
  {
    id: "humanicai",
    title: "HumanicAI",
    subtitle: "AI-Powered Email Marketing Platform",
    problem:
      "Email marketing is broken — generic templates, manual workflows, poor deliverability, and zero intelligence. HumanicAI reimagines the entire stack with AI at every layer.",
    role: "Architect and builder. Designing the full system — scraping engine, AI template generation, journey automation, analytics, and deliverability infrastructure.",
    architecture:
      "Scraping pipeline for prospect intelligence, AI-powered MJML email template generation, journey-based automation engine with conditional logic, deliverability monitoring with warmup and reputation management, real-time analytics dashboard.",
    outcome:
      "Actively building — the architecture is designed to handle intelligent, personalized email at scale with built-in deliverability thinking from day one.",
    tech: [
      "Node.js",
      "Python",
      "OpenAI API",
      "PostgreSQL",
      "Redis",
      "MJML",
      "AWS SES",
    ],
    difficulty:
      "Email deliverability is an unsolved problem disguised as a solved one. Building an AI layer that generates high-quality, personalized emails while maintaining sender reputation requires deep infrastructure thinking.",
  },
];

export const systems = [
  {
    title: "Backend Architecture",
    icon: "server",
    description:
      "I design systems that handle real traffic, real edge cases, and real business logic. Not theoretical clean architecture — pragmatic, production-tested backend design.",
    approaches: [
      "Service decomposition that matches business domains",
      "Database design that anticipates tomorrow's queries",
      "API contracts that make frontend teams productive",
      "Infrastructure that scales without rewriting",
    ],
  },
  {
    title: "AI Systems",
    icon: "brain",
    description:
      "I build AI that goes beyond demos. Memory pipelines, retrieval architectures, prompt engineering at scale, and the infrastructure that makes LLMs reliable in production.",
    approaches: [
      "RAG and memory architectures for persistent context",
      "Prompt engineering that's testable and maintainable",
      "Evaluation frameworks for AI output quality",
      "Production guardrails that prevent embarrassing failures",
    ],
  },
  {
    title: "Product Engineering",
    icon: "package",
    description:
      "I think in user outcomes, not just code. Every system I build starts with 'what does this unlock for the user?' and works backward to architecture.",
    approaches: [
      "Feature design driven by user behavior patterns",
      "Technical decisions informed by product metrics",
      "Ship-first mentality with quality non-negotiables",
      "Build for iteration speed, not perfection",
    ],
  },
  {
    title: "Automation & Infrastructure",
    icon: "cog",
    description:
      "I automate the boring, error-prone, and repetitive — so teams can focus on what actually matters. CI/CD, data pipelines, operational workflows.",
    approaches: [
      "Automated pipelines that reduce manual toil to zero",
      "Infrastructure as code for reproducible environments",
      "Monitoring and alerting that catches issues before users do",
      "Deployment flows that make shipping a non-event",
    ],
  },
  {
    title: "Data & Compliance",
    icon: "shield",
    description:
      "I build systems that respect data — secure by design, compliant by architecture, and auditable by default. Not an afterthought.",
    approaches: [
      "Data modeling that serves both product and compliance",
      "Security patterns baked into the architecture layer",
      "Audit trails and lineage tracking from day one",
      "Regulatory awareness built into system design",
    ],
  },
  {
    title: "Startup Execution",
    icon: "rocket",
    description:
      "I ship. Fast. With quality. I've been the engineer who deploys at midnight, the one who makes the architecture call, and the one who says 'we can build this in a week.'",
    approaches: [
      "Prioritization that maximizes learning per sprint",
      "Technical decisions that preserve optionality",
      "Communication that bridges eng and business",
      "Ownership mentality from commit to customer",
    ],
  },
];

export const nowRunning = {
  items: [
    {
      label: "BUILDING",
      value: "AI-powered products & intelligent automation systems",
      status: "active" as const,
    },
    {
      label: "EXPLORING",
      value:
        "Memory architectures, agent systems, purpose-driven tech",
      status: "active" as const,
    },
    {
      label: "INTERESTED IN",
      value:
        "Spirituality × technology, complex infrastructure simplification, founder tools",
      status: "idle" as const,
    },
    {
      label: "AVAILABLE FOR",
      value:
        "Founding engineer roles, consulting, freelance partnerships",
      status: "active" as const,
    },
    {
      label: "OPERATING MODE",
      value: "Ship fast. Think deep. Build what matters.",
      status: "active" as const,
    },
  ],
};

export const services = [
  {
    title: "Founding Engineer",
    description:
      "Join your team as engineer #1 through #10. Build the core systems, make the hard architecture calls, and ship production-grade infrastructure from day zero.",
    fit: "Early-stage startups that need a senior engineer who can own the entire backend and ship fast.",
  },
  {
    title: "Backend Architecture Consulting",
    description:
      "Audit your existing systems, design scalable architectures, and solve the hard infrastructure problems that are slowing your team down.",
    fit: "Growing startups hitting scaling challenges or making critical technical decisions.",
  },
  {
    title: "AI Prototype → Production",
    description:
      "Take your AI concept from demo to deployed product. Memory systems, RAG pipelines, LLM integration, and the infrastructure that makes AI reliable.",
    fit: "Teams that have an AI idea and need an engineer who can build it for real users.",
  },
  {
    title: "Freelance Product Engineering",
    description:
      "End-to-end product development — backend, integrations, AI features, and infrastructure. I build complete systems, not just components.",
    fit: "Ambitious teams and founders who need a high-output engineer for a defined scope.",
  },
  {
    title: "Technical Strategy",
    description:
      "Systems design reviews, architecture planning, build-vs-buy analysis, and technology due diligence. Clear thinking for hard technical decisions.",
    fit: "Founders and CTOs navigating complex technical decisions with business implications.",
  },
];

export const commandItems = [
  { label: "Hero", section: "hero", shortcut: "H" },
  { label: "Mission Control", section: "mission", shortcut: "M" },
  { label: "Journey Map", section: "timeline", shortcut: "J" },
  { label: "Featured Builds", section: "builds", shortcut: "B" },
  { label: "Systems I Think In", section: "systems", shortcut: "S" },
  { label: "Now Running", section: "now", shortcut: "N" },
  { label: "Work With Me", section: "work", shortcut: "W" },
  { label: "Contact", section: "footer", shortcut: "C" },
];
