import { NavItem, ProcessStep, Feature, ServiceColumn, EngagementOption, DetailedServiceContent, WorkProject, Symptom, Contraindication, MarketBrand } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/', isExternal: false },
  { label: 'What We Do', href: '/#roles', isExternal: true },
  { label: 'Our Work', href: '/#work', isExternal: true },
  { label: 'How We Work', href: '/#how-we-work', isExternal: true },
  { label: 'Engagement', href: '/#engagement', isExternal: true },
  { label: 'Contact', href: '/#contact', isExternal: true },
];

export const HERO_CONTENT = {
  title: "Your CTO, product team, and growth partner—from day one.",
  subtitle: "Product strategy, engineering, automation, and capital readiness—in one embedded team.",
  cta: "Let’s shape what’s next"
};

export const ABOUT_CONTENT = {
  title: "Your product studio",
  description: "Building a startup asks a lot of you. We bring together former founders, CTOs, and product engineers to help turn an early idea into a product you can grow with. From the first decision to the first launch, we work alongside you.",
  tagline: "Your vision, brought to life together."
};

/**
 * Clinical frame, part one.
 *
 * `complaint` is what the founder actually experiences — second person,
 * specific, and true. `cause` is the mechanism underneath it. Symptoms must
 * stay experiential; the moment they become arguments, the frame collapses
 * into a quiz.
 */
export const SYMPTOMS_CONTENT = {
  eyebrow: "Common challenges",
  title: "Does any of this feel familiar?",
  subtitle: "These are common moments for founders navigating an early product. A clearer path is possible."
};

export const SYMPTOMS: Symptom[] = [
  {
    complaint: "It is hard to see how the product is really progressing.",
    cause: "Without shared ownership and a clear baseline, progress can be difficult to measure beyond status updates."
  },
  {
    complaint: "New features are taking more effort than expected.",
    cause: "Early shortcuts can gradually add complexity, making each new step feel heavier over time."
  },
  {
    complaint: "The build is moving forward, but it no longer feels quite right.",
    cause: "A brief is only a starting point. The strongest products make room for thoughtful questions as the work takes shape."
  },
  {
    complaint: "You are investing before you have enough evidence to feel confident.",
    cause: "Building an in-house team takes time and commitment before there is a product to test with customers or share with investors."
  }
];

/**
 * Clinical frame, part two: CONTRAINDICATIONS.
 *
 * Rendered as a boxed warning. This is the section that does the persuading —
 * nobody reads a drug label's exclusions and feels they are being sold to.
 */
export const CONTRA_CONTENT = {
  eyebrow: "A good fit",
  title: "When we may not be the right partner",
  footnote: "An early conversation helps us both decide whether there is a useful way to work together. If there is a better path for you, we’ll be candid about it."
};

export const CONTRAINDICATIONS: Contraindication[] = [
  {
    condition: "You already have a technical co-founder",
    advice: "If your team already has strong technical leadership, an internal hire or specialist support may be a better fit than a product-studio partnership."
  },
  {
    condition: "You want a spec executed exactly as written",
    advice: "Our process is most valuable when there is room to explore priorities together. If every detail is already settled, a delivery-focused team may serve you better."
  },
  {
    condition: "You need seats inside your process",
    advice: "We work as a focused team around a shared outcome. For embedded staff augmentation, a different model is likely to be more useful."
  },
  {
    condition: "You are still looking for the idea",
    advice: "We can help test and shape a promising direction. If you are still exploring possibilities, an idea-discovery phase may be the best place to begin."
  }
];

export const WORK_CONTENT = {
  eyebrow: "Selected work",
  title: "Products and platforms we’ve helped bring to market",
  subtitle: "From founder-led products to multi-brand commerce, each engagement began with a different challenge and a shared ambition to make progress.",
  footnote: "A selection of work across wellness, hiring, travel, and direct-to-consumer commerce."
};

