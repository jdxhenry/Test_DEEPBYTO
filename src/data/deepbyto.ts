export type ServiceCategory = 'all' | 'ai-software' | 'web-mobile' | 'cloud-security';

export interface ServicePlan {
  name: string;
  price: string;
  billingNote: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  ctaLabel: string;
}

export interface ServiceCapability {
  title: string;
  description: string;
}

export interface ServiceItem {
  number: string;
  slug: string;
  name: string;
  shortName: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  startingPrice: string;
  tagline: string;
  whatItIs: string;
  customerProblem: string;
  whyItMatters: string;
  howWeSolveIt: string;
  practicalOutcome: string;
  whoBenefits: string[];
  ctaLabel: string;
  capabilities: ServiceCapability[];
  plans: ServicePlan[];
}

export interface PainPointItem {
  id: string;
  problemTitle: string;
  problemDetail: string;
  solutionTitle: string;
  solutionDetail: string;
  linkedServiceSlug: string;
  linkedServiceLabel: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  summary: string;
  deliverable: string;
}

export interface OpenSourceProject {
  name: string;
  domain: string;
  description: string;
  repoUrl: string;
}

export interface TechArea {
  number: string;
  title: string;
  description: string;
  legacyUrl: string;
}

export interface BusinessEngagementModel {
  name: string;
  cadence: string;
  idealFor: string;
  features: string[];
  highlighted?: boolean;
  ctaLabel: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const BRAND = {
  name: 'DEEPBYTO',
  tagline: 'AI & Software Innovation',
  email: 'deepbyto@gmail.com',
  githubOrg: 'https://github.com/DEEPBYTO',
  xUrl: 'https://x.com/deepbyto',
  youtubeUrl: 'https://youtube.com/@DEEPBYTO',
  discordUrl: 'https://discord.gg/HWhBYHjApe',
  whatsappUrl: 'https://whatsapp.com/channel/0029Vb7amWN89ingvwgz6V0T',
  demosUrl: 'https://deepbyto.github.io/demos/',
  toolsUrl: 'https://deepbyto.github.io/Tools/',
  articlesUrl: 'https://deepbyto.github.io/Articles%20%26%20Blogs/articles-blogs.html',
  copyright: '© 2026 DEEPBYTO. All rights reserved.',
};

export const CAPABILITY_HIGHLIGHTS = [
  {
    value: '07',
    label: 'Integrated Service Lines',
    detail: 'AI, web, software, mobile, cloud, support, and cybersecurity under one engineering team.',
  },
  {
    value: '100%',
    label: 'Client Code Ownership',
    detail: 'Full repository handover, clean architecture, and zero proprietary vendor lock-in.',
  },
  {
    value: '$5–$699+',
    label: 'Transparent Entry Tiers',
    detail: 'Start with a focused proof-of-concept or scale directly into custom enterprise systems.',
  },
  {
    value: 'Open R&D',
    label: 'Verifiable Public Code',
    detail: 'Public AI, security, and developer tooling repositories maintained on GitHub.',
  },
];

export const PAIN_POINTS: PainPointItem[] = [
  {
    id: 'manual-ops',
    problemTitle: 'Manual, repetitive workflows slow down daily operations',
    problemDetail:
      'Teams lose hours every week copying data between disconnected spreadsheets, answering recurring support questions, and processing routine approvals by hand.',
    solutionTitle: 'Custom AI agents and connected workflow automation',
    solutionDetail:
      'We design task-specific AI assistants, data pipelines, and system integrations that automate repetitive steps and connect directly to your existing tools.',
    linkedServiceSlug: 'ai-services',
    linkedServiceLabel: 'Explore AI Services',
  },
  {
    id: 'weak-web',
    problemTitle: 'Slow or unclear websites fail to convert qualified enquiries',
    problemDetail:
      'Generic templates with poor mobile ergonomics, weak messaging, and buried contact flows cost businesses credibility before a prospect ever reaches out.',
    solutionTitle: 'Conversion-focused, SEO-ready web platforms',
    solutionDetail:
      'We engineer fast, accessible, responsive websites and web applications structured around clear buyer value and friction-free lead capture.',
    linkedServiceSlug: 'web-services',
    linkedServiceLabel: 'Explore Web Services',
  },
  {
    id: 'legacy-tools',
    problemTitle: 'Outgrown software and brittle off-the-shelf workarounds',
    problemDetail:
      'As operations grow, generic SaaS tools force workarounds, duplicate subscriptions, and fragmented customer or inventory records.',
    solutionTitle: 'Tailored internal platforms and business systems',
    solutionDetail:
      'We build custom ERP, CRM, inventory, desktop, and API-connected software tailored to your exact operational logic—with 100% source ownership.',
    linkedServiceSlug: 'software-development',
    linkedServiceLabel: 'Explore Software Development',
  },
  {
    id: 'fragmented-vendors',
    problemTitle: 'Juggling separate agencies for build, cloud, security, and upkeep',
    problemDetail:
      'Handing code between separate web developers, hosting freelancers, and security auditors creates finger-pointing when outages or vulnerabilities appear.',
    solutionTitle: 'Unified build, deployment, monitoring, and security',
    solutionDetail:
      'One engineering partner handles development, CI/CD cloud setup, 24/7 uptime monitoring, security hardening, and ongoing maintenance.',
    linkedServiceSlug: 'cybersecurity',
    linkedServiceLabel: 'Explore Cloud & Security',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    slug: 'ai-services',
    name: 'AI Services & Workflow Automation',
    shortName: 'AI Services',
    category: 'ai-software',
    categoryLabel: 'AI & Automation',
    startingPrice: 'Starting at $99',
    tagline: 'Custom AI chatbots, autonomous agents, machine learning pipelines, and intelligent automation integrated into your business stack.',
    whatItIs:
      'End-to-end design, model integration, and production deployment of custom AI software—including conversational support/sales chatbots, multi-step AI agents, predictive machine learning models, and automated data workflows.',
    customerProblem:
      'Teams spend disproportionate time on repetitive support queries, manual document/data triage, and disconnected operational tasks while off-the-shelf AI tools fail to connect cleanly with internal business systems.',
    whyItMatters:
      'Every hour skilled staff spend on manual triage or slow customer responses delays revenue, increases error rates, and limits how fast your business can scale without proportional headcount.',
    howWeSolveIt:
      'We work across the full AI stack: mapping your workflow bottlenecks, cleaning and structuring data pipelines, selecting or training the right models, integrating APIs securely, and deploying monitored production systems.',
    practicalOutcome:
      'A reliable, production-ready AI system tailored to your exact workflows—automating routine queries and multi-step processes while keeping human oversight and full code ownership in your hands.',
    whoBenefits: [
      'Service businesses handling high volumes of repetitive customer or lead enquiries',
      'Operations teams drowning in manual data entry, reporting, and cross-app handoffs',
      'Startups and product teams embedding custom AI capabilities or ML predictions into software',
    ],
    ctaLabel: 'Request AI Consultation',
    capabilities: [
      {
        title: 'AI Chatbots',
        description: 'Conversational systems handling customer support, lead qualification, and internal knowledge queries.',
      },
      {
        title: 'AI Agents',
        description: 'Task-oriented autonomous workflows that reason, plan, and execute multi-step operations safely.',
      },
      {
        title: 'Automation Systems',
        description: 'Intelligent pipelines connecting CRMs, databases, and internal tools to eliminate manual effort.',
      },
      {
        title: 'Machine Learning',
        description: 'Custom models for numerical prediction, classification, recommendation, and anomaly detection.',
      },
      {
        title: 'Data Pipelines',
        description: 'Structured ingestion, cleaning, and preparation workflows built for dependable model inputs.',
      },
      {
        title: 'Custom AI Software',
        description: 'Full-stack AI-powered applications engineered from the ground up around your requirements.',
      },
    ],
    plans: [
      {
        name: 'Starter',
        price: '$99+',
        billingNote: 'One-time project',
        description: 'Focused AI feature or proof-of-concept delivered rapidly.',
        features: [
          'AI chatbot or single-workflow automation',
          'Standard model & API integration',
          '1–2 week delivery timeline',
          'Email consultation & handover support',
        ],
        ctaLabel: 'Start with Starter AI',
      },
      {
        name: 'Professional',
        price: '$499+',
        billingNote: 'Custom scope',
        description: 'Complete AI solutions with multi-step automation and custom features.',
        features: [
          'Custom AI agents & system orchestration',
          'Tailored machine learning models',
          'Full-stack AI application interface',
          '2–6 week delivery with priority support',
        ],
        highlighted: true,
        ctaLabel: 'Request Professional AI',
      },
      {
        name: 'Enterprise',
        price: 'Custom',
        billingNote: 'Dedicated partnership',
        description: 'Large-scale AI platforms with custom infrastructure and SLAs.',
        features: [
          'Enterprise AI architecture & private data pipelines',
          'Custom internal APIs and ERP/CRM integrations',
          'Dedicated engineering capacity',
          'SLA coverage & ongoing model maintenance',
        ],
        ctaLabel: 'Discuss Enterprise AI',
      },
    ],
  },
  {
    number: '02',
    slug: 'web-services',
    name: 'Web Design & Development Services',
    shortName: 'Web Services',
    category: 'web-mobile',
    categoryLabel: 'Web & Digital Presence',
    startingPrice: 'Free plan & Starting at $5',
    tagline: 'Fast, responsive, SEO-ready websites, landing pages, and e-commerce platforms structured to convert visitors into customers.',
    whatItIs:
      'Complete design, frontend/backend development, SEO foundation, and launch of modern websites—from focused single-page landing pages to multi-page business sites, blogs, and full e-commerce stores.',
    customerProblem:
      'Many small businesses and startups either lack a credible website or rely on slow, cluttered pages that bury their value proposition and perform poorly on mobile phones.',
    whyItMatters:
      'Your website is typically the first place prospective buyers evaluate your legitimacy. Slow load times, broken mobile layouts, and unclear calls to action drive qualified prospects directly to competitors.',
    howWeSolveIt:
      'We build mobile-first, lightweight web experiences using modern web standards—combining clear conversion hierarchy, semantic SEO markup, fast page rendering, and clean contact integrations.',
    practicalOutcome:
      'A tested, secure, search-indexed website deployed and ready for real traffic, giving prospective clients an unmistakable path to understand your offering and get in touch.',
    whoBenefits: [
      'Small businesses and local service providers launching their first professional web presence',
      'Startups validating products with focused, high-converting campaign landing pages',
      'Growing retailers and publishers needing fast e-commerce stores or content platforms',
    ],
    ctaLabel: 'Request Web Consultation',
    capabilities: [
      {
        title: 'Landing Pages',
        description: 'Focused, conversion-oriented pages tailored to specific products, offers, and campaigns.',
      },
      {
        title: 'Business Websites',
        description: 'Multi-page corporate and service websites built around clarity, trust, and enquiries.',
      },
      {
        title: 'E-commerce Stores',
        description: 'Structured product catalogs, shopping carts, checkout flows, and payment integrations.',
      },
      {
        title: 'Blogs & Content Sites',
        description: 'Clean, fast-loading editorial platforms structured for organic search discovery.',
      },
      {
        title: 'UI/UX Redesign',
        description: 'Modernizing outdated interfaces with accessible typography, clear hierarchy, and better flows.',
      },
      {
        title: 'Performance & SEO Optimization',
        description: 'Speed tuning, Core Web Vitals improvements, accessibility fixes, and technical SEO setup.',
      },
    ],
    plans: [
      {
        name: 'Starter',
        price: '$5+',
        billingNote: 'Free tier option available',
        description: 'Accessible entry point to get your first responsive website online.',
        features: [
          '1-page responsive website',
          'Mobile-friendly layout',
          'Basic technical SEO setup',
          'Static hosting configuration',
        ],
        ctaLabel: 'Inquire About Starter Web',
      },
      {
        name: 'Professional',
        price: '$49+',
        billingNote: 'Multi-page build',
        description: 'Built for growing businesses that need multi-page structure and lead capture.',
        features: [
          'Multi-page custom website',
          'Brand-aligned UI/UX design',
          'On-page SEO & structured metadata',
          'Contact forms, integrations & priority support',
        ],
        highlighted: true,
        ctaLabel: 'Request Professional Website',
      },
      {
        name: 'Business',
        price: '$99+',
        billingNote: 'Platform & e-commerce',
        description: 'For online stores, content platforms, and custom web requirements.',
        features: [
          'E-commerce store or custom web platform',
          'Custom features & content management',
          'Full SEO, analytics & conversion setup',
          'Ongoing maintenance & dedicated support',
        ],
        ctaLabel: 'Request Business Platform',
      },
    ],
  },
  {
    number: '03',
    slug: 'software-development',
    name: 'Custom Software Development',
    shortName: 'Software Development',
    category: 'ai-software',
    categoryLabel: 'Custom Engineering',
    startingPrice: 'Starting at $99',
    tagline: 'Tailored desktop applications, internal management systems (ERP/CRM), APIs, and legacy software modernization.',
    whatItIs:
      'Bespoke software engineering covering cross-platform desktop applications (Windows, macOS, Linux), business management platforms (ERP, CRM, inventory), REST/GraphQL APIs, and legacy system upgrades.',
    customerProblem:
      'Businesses outgrow spreadsheets and rigid off-the-shelf SaaS packages, resulting in fragmented data silos, manual reconciliation, and brittle legacy software nobody wants to touch.',
    whyItMatters:
      'Operational bottlenecks inside core management tools compound every day—causing billing errors, slow fulfillment, security risks on outdated runtimes, and rising per-seat SaaS costs.',
    howWeSolveIt:
      'We start by mapping your real operational workflows, then architect clean, modular software with tested business logic, standardized APIs, and clear user interfaces—and hand over 100% of the source code.',
    practicalOutcome:
      'Dependable custom software built specifically around how your team works, connecting disparate systems cleanly and scaling as transaction and user volumes grow.',
    whoBenefits: [
      'Operations managers replacing fragile multi-tab spreadsheets with unified ERP/CRM tools',
      'Companies maintaining aging desktop or internal tools that need safe modernization',
      'Teams needing reliable APIs to connect accounting, inventory, and customer platforms',
    ],
    ctaLabel: 'Scope Custom Software',
    capabilities: [
      {
        title: 'Desktop Software',
        description: 'Custom native and cross-platform applications for Windows, macOS, and Linux.',
      },
      {
        title: 'Business Management Systems',
        description: 'Custom ERP, CRM, billing, and inventory platforms tailored to your exact rules.',
      },
      {
        title: 'Enterprise Software',
        description: 'Role-based, high-reliability internal systems built for multi-user organizations.',
      },
      {
        title: 'Automation Utilities',
        description: 'Purpose-built software tools that eliminate repetitive file, report, or batch work.',
      },
      {
        title: 'APIs & Integrations',
        description: 'Clean REST and GraphQL services connecting internal systems with third-party platforms.',
      },
      {
        title: 'Legacy Modernization',
        description: 'Upgrading outdated codebases to secure, maintainable, well-documented architectures.',
      },
    ],
    plans: [
      {
        name: 'Starter',
        price: '$99+',
        billingNote: 'Focused utility',
        description: 'Ideal for single-purpose internal tools, scripts, and prototypes.',
        features: [
          'Single-purpose software tool or utility',
          'Basic workflow automation',
          '1–2 week delivery timeline',
          'Email support & source handover',
        ],
        ctaLabel: 'Start Software Prototype',
      },
      {
        name: 'Professional',
        price: '$499+',
        billingNote: 'Full system',
        description: 'Complete multi-user business software with integrations.',
        features: [
          'Custom business management system (CRM/ERP)',
          'Custom REST/GraphQL API integrations',
          'Multi-user roles & authentication',
          '3–8 week delivery with priority support',
        ],
        highlighted: true,
        ctaLabel: 'Request Business Software',
      },
      {
        name: 'Enterprise',
        price: 'Custom',
        billingNote: 'Dedicated team',
        description: 'Mission-critical enterprise platforms with compliance and SLAs.',
        features: [
          'Enterprise-grade scalable architecture',
          'Advanced security & compliance controls',
          'Dedicated development capacity',
          'Team onboarding, SLA & long-term support',
        ],
        ctaLabel: 'Request Enterprise Software',
      },
    ],
  },
  {
    number: '04',
    slug: 'mobile-apps',
    name: 'Mobile App Development',
    shortName: 'Mobile Apps',
    category: 'web-mobile',
    categoryLabel: 'iOS & Android',
    startingPrice: 'Starting at $199',
    tagline: 'Native Android, native iOS, and cross-platform Flutter or React Native mobile applications built for performance and store launch.',
    whatItIs:
      'End-to-end mobile product engineering covering UI/UX design, native Android (Kotlin/Jetpack) and iOS (Swift/SwiftUI) or cross-platform (Flutter/React Native) development, API integration, and App Store / Google Play submission.',
    customerProblem:
      'Teams often struggle with sluggish hybrid wrappers, inconsistent behavior across Android and iOS devices, or stalled launches during complex App Store and Play Store review processes.',
    whyItMatters:
      'Mobile users abandon slow or unintuitive apps within minutes. A broken release or rejected store submission delays customer adoption and wastes development budget.',
    howWeSolveIt:
      'We design mobile-first interfaces grounded in platform conventions, build with clean native or cross-platform codebases, test on physical devices, and manage the entire store submission process.',
    practicalOutcome:
      'A responsive, production-tested mobile application live on Google Play and/or the Apple App Store, integrated cleanly with your backend APIs and payment systems.',
    whoBenefits: [
      'Startups launching an MVP mobile product rapidly on one or both platforms',
      'Service and retail businesses giving customers mobile booking, ordering, or account access',
      'Field and logistics teams requiring dedicated mobile tools connected to central backends',
    ],
    ctaLabel: 'Discuss Your Mobile App',
    capabilities: [
      {
        title: 'Android Development',
        description: 'Native Android applications built with Kotlin and modern Jetpack architecture.',
      },
      {
        title: 'iOS Development',
        description: 'Native iPhone and iPad apps engineered with Swift and SwiftUI.',
      },
      {
        title: 'Cross-Platform Apps',
        description: 'Single-codebase iOS and Android apps built with Flutter or React Native.',
      },
      {
        title: 'Mobile UI/UX Design',
        description: 'Touch-friendly interfaces structured for clarity, accessibility, and retention.',
      },
      {
        title: 'Backend & Payment APIs',
        description: 'Secure integration with REST/GraphQL backends, auth, push notifications, and payments.',
      },
      {
        title: 'App Store & Play Store Launch',
        description: 'Complete packaging, compliance checklists, metadata, and submission handling.',
      },
    ],
    plans: [
      {
        name: 'Starter',
        price: '$199+',
        billingNote: 'MVP launch',
        description: 'Fast path to validate a single-platform mobile app.',
        features: [
          'Single-platform app (Android or iOS)',
          'Core features & clean mobile UI',
          '2–4 week delivery timeline',
          'Store submission assistance',
        ],
        ctaLabel: 'Plan Starter Mobile App',
      },
      {
        name: 'Professional',
        price: '$699+',
        billingNote: 'iOS + Android',
        description: 'Full-featured cross-platform applications with backend integration.',
        features: [
          'Android + iOS cross-platform build',
          'Custom UI/UX design & feature set',
          'API, database & payment integration',
          '4–8 week delivery with priority support',
        ],
        highlighted: true,
        ctaLabel: 'Request Cross-Platform App',
      },
      {
        name: 'Enterprise',
        price: 'Custom',
        billingNote: 'Dedicated team',
        description: 'Large-scale mobile ecosystems with strict security and SLA guarantees.',
        features: [
          'Enterprise-grade mobile architecture',
          'Advanced security & compliance review',
          'Dedicated mobile engineering team',
          'Ongoing SLA, updates & feature roadmap',
        ],
        ctaLabel: 'Request Enterprise Mobile',
      },
    ],
  },
  {
    number: '05',
    slug: 'cloud-deployment',
    name: 'Cloud & Deployment Engineering',
    shortName: 'Cloud & Deployment',
    category: 'cloud-security',
    categoryLabel: 'Infrastructure & DevOps',
    startingPrice: 'Starting at $29',
    tagline: 'Production deployments, cloud architecture across AWS/GCP/Azure/DigitalOcean, CI/CD pipelines, and automated backups.',
    whatItIs:
      'Reliable cloud infrastructure setup and release engineering covering server provisioning, SSL/domain setup, multi-cloud architecture, automated CI/CD pipelines, uptime monitoring, and disaster recovery.',
    customerProblem:
      'Many teams have working code locally but face fragile manual deployments, misconfigured servers, missing SSL certificates, zero automated backups, and unexpected downtime under traffic spikes.',
    whyItMatters:
      'A single botched manual deploy or unbacked database crash can take revenue-generating applications offline and put customer data at permanent risk.',
    howWeSolveIt:
      'We audit your stack, configure hardened servers and cloud networking across AWS, GCP, Azure, or DigitalOcean, automate testing and deployment pipelines, and wire real-time alerting.',
    practicalOutcome:
      'Predictable, repeatable deployments with HTTPS security, automated backups, load-balanced uptime, and clear visibility into production health.',
    whoBenefits: [
      'Founders needing a clean, secure first production launch for an app or API',
      'Development teams replacing error-prone manual FTP/SSH uploads with automated CI/CD',
      'Growing platforms scaling across multi-server or high-availability cloud setups',
    ],
    ctaLabel: 'Plan Cloud Deployment',
    capabilities: [
      {
        title: 'Production Deployment',
        description: 'Zero-guesswork launch of websites, web apps, APIs, and background services.',
      },
      {
        title: 'Server Provisioning & Hardening',
        description: 'Configured Linux servers, reverse proxies, firewalls, and SSL/TLS encryption.',
      },
      {
        title: 'Cloud Architecture',
        description: 'Scalable environments across AWS, Google Cloud, Azure, and DigitalOcean.',
      },
      {
        title: 'CI/CD Pipelines',
        description: 'Automated build, test, and deployment workflows with safe rollback paths.',
      },
      {
        title: 'Monitoring & Alerting',
        description: 'Real-time uptime checks, resource metrics, error tracking, and incident alerts.',
      },
      {
        title: 'Automated Backups',
        description: 'Scheduled off-site database and file snapshots with verified restore procedures.',
      },
    ],
    plans: [
      {
        name: 'Starter',
        price: '$29+',
        billingNote: 'Single-server setup',
        description: 'Fast, secure deployment for small sites, APIs, and MVPs.',
        features: [
          'Single-server or cloud app deployment',
          'Custom domain & SSL certificate setup',
          'Basic uptime monitoring',
          'Email support & handover notes',
        ],
        ctaLabel: 'Book Starter Deployment',
      },
      {
        name: 'Professional',
        price: '$99+',
        billingNote: 'Production scale',
        description: 'Automated CI/CD and multi-server resilience for active products.',
        features: [
          'Multi-server / load-balanced setup',
          'Automated CI/CD release pipeline',
          'Advanced monitoring, logs & alerts',
          'Automated backups & priority support',
        ],
        highlighted: true,
        ctaLabel: 'Request Production Cloud',
      },
      {
        name: 'Enterprise',
        price: 'Custom',
        billingNote: 'Managed operations',
        description: 'High-availability cloud operations with disaster recovery and compliance.',
        features: [
          'Enterprise multi-region cloud infrastructure',
          'High availability & disaster recovery (DR)',
          'Security hardening & compliance alignment',
          'Dedicated DevOps SLA & ongoing support',
        ],
        ctaLabel: 'Discuss Enterprise Cloud',
      },
    ],
  },
  {
    number: '06',
    slug: 'maintenance-support',
    name: 'Ongoing Maintenance & Support',
    shortName: 'Maintenance & Support',
    category: 'cloud-security',
    categoryLabel: 'Reliability & Care',
    startingPrice: 'Starting at $19/month',
    tagline: 'Proactive security patching, dependency updates, bug resolution, performance tuning, and 24/7 uptime monitoring.',
    whatItIs:
      'Monthly proactive care plans keeping websites, custom software, mobile backends, and AI systems patched, fast, backed up, and continuously monitored.',
    customerProblem:
      'Once a project launches, dependencies age, security advisories emerge, servers fill up, and minor bugs creep in—leaving non-technical teams scrambling when something breaks unexpectedly.',
    whyItMatters:
      'Neglected software accumulates silent security holes and performance decay, turning inexpensive routine updates into expensive emergency outages.',
    howWeSolveIt:
      'Instead of waiting for failures, we establish a structured monthly maintenance cadence: automated backups, continuous uptime checks, scheduled dependency/security patching, and fast bug fixes.',
    practicalOutcome:
      'Predictable monthly technical peace of mind—your live systems remain secure, current, backed up, and supported by engineers who know your stack.',
    whoBenefits: [
      'Businesses without an in-house DevOps or maintenance engineering team',
      'Organizations running revenue-critical websites, stores, or customer portals',
      'Teams wanting predictable monthly support instead of unpredictable emergency hourly fees',
    ],
    ctaLabel: 'Select a Support Plan',
    capabilities: [
      {
        title: 'Security Updates',
        description: 'Timely OS, runtime, and framework patching against newly disclosed vulnerabilities.',
      },
      {
        title: 'Software & Dependency Upgrades',
        description: 'Controlled library updates and compatibility testing before breaking changes hit production.',
      },
      {
        title: 'Performance Optimization',
        description: 'Database query tuning, caching, asset optimization, and server resource audits.',
      },
      {
        title: 'Fast Bug Resolution',
        description: 'Rapid root-cause diagnosis and fixes for issues reported by your team or users.',
      },
      {
        title: 'Continuous Monitoring',
        description: 'Automated uptime checks, error alerting, and anomaly detection.',
      },
      {
        title: 'Backup & Recovery Verification',
        description: 'Scheduled backups with clear recovery procedures to protect business data.',
      },
    ],
    plans: [
      {
        name: 'Basic',
        price: '$19',
        billingNote: '/month',
        description: 'Essential security patching and monitoring for smaller websites.',
        features: [
          'Scheduled security updates',
          'Automated uptime monitoring',
          'Monthly off-site backup',
          'Email support',
        ],
        ctaLabel: 'Choose Basic ($19/mo)',
      },
      {
        name: 'Standard',
        price: '$49',
        billingNote: '/month',
        description: 'Comprehensive upkeep for business-critical apps and platforms.',
        features: [
          'Everything in Basic',
          'Software updates & dependency patches',
          'Bug fixes & performance monitoring',
          'Priority support response',
        ],
        highlighted: true,
        ctaLabel: 'Choose Standard ($49/mo)',
      },
      {
        name: 'Premium',
        price: '$99',
        billingNote: '/month',
        description: 'High-priority care for high-traffic and mission-critical systems.',
        features: [
          'Everything in Standard',
          '24/7 monitoring & instant alerts',
          'Daily automated backups',
          'Ongoing performance optimization & dedicated contact',
        ],
        ctaLabel: 'Choose Premium ($99/mo)',
      },
    ],
  },
  {
    number: '07',
    slug: 'cybersecurity',
    name: 'Cybersecurity & Hardening Services',
    shortName: 'Cybersecurity',
    category: 'cloud-security',
    categoryLabel: 'Security & Compliance',
    startingPrice: 'Starting at $149',
    tagline: 'Security audits, ethical penetration testing, infrastructure hardening, threat monitoring, incident response, and compliance readiness.',
    whatItIs:
      'Proactive application, infrastructure, and network security services—including code/system security audits, penetration testing, server hardening, continuous threat monitoring, and compliance support.',
    customerProblem:
      'Growing web applications, APIs, and internal tools are frequently deployed with default server permissions, unpatched dependencies, exposed endpoints, or missing audit trails—leaving them vulnerable to automated bots and targeted attacks.',
    whyItMatters:
      'A single data exposure, ransomware event, or prolonged outage damages customer trust, triggers regulatory liability, and costs orders of magnitude more than preventive hardening.',
    howWeSolveIt:
      'We inspect your applications, APIs, and servers from an attacker’s perspective—identifying misconfigurations and code vulnerabilities, applying defense-in-depth hardening, and establishing monitoring and incident playbooks.',
    practicalOutcome:
      'A clear, prioritized remediation report, hardened production infrastructure, reduced attack surface, and stronger readiness for GDPR, SOC 2, ISO 27001, or HIPAA requirements.',
    whoBenefits: [
      'Startups and SaaS companies preparing for enterprise customer security questionnaires',
      'E-commerce and service platforms handling customer PII, accounts, or payment workflows',
      'Businesses that want an independent security audit before or after a major launch',
    ],
    ctaLabel: 'Request Security Audit',
    capabilities: [
      {
        title: 'Security Audits',
        description: 'Thorough reviews of codebases, authentication flows, APIs, and server configs.',
      },
      {
        title: 'Penetration Testing',
        description: 'Ethical attack simulations uncovering real-world exploitable weaknesses.',
      },
      {
        title: 'Threat Monitoring',
        description: 'Continuous visibility into suspicious traffic, intrusion attempts, and anomalies.',
      },
      {
        title: 'Incident Response',
        description: 'Rapid containment, root-cause investigation, and recovery support when incidents strike.',
      },
      {
        title: 'Security Hardening',
        description: 'Locking down servers, firewalls, headers, secrets management, and access controls.',
      },
      {
        title: 'Compliance Readiness',
        description: 'Practical technical controls supporting GDPR, SOC 2, ISO 27001, and HIPAA.',
      },
    ],
    plans: [
      {
        name: 'Starter',
        price: '$149+',
        billingNote: 'Baseline audit',
        description: 'Essential security checkup for websites and small applications.',
        features: [
          'Baseline security & configuration audit',
          'Automated & manual vulnerability scan',
          'Actionable remediation recommendations',
          'Email consultation support',
        ],
        ctaLabel: 'Request Starter Audit',
      },
      {
        name: 'Professional',
        price: '$499+',
        billingNote: 'Audit + Pentest',
        description: 'Deep security testing and monitoring for business-critical systems.',
        features: [
          'Full application & infrastructure audit',
          'Hands-on penetration testing',
          'Threat monitoring & incident support',
          'Priority remediation guidance',
        ],
        highlighted: true,
        ctaLabel: 'Request Full Pentest',
      },
      {
        name: 'Enterprise',
        price: 'Custom',
        billingNote: 'Continuous security',
        description: 'High-security environments and regulated compliance workloads.',
        features: [
          '24/7 threat monitoring & alerting',
          'Advanced multi-layer penetration testing',
          'Compliance support (GDPR, SOC 2, ISO)',
          'Dedicated security contact & incident SLA',
        ],
        ctaLabel: 'Discuss Enterprise Security',
      },
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Understand Requirements',
    summary:
      'We start by listening to your business objectives, existing systems, budget constraints, and user workflows—without pushing pre-packaged templates.',
    deliverable: 'Clear problem brief & aligned project goals',
  },
  {
    number: '02',
    title: 'Identify Challenges & Opportunities',
    summary:
      'We audit manual bottlenecks, security gaps, performance issues, and high-leverage places where AI or custom software will produce measurable savings.',
    deliverable: 'Prioritized technical & ROI assessment',
  },
  {
    number: '03',
    title: 'Recommend the Right Solution',
    summary:
      'You receive a straightforward architectural plan, realistic timeline, and transparent tier or custom quote—with zero vendor lock-in.',
    deliverable: 'Scoped architecture, timeline & fixed pricing',
  },
  {
    number: '04',
    title: 'Deliver & Deploy',
    summary:
      'We engineer, test, and deploy your solution to production with clean documentation, automated pipelines, and 100% source code ownership.',
    deliverable: 'Production release & full repository handover',
  },
  {
    number: '05',
    title: 'Ongoing Support',
    summary:
      'Where needed, we stay on as your technical partner—handling uptime monitoring, security updates, performance tuning, and iterative expansion.',
    deliverable: 'Optional SLA maintenance & continuous evolution',
  },
];

export const DIFFERENTIATORS = [
  {
    title: '100% Source Code & IP Ownership',
    description:
      'Everything we build for your business belongs strictly to you. Clean Git repositories, clear documentation, and zero proprietary runtime traps.',
  },
  {
    title: 'One Partner Across AI, Code, Cloud & Security',
    description:
      'Instead of coordinating separate freelancers for AI models, web frontend, cloud servers, and security hardening, one cohesive engineering team owns the outcome.',
  },
  {
    title: 'Practical Engineering Over Hype',
    description:
      'We recommend AI only where it demonstrably reduces manual effort or improves accuracy—and rely on deterministic software engineering everywhere else.',
  },
  {
    title: 'Accessible Entry Pricing & Enterprise Depth',
    description:
      'Start small with a $5–$99 starter build or proof-of-concept to validate value before scaling into a multi-month Business Retainer or Enterprise system.',
  },
];

export const OPEN_SOURCE_PROJECTS: OpenSourceProject[] = [
  {
    name: 'Predictor',
    domain: 'Machine Learning',
    description: 'Open-source AI prediction engine for numerical data analysis and applied machine learning workflows.',
    repoUrl: 'https://github.com/DEEPBYTO/Predictor',
  },
  {
    name: 'NIMOTRON',
    domain: 'Neural Intelligence',
    description: 'Neural Intelligence Model developed in-house by DEEPBYTO as part of our applied AI research.',
    repoUrl: 'https://github.com/DEEPBYTO/NIMOTRON',
  },
  {
    name: 'StealthLink-PRO',
    domain: 'Cybersecurity',
    description: 'Advanced link protection utility designed to defend web endpoints against automated bots and scrapers.',
    repoUrl: 'https://github.com/DEEPBYTO/StealthLink-PRO',
  },
  {
    name: 'User-Agent-Inspector',
    domain: 'Developer Tooling',
    description: 'Lightweight open-source User-Agent risk analysis tool built for backend and security engineers.',
    repoUrl: 'https://github.com/DEEPBYTO/User-Agent-Inspector',
  },
  {
    name: 'AI-Prompt-Engineering',
    domain: 'AI Documentation',
    description: 'Practical open-source guide covering structured prompt engineering techniques, patterns, and templates.',
    repoUrl: 'https://github.com/DEEPBYTO/AI-Prompt-Engineering',
  },
  {
    name: 'demo-websites',
    domain: 'Web Engineering',
    description: 'Collection of modern website templates, frontend architectures, and interactive digital experiences.',
    repoUrl: 'https://github.com/DEEPBYTO/demo-websites',
  },
];

export const TECH_AREAS: TechArea[] = [
  {
    number: '01',
    title: 'AI Agents',
    description: 'Autonomous systems that reason, plan, and execute structured multi-step workflows.',
    legacyUrl: 'https://deepbyto.github.io/technologies/ai-agents.html',
  },
  {
    number: '02',
    title: 'Automation',
    description: 'Intelligent process orchestration connecting business tools at scale.',
    legacyUrl: 'https://deepbyto.github.io/technologies/automation.html',
  },
  {
    number: '03',
    title: 'Developer Tools',
    description: 'Next-generation utilities, risk analyzers, and engineering workflows.',
    legacyUrl: 'https://deepbyto.github.io/technologies/developer-tools.html',
  },
  {
    number: '04',
    title: 'Machine Learning',
    description: 'Applied predictive models, classification systems, and clean training pipelines.',
    legacyUrl: 'https://deepbyto.github.io/technologies/machine-learning.html',
  },
  {
    number: '05',
    title: 'Internal Platforms',
    description: 'Scalable internal business infrastructure, portals, and operational dashboards.',
    legacyUrl: 'https://deepbyto.github.io/technologies/internal-platforms.html',
  },
  {
    number: '06',
    title: 'Digital Products',
    description: 'End-to-end digital products designed for clarity, speed, and real-world adoption.',
    legacyUrl: 'https://deepbyto.github.io/technologies/digital-products.html',
  },
];

export const BUSINESS_ENGAGEMENT_MODELS: BusinessEngagementModel[] = [
  {
    name: 'Project-Based',
    cadence: 'Custom Fixed Scope',
    idealFor: 'Companies needing a defined software system, AI workflow, or website delivered on a clear schedule.',
    features: [
      'Defined scope, milestones & deliverables',
      'Fixed timeline and transparent budget',
      '100% source code & documentation handover',
      'Optional post-launch maintenance plan',
    ],
    ctaLabel: 'Scope a Fixed Project',
  },
  {
    name: 'Monthly Retainer',
    cadence: 'Ongoing Monthly Partner',
    idealFor: 'Growing teams that require continuous feature iteration, automation, and priority engineering.',
    features: [
      'Dedicated monthly engineering capacity',
      'Continuous AI, web & software iteration',
      'Priority support & uptime SLAs',
      'Monthly progress & roadmap reporting',
    ],
    highlighted: true,
    ctaLabel: 'Inquire About Retainer',
  },
  {
    name: 'Enterprise Track',
    cadence: 'Custom SLA & Dedicated Team',
    idealFor: 'Organizations operating mission-critical systems with strict security, compliance, and uptime needs.',
    features: [
      'Enterprise-grade architecture & integrations',
      'Security audits & compliance readiness',
      'Dedicated engineering & operations contact',
      '24/7 monitoring, SLA & custom contracts',
    ],
    ctaLabel: 'Schedule Executive Consultation',
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'Do we own 100% of the code and intellectual property?',
    answer:
      'Yes. All custom software, websites, AI integrations, and scripts built for your project are delivered directly to your repositories with full ownership and zero proprietary lock-in.',
  },
  {
    question: 'Can we start with a small proof-of-concept before committing to a larger build?',
    answer:
      'Yes. Every service line offers an entry Starter tier (for example, $5+ for a starter landing page or $99+ for a focused AI/software proof-of-concept) so you can validate engineering quality and ROI first.',
  },
  {
    question: 'What is the difference between individual services and DEEPBYTO for Business?',
    answer:
      'Individual services are ideal for specific, scoped projects—like launching a website, building an app, or running a security audit. DEEPBYTO for Business is structured for companies seeking an ongoing technical partner with SLA coverage, multi-system architecture, and dedicated retainers.',
  },
  {
    question: 'How quickly do you respond to consultation requests?',
    answer:
      'We review and respond to all official enquiries sent via our consultation workflow or deepbyto@gmail.com, starting with a clear discovery review of your goals and constraints.',
  },
];
