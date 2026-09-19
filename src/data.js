export const Menu = [
  {
    id: 1,
    name: "Features",
    link: "/#features",
  },
  {
    id: 2,
    name: "Solutions",
    link: "/#solutions",
  },
  {
    id: 3,
    name: "Customers",
    link: "/#testimonials",
  },
  {
    id: 4,
    name: "Pricing",
    link: "/#pricing",
  },
  {
    id: 5,
    name: "FAQ",
    link: "/#faq",
  },
];

export const Brand = [
  {
    id: 1,
    name: "Acme",
    imgUrl: "/assets/logos/acme.svg",
  },
  {
    id: 2,
    name: "Linearify",
    imgUrl: "./assets/logos/linear.svg",
  },
  {
    id: 3,
    name: "PulseScale",
    imgUrl: "./assets/logos/pulse.svg",
  },
  {
    id: 4,
    name: "NovaSphere",
    imgUrl: "./assets/logos/novasphere.svg",
  },
  {
    id: 5,
    name: "CloudForge",
    imgUrl: "./assets/logos/cloudforge.svg",
  },
  {
    id: 6,
    name: "DevMatrix",
    imgUrl: "./assets/logos/devmatrix.svg",
  },
];

export const FeaturesItem = [
  {
    id: 1,
    category: "AUTOMATIONS",
    title: "AI-Driven Sprints",
    description:
      "Auto-generate PR summaries, triage incoming bug tickets, and balance developer capacity with natural language prompts.",
    icon: "/assets/icons/sparkles.svg",
  },
  {
    id: 2,
    category: "CANVAS",
    title: "Real-time Architecture Canvas",
    description:
      "Co-design system architectures, map dependencies, and link live GitHub repositories directly into visual planning boards.",
    icon: "/assets/icons/zap.svg",
  },
  {
    id: 3,
    category: "ANALYTICS",
    title: "Predictive Cycle Time",
    description:
      "Machine learning forecasts on deployment bottlenecks, PR review lag times, and sprint velocity trends.",
    icon: "/assets/icons/sparkles.svg",
  },
  {
    id: 4,
    category: "COMPLIANCE",
    title: "SOC2 Type II Security",
    description:
      "End-to-end 256-bit encryption, role-based access control, custom SAML SSO, and complete audit logging by default.",
    icon: "/assets/icons/shield.svg",
  },
  {
    id: 5,
    category: "ECOSYSTEM",
    title: "100+ Integrations",
    description:
      "Bi-directional webhooks and sync with GitHub, GitLab, Jira, Figma, Linear, Slack, Notion, and Datadog.",
    icon: "/assets/icons/shield.svg",
  },
  {
    id: 6,
    category: "PIPELINES",
    title: "Serverless CI/CD Triggers",
    description:
      "Instant execution of build, test, and release gates across isolated edge environments with zero cold starts.",
    icon: "/assets/icons/zap.svg",
  },
];

export const Features = [
  {
    id: 1,
    icon: "/assets/icons/sparkles.svg",
    category: "AUTOMATIONS",
    title: "AI-Driven Sprints",
    description:
      "Auto-generate PR summaries, triage incoming bug tickets, and balance developer capacity with natural language prompts.",
  },
  {
    id: 2,
    icon: "/assets/icons/zap.svg",
    category: "CANVAS",
    title: "Real-time Architecture Canvas",
    description:
      "Co-design system architectures, map dependencies, and link live GitHub repositories directly into visual planning boards.",
  },
  {
    id: 3,
    icon: "/assets/icons/sparkles.svg",
    category: "ANALYTICS",
    title: "Predictive Cycle Time",
    description:
      "Machine learning forecasts on deployment bottlenecks, PR review lag times, and sprint velocity trends.",
  },
  {
    id: 4,
    icon: "/assets/icons/shield.svg",
    category: "COMPLIANCE",
    title: "SOC2 Type II Security",
    description:
      "End-to-end 256-bit encryption, role-based access control, custom SAML SSO, and complete audit logging by default.",
  },
  {
    id: 5,
    icon: "/assets/icons/shield.svg",
    category: "ECOSYSTEM",
    title: "100+ Integrations",
    description:
      "Bi-directional webhooks and sync with GitHub, GitLab, Jira, Figma, Linear, Slack, Notion, and Datadog.",
  },
  {
    id: 6,
    icon: "/assets/icons/zap.svg",
    category: "PIPELINES",
    title: "Serverless CI/CD Triggers",
    description:
      "Instant execution of build, test, and release gates across isolated edge environments with zero cold starts.",
  },
];

