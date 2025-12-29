import { NavItem, ProcessStep, Feature, ServiceColumn, EngagementOption, MarketStat, DetailedServiceContent } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/', isExternal: false },
  { label: 'About', href: '/#about', isExternal: true },
  { label: 'Process', href: '/#process', isExternal: true },
  { label: 'Engagement', href: '/#engagement', isExternal: true },
  { label: 'Contact', href: '/#contact', isExternal: true },
];

export const HERO_CONTENT = {
  title: "We Build Tech For Startups",
  subtitle: "ProdXStudio is your fractional product team. We partner with founders to validate, build, and launch MVPs without the overhead.",
  cta: "Start Building"
};

export const ABOUT_CONTENT = {
  title: "The Product Studio",
  description: "Building a startup is hard. Building the tech shouldn't be. We are a team of ex-founders, CTOs, and product engineers who act as your technical co-founder. We don't just write code; we build businesses.",
  tagline: "Your Vision. Our Execution."
};

export const PROBLEM_POINTS = [
  "Hiring a full-time CTO and team is expensive and slow.",
  "Freelancers lack ownership and often ghost mid-project.",
  "Agencies build what you ask for, not what you need.",
  "Technical debt kills startups before they scale."
];

export const SERVICES: ServiceColumn[] = [
  {
    id: 'strategy',
    title: "Strategy",
    description: "We help you refine your idea, define your MVP scope, and plan your go-to-market technical strategy.",
    details: ["Product Discovery", "Technical Feasibility", "Roadmapping"]
  },
  {
    id: 'design',
    title: "Design",
    description: "User-centric design that converts. We build prototypes to validate assumptions before writing a single line of code.",
    details: ["UI/UX Design", "Prototyping", "User Testing"]
  },
  {
    id: 'development',
    title: "Development",
    description: "High-velocity engineering. We build scalable, secure, and robust applications using modern tech stacks.",
    details: ["Web & Mobile Apps", "MVP Development", "Scalable Architecture"]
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
  }
};

export const PROCESS_STEPS: ProcessStep[] = [
  { number: "01", title: "Discovery", description: "We deep dive into your business model, understand your users, and define the leanest possible MVP." },
  { number: "02", title: "Design", description: "We create high-fidelity prototypes. You see exactly what we're building before we build it." },
  { number: "03", title: "Build", description: "Agile development sprints. We ship features weekly so you can test with real users immediately." },
  { number: "04", title: "Launch", description: "We handle deployment, infrastructure, and hand-off. We support you until you're ready to hire in-house." },
];

export const ENGAGEMENT_MODELS: EngagementOption[] = [
  {
    title: "Fixed Scope",
    subtitle: "Best for MVPs",
    features: ["Defined Deliverables", "Fixed Budget", "4-8 Week Timeline", "Clear Roadmap"]
  },
  {
    title: "Retainer",
    subtitle: "Best for Growth",
    features: ["Dedicated Team", "Monthly Fee", "Continuous Iteration", "Scale as needed"]
  },
  {
    title: "Co-Build",
    subtitle: "Select Startups",
    features: ["Reduced Cash Component", "Equity Partnership", "Long-term Commitment", "CTO-as-a-Service"]
  }
];

export const WHY_US: Feature[] = [
  {
    title: "Founder Mindset",
    description: "We've founded companies. We treat your money like it's ours."
  },
  {
    title: "Speed to Market",
    description: "Our frameworks and expertise allow us to ship 3x faster than traditional hiring."
  },
  {
    title: "No Bloat",
    description: "We focus on the features that matter. No over-engineering."
  },
  {
    title: "Transparent",
    description: "You own the code, the IP, and the designs from Day 1."
  }
];

export const CONTACT_INFO = {
  email: "hello@prodxstudio.com",
  subtitle: "Ready to launch?"
};

export const MARKET_STATS: MarketStat[] = [
  { label: "Global Spending", value: "$4.4T", sub: "IT Spend" },
  { label: "Startups", value: "305M", sub: "Created Annually" },
  { label: "Outsourcing", value: "66%", sub: "Of Startups Outsource" },
  { label: "Failure Rate", value: "90%", sub: "Without Tech Partner" }
];

export const BUSINESS_MODEL: Feature[] = [
  {
    title: "Direct Partnership",
    description: "We work directly with founders, eliminating middle-management bloat and ensuring pure technical execution."
  },
  {
    title: "Value-Based Pricing",
    description: "Our pricing reflects the value we deliver in speed and quality, not just hours logged on a timesheet."
  },
  {
    title: "Success Aligned",
    description: "Our goal is your successful launch. We structure our engagement to prioritize shipping working software."
  }
];