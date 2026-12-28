import type { NavItem, DetailedServiceContent, WorkProject, MarketBrand } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Where We Enter', href: '/#where-we-enter' },
  { label: 'What We Do', href: '/#roles' },
  { label: 'Our Work', href: '/#work' },
  { label: 'How We Work', href: '/#how-we-work' },
  { label: 'Engagement', href: '/#engagement' },
  { label: 'Contact', href: '/#contact' },
];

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

export const DETAILED_SERVICES: Record<string, DetailedServiceContent> = {
  strategy: {
    id: 'strategy',
    title: 'Product Strategy',
    heroTitle: 'Fractional CTO Services for Startups',
    heroSubtitle: 'Get senior technical leadership and a clear product roadmap before you spend months building the wrong thing.',
    intro: 'We act as your fractional CTO and product manager, connecting technology decisions to business goals. Together we test the assumptions behind your product, choose a sensible architecture, and define what to build first, so you commit your budget with fewer unknowns.',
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
    heroTitle: 'Startup Product Design & MVP Prototyping',
    heroSubtitle: 'Turn an early idea into a product people can click through, understand, and test before you pay to build it.',
    intro: 'Good technology fails when people cannot work out how to use it. We design the journeys, screens, and prototype for your startup product, then prepare a focused MVP scope that engineers can build from.',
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
    cta: 'Discuss Your Product Design'
  },
  development: {
    id: 'development',
    title: 'Engineering',
    heroTitle: 'MVP & Software Development for Startups',
    heroSubtitle: 'Launch a focused first version with senior engineers who understand startups, then keep building on the same foundation.',
    intro: 'We design and build web apps, mobile apps, APIs, and cloud infrastructure for startups. The aim is to reach real customers quickly without creating technical debt that blocks the next stage.',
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
    cta: 'Scope Your MVP'
  },
  funding: {
    id: 'funding',
    title: 'Fundraising',
    heroTitle: 'Fundraising Readiness & Technical Diligence',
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
      'Relevant Introductions, Where There Is Genuine Fit',
      'Fundraising Narrative Doc'
    ],
    cta: 'Talk To Us'
  }
};

export const CONTACT_INFO = {
  email: "hello@prodxstudio.com",
  subtitle: "Have an idea in motion? We’d love to hear about it."
};