export const WORK_PROJECTS: WorkProject[] = [
  {
    name: "mHealth.ai",
    sector: "Corporate Wellness",
    headline: "A wellness platform designed for the needs of modern organisations.",
    origin: "We helped shape the scope and build a platform that could meet the expectations of corporate buyers and their teams.",
    contribution: [
      "Stepathon challenges, teleconsultation, nutrition and mindfulness programmes",
      "A rewards economy and challenge-based incentives",
      "Closed communities for CXO and HR members",
      "Employer-facing analytics, plus iOS and Android apps"
    ],
    status: "Live, serving corporate clients",
    url: "https://mhealth.ai/"
  },
  {
    name: "NutriExpert App",
    sector: "B2B Quick Commerce",
    headline: "A B2B quick-commerce app built for faster, more dependable supply.",
    origin: "We helped bring NutriExpert’s mobile product to market, creating a practical ordering experience for businesses that need products where and when they need them.",
    contribution: [
      "A mobile-first ordering flow for B2B customers",
      "Quick-commerce journeys designed around speed and repeat use",
      "A scalable foundation for operations, inventory, and growth"
    ],
    status: "Live on iOS and Android",
    links: [
      { label: "App Store", url: "https://apps.apple.com/in/app/nutriexpert-app/id6778356737" },
      { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.nutriexpert&pcampaignid=web_share" }
    ]
  },
  {
    name: "Bizyl",
    sector: "HR Tech",
    headline: "Helping hiring teams look beyond keywords and better understand ability.",
    origin: "We worked from an early idea to define a focused, practical product direction.",
    contribution: [
      "A skill matrix converting every CV and job description into one shared structure — weighted categories, core skills, atomic sub-skills",
      "Applicant tracking built on skill hierarchy matching rather than keyword search",
      "External job-board integration with AI-assisted scraping",
      "Automated first-pass screening and structured candidate feedback"
    ],
    status: "Live and in market",
    url: "https://www.bizyl.com/"
  },
  {
    name: "Hoppity",
    sector: "Travel",
    headline: "Curated travel experiences, made easier to discover and plan.",
    origin: "We created a travel-guide experience that helps people explore thoughtfully curated trips and offbeat itineraries across India.",
    contribution: [
      "A focused travel discovery experience",
      "Curated itinerary and experience browsing",
      "A flexible foundation for growing travel content",
      "A simple journey from inspiration to enquiry"
    ],
    status: "Live and in market",
    url: "https://www.hoppity.in/"
  },
  {
    name: "D2C Commerce Platform",
    sector: "Retail & Commerce",
    headline: "A flexible commerce foundation for distinct consumer brands.",
    origin: "We created D2C shopping platforms that give each brand its own expression while supporting the essentials of a modern online store.",
    contribution: [
      "Brand-led storefronts for Supplemart, Otakukulture, NutriExpert, Lucien Bags, and Cherish Jewels",
      "Product discovery and collection journeys",
      "Mobile-first shopping and checkout experiences",
      "A reusable platform foundation for ongoing growth"
    ],
    status: "Live across five D2C brands",
    links: [
      { label: "Supplemart", url: "https://supplemart.in/" },
      { label: "Otakukulture", url: "https://otakukulture.in/" },
      { label: "NutriExpert", url: "https://nutriexpert.in/" },
      { label: "Lucien Bags", url: "https://lucienbags.com/" },
      { label: "Cherish Jewels", url: "https://cherishjewels.in/" }
    ]
  },
  {
    name: "Sarya",
    sector: "Travel",
    headline: "A product with potential that needed a steadier path to launch.",
    origin: "We joined partway through the journey to simplify the infrastructure, reduce technical complexity, and help the team move forward with confidence.",
    contribution: [
      "Re-architected to reduce infrastructure spend",
      "Addressed technical debt that was slowing delivery",
      "Reinforced and re-scoped the product direction",
      "Took over deployment and uptime"
    ],
    status: "Reworked and relaunched"
  }
];

export const MARKET_BRANDS: MarketBrand[] = [
  { name: 'mHealth.ai', sector: 'Corporate Wellness', url: 'https://mhealth.ai/', logo: 'https://mhealth.ai/favicon.ico', mark: 'm' },
  { name: 'Bizyl', sector: 'HR Tech', url: 'https://www.bizyl.com/', logo: 'https://www.bizyl.com/favicon.ico', mark: 'B' },
  { name: 'Hoppity', sector: 'Travel', url: 'https://www.hoppity.in/', logo: '/brands/hoppity.png', mark: 'H' },
  { name: 'Supplemart', sector: 'D2C Commerce', url: 'https://supplemart.in/', logo: '/brands/supplemart.avif', mark: 'S' },
  { name: 'Otakukulture', sector: 'D2C Commerce', url: 'https://otakukulture.in/', logo: '/brands/otakukulture.avif', mark: 'O' },
  { name: 'NutriExpert', sector: 'D2C Commerce', url: 'https://nutriexpert.in/', logo: '/brands/nutriexpert.avif', mark: 'N' },
  { name: 'Lucien Bags', sector: 'D2C Commerce', url: 'https://lucienbags.com/', logo: '/brands/lucien-bags.avif', mark: 'L' },
  { name: 'Cherish Jewels', sector: 'D2C Commerce', url: 'https://cherishjewels.in/', logo: '/brands/cherish-jewels.webp', mark: 'C' },
];

export const SERVICES: ServiceColumn[] = [
  {
    id: 'strategy',
    title: "Strategy",
    description: "We help you clarify your idea, focus your MVP, and plan a practical technical path to market.",
    details: ["Product Discovery", "Technical Feasibility", "Roadmapping"]
  },
  {
    id: 'design',
    title: "Design",
    description: "Human-centred design that makes your product easier to understand and use. We prototype early to learn before development begins.",
    details: ["UI/UX Design", "Prototyping", "User Testing"]
  },
  {
    id: 'development',
    title: "Development",
    description: "Thoughtful engineering for scalable, secure applications, built with modern technology and your next stage in mind.",
    details: ["Web & Mobile Apps", "MVP Development", "Scalable Architecture"]
  },
  {
    id: 'funding',
    title: "Fundraising",
    description: "Capital readiness and relevant introductions through trusted partners—grounded in the product, traction, and stage you are actually at.",
    details: ["Funding-Source Mapping", "Pitch & Narrative Support", "Relevant Partner Introductions"]
  }
];

export const DETAILED_SERVICES: Record<string, DetailedServiceContent> = {
  strategy: {
    id: 'strategy',
    title: 'Product Strategy',
    heroTitle: 'Build The Right Thing',
    heroSubtitle: 'Don’t spend months building a product nobody wants. We validate your assumptions first.',
    intro: 'Our strategy phase is designed to de-risk your investment. We act as your fractional CTO and Product Manager to align technology with business goals.',
    offerings: [
      { title: 'Discovery Workshops', description: 'Intensive sessions to map out user journeys, value propositions, and core feature sets.' },
      { title: 'Technical Feasibility', description: 'Assessing the right tech stack, third-party integrations, and architecture to ensure scalability.' },
      { title: 'MVP Roadmapping', description: 'Defining the absolute minimum set of features needed to launch and gather feedback.' },
      { title: 'Competitor Analysis', description: 'Understanding the market landscape to identify technical opportunities and gaps.' }
    ],
    deliverables: [
      'Product Requirements Document (PRD)',
      'Technical Architecture Diagram',
      'Feature Prioritization Matrix',
      'Development Roadmap & Timeline'
    ],
    cta: 'Discuss Your Strategy'
  },
  design: {
    id: 'design',
    title: 'Product Design',
    heroTitle: 'Design That Converts',
    heroSubtitle: 'We craft intuitive, beautiful interfaces that turn visitors into loyal users.',
    intro: 'Great technology fails without great usability. Our design process focuses on clarity, efficiency, and emotional connection.',
    offerings: [
      { title: 'User Experience (UX)', description: 'Wireframing and user flows that ensure a seamless journey through your application.' },
      { title: 'User Interface (UI)', description: 'High-fidelity visual design that aligns with your brand identity and appeals to your target market.' },
      { title: 'Interactive Prototyping', description: 'Clickable prototypes that simulate the final product, allowing for early user testing and investor demos.' },
      { title: 'Design Systems', description: 'Creating a library of reusable components to speed up development and ensure consistency.' }
    ],
    deliverables: [
      'High-Fidelity Figma Files',
      'Clickable Prototype',
      'Style Guide & Asset Library',
      'User Flow Diagrams'
    ],
    cta: 'See Our Designs'
  },
  development: {
    id: 'development',
    title: 'Engineering',
    heroTitle: 'Scalable Engineering',
    heroSubtitle: 'Robust, secure, and scalable code built by senior engineers who understand startups.',
    intro: 'We don’t just write code; we architect systems. We focus on speed-to-market without accumulating crippling technical debt.',
    offerings: [
      { title: 'Web Application Development', description: 'Full-stack development using modern frameworks like React, Next.js, Node.js, and Python.' },
      { title: 'Mobile App Development', description: 'Cross-platform solutions (React Native, Flutter) to reach iOS and Android users simultaneously.' },
      { title: 'API Development', description: 'Building secure, documented, and scalable APIs for internal use or third-party integrations.' },
      { title: 'Cloud Infrastructure', description: 'Setting up AWS/GCP/Azure environments with CI/CD pipelines for automated deployment.' }
    ],
    deliverables: [
      'Production-Ready Codebase',
      'API Documentation',
      'CI/CD Pipeline Setup',
      'Post-Launch Bug Support'
    ],
    cta: 'Start Coding'
  },
  funding: {
    id: 'funding',
    title: 'Fundraising',
    heroTitle: 'Get Funded',
    heroSubtitle: 'Build the case before you raise the round.',
    intro: 'We help founders become fundable before fundraising starts: clarify the product story, prepare the technical narrative, and identify relevant capital sources. When there is genuine fit, we make thoughtful introductions through the partner network we have built over time.',
    offerings: [
      { title: 'Funding-Source Mapping', description: 'Identifying funding sources and partners that match the stage, sector, and shape of your business.' },
      { title: 'Pitch Deck & Narrative Refinement', description: 'Sharpening the product, technical story, numbers, and ask for real investor conversations.' },
      { title: 'Fundraising Strategy', description: 'Round sizing, timing, and target list built around your actual traction, not a generic playbook.' },
      { title: 'Relevant Partner Introductions', description: 'Thoughtful introductions to founders, operators, and funds when the opportunity and timing genuinely align.' }
    ],
    deliverables: [
      'Refined Pitch Deck',
      'Investor Target List',
      'Warm Introductions',
      'Fundraising Narrative Doc'
    ],
    cta: 'Talk To Us'
  }
};

export const PROCESS_STEPS: ProcessStep[] = [
  { number: "01", title: "Discover", description: "We learn about your business, customers, and goals, then define a focused MVP and a clear way forward." },
  { number: "02", title: "Design", description: "We create detailed prototypes so you can see, discuss, and refine the product before development begins." },
  { number: "03", title: "Build", description: "We work in steady, collaborative sprints, sharing progress often and learning from real users along the way." },
  { number: "04", title: "Launch", description: "We take care of deployment and infrastructure, then support a thoughtful handover when you are ready to grow in-house." },
];

/**
 * Written as disclosure, not as an offer. Subtitles state the CONDITION under
 * which each model applies rather than recommending one ("Best for...").
 */
export const ENGAGEMENT_CONTENT = {
  eyebrow: "Ways to work together",
  title: "Flexible engagement models",
  subtitle: "In every model, you own the code, IP, and designs from day one."
};

export const ENGAGEMENT_MODELS: EngagementOption[] = [
  {
    title: "Fixed Scope",
    subtitle: "For a clearly defined project",
    features: ["Defined Deliverables", "Fixed Budget", "4-8 Week Timeline", "Clear Roadmap"]
  },
  {
    title: "Retainer",
    subtitle: "For ongoing product work",
    features: ["Dedicated Team", "Monthly Fee", "Continuous Iteration", "Scale as needed"]
  },
  {
    title: "Co-Build",
    subtitle: "For select long-term partnerships",
    features: ["Reduced cash, in exchange for a stake in the outcome", "Long-term Commitment", "CTO-as-a-Service"]
  }
];

export const WHY_US: Feature[] = [
  {
    title: "Founder perspective",
    description: "Having built companies ourselves, we understand the care and trade-offs behind every early decision."
  },
  {
    title: "Thoughtful momentum",
    description: "We share progress regularly, helping you learn from real users and make informed decisions as the product evolves."
  },
  {
    title: "Focused by design",
    description: "We prioritise the features that create the most value, keeping the product clear and purposeful."
  },
  {
    title: "Clear ownership",
    description: "You own the code, IP, and designs from day one."
  }
];

export const CONTACT_INFO = {
  email: "hello@prodxstudio.com",
  subtitle: "Have an idea in motion? We’d love to hear about it."
};