export const StatsItem = [
  {
    id: 1,
    value: "99.99%",
    title: "UPTIME SLA",
    description: "Enterprise grade availability",
  },
  {
    id: 2,
    value: "250K+",
    title: "DEVELOPERS",
    description: "Building across 140+ countries",
  },
  {
    id: 3,
    value: "15M+",
    title: "BUILDS / MO",
    description: "Automated with zero failures",
  },
  {
    id: 4,
    value: "4.9 / 5",
    title: "SATISFACTION",
    description: "From over 3,000+ verified teams",
  },
];

export const Testimonials = [
  {
    id: 1,
    quote:
      "NexusFlow transformed our sprint cycles. The automatic PR summaries and real-time canvas eliminated 40% of our daily sync overhead.",
    avatar: "/assets/images/avatar-1.svg",
    name: "Sarah Chen",
    role: "VP Eng @ CloudNova",
  },
  {
    id: 2,
    quote:
      "We migrated 60+ engineers from fragmented legacy tools to NexusFlow in one afternoon. The developer experience is world-class.",
    avatar: "/assets/images/avatar-2.svg",
    name: "Marcus Vance",
    role: "CTO @ HyperScale",
  },
  {
    id: 3,
    quote:
      "The edge preview pipelines and branch triggers feel magical. NexusFlow makes shipping software as fast as thinking about it.",
    avatar: "/assets/images/avatar-3.svg",
    name: "Elena Rostova",
    role: "Lead Architect @ Pulse",
  },
];

export const PricingPlans = [
  {
    id: 1,
    name: "Hobby",
    description: "For individual builders and personal projects",
    monthlyPrice: "$0",
    priceSuffix: "/ month",
    features: [
      "Up to 3 Projects",
      "Unlimited Kanban Boards",
      "Standard GitHub Sync",
      "Community Support",
    ],
    buttonText: "Start Free",
    buttonLink: "#deploy",
    popular: false,
  },
  {
    id: 2,
    name: "Pro",
    description: "For fast-moving engineering teams and scaleups",
    monthlyPrice: "$20",
    priceSuffix: "/ user / month",
    features: [
      "Unlimited Projects & Sprints",
      "10,000 AI Agent Executions / mo",
      "Predictive Sprint Analytics",
      "Full Ecosystem Integrations",
      "Priority 24/7 SLA Support",
    ],
    buttonText: "Upgrade to Pro",
    buttonLink: "#deploy",
    popular: true,
  },
  {
    id: 3,
    name: "Enterprise",
    description: "For mission-critical compliance & security",
    monthlyPrice: "Custom",
    priceSuffix: "",
    features: [
      "Dedicated SAML SSO & SCIM",
      "Custom Data Residency",
      "99.99% Uptime Guarantee SLA",
      "Dedicated Technical Architect",
    ],
    buttonText: "Contact Sales",
    buttonLink: "#contact",
    popular: false,
  },
];

export const Faqs = [
  {
    id: 1,
    question: "How does the 14-day free trial work?",
    answer:
      "You get complete access to all Pro tier capabilities for 14 days without inputting credit card details. When your trial completes, you can choose to remain on Pro or continue on the free Hobby tier.",
  },
  {
    id: 2,
    question: "Can I change or cancel my plan at any time?",
    answer:
      "Yes. Subscriptions can be upgraded, downgraded, or canceled directly from your workspace dashboard anytime without long-term commitments.",
  },
  {
    id: 3,
    question: "What developer tools and integrations are supported?",
    answer:
      "We provide native two-way sync for GitHub, GitLab, Jira, Figma, Linear, Slack, Notion, and customizable webhooks via our standard REST API.",
  },
  {
    id: 4,
    question: "How is our source code and private data protected?",
    answer:
      "We are SOC2 Type II certified. All customer code and repository data are encrypted at rest with AES-256 and in transit with TLS 1.3. We never train public foundation models on private customer repositories.",
  },
];
