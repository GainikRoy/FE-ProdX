import { NavItem, ProcessStep, Feature, ServiceColumn, EngagementOption, MarketStat, DetailedServiceContent, WorkProject, Symptom, Contraindication } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/', isExternal: false },
  { label: 'Symptoms', href: '/#symptoms', isExternal: true },
  { label: 'Treatment', href: '/#process', isExternal: true },
  { label: 'Evidence', href: '/#work', isExternal: true },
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

/**
 * Clinical frame, part one: SYMPTOMS.
 *
 * `complaint` is what the founder actually experiences — second person,
 * specific, and true. `cause` is the mechanism underneath it. Symptoms must
 * stay experiential; the moment they become arguments, the frame collapses
 * into a quiz.
 */
export const SYMPTOMS_CONTENT = {
  eyebrow: "Symptoms",
  title: "Recognise any of these?",
  subtitle: "Four complaints we hear from founders in the first ten minutes of a call. Each one has a cause that isn't your fault."
};

export const SYMPTOMS: Symptom[] = [
  {
    complaint: "You cannot tell whether you are behind.",
    cause: "Nobody on the project is accountable for the outcome, so there is no honest baseline to measure against — only status updates."
  },
  {
    complaint: "Every new feature takes longer than the last one.",
    cause: "Technical debt compounding. Shortcuts don't announce themselves; they show up as a slope you only notice months in."
  },
  {
    complaint: "You get exactly what you asked for, and it isn't right.",
    cause: "Agencies are paid to agree. The commercial model rewards building the brief, and pushing back on scope costs them money."
  },
  {
    complaint: "The bill arrives before the proof does.",
    cause: "A full-time technical team is expensive and slow to hire. Salary and equity are spent long before there is anything to show an investor."
  }
];

/**
 * Clinical frame, part two: CONTRAINDICATIONS.
 *
 * Rendered as a boxed warning. This is the section that does the persuading —
 * nobody reads a drug label's exclusions and feels they are being sold to.
 */
export const CONTRA_CONTENT = {
  eyebrow: "Contraindications",
  title: "Do not take if",
  footnote: "If you are in one of these four, we will say so on the first call. The first call is where we both find out."
};

export const CONTRAINDICATIONS: Contraindication[] = [
  {
    condition: "You already have a technical co-founder",
    advice: "If someone on your team owns the architecture and loses sleep over it, you need hands, not a partner. Hire engineers directly — it is cheaper."
  },
  {
    condition: "You want a spec executed exactly as written",
    advice: "We push back on scope, and that argument is most of the value. If the plan is genuinely settled, you are paying us for friction you do not want."
  },
  {
    condition: "You need seats inside your process",
    advice: "We work as a team against an outcome. Staff augmentation into an existing engineering org is not what we are built for."
  },
  {
    condition: "You are still looking for the idea",
    advice: "We can sharpen a conviction, cut it down and make it real. We cannot supply one."
  }
];

/** Retained for the diagnosis copy referenced elsewhere. */
export const PROBLEM_POINTS = SYMPTOMS.map((s) => s.cause);

export const WORK_CONTENT = {
  eyebrow: "Evidence",
  title: "Three case outcomes",
  subtitle: "One full course, one acute intervention, one long-term result. Every product below is running in the market today.",
  footnote: "Alongside builds in hospitality, retail, travel and local commerce."
};

export const WORK_PROJECTS: WorkProject[] = [
  {
    name: "Bizyl",
    sector: "HR Tech",
    headline: "Hiring tools match words. The founder wanted to match ability.",
    origin: "Arrived as an idea. We interrogated the premise, cut the scope, and structured it into something buildable.",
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
    name: "Sarya",
    sector: "Travel",
    headline: "It didn't need building. It needed saving.",
    origin: "Inherited partway to launch — running on infrastructure the business couldn't afford, carrying debt the team couldn't clear.",
    contribution: [
      "Re-architected to cut infrastructure spend",
      "Paid down the technical debt blocking delivery",
      "Reinforced and re-scoped the product direction",
      "Took over deployment and uptime"
    ],
    status: "Rescued and rebuilt",
    url: "https://sarya.app/"
  },
  {
    name: "mHealth.ai",
    sector: "Corporate Wellness",
    headline: "A wellness idea that had to survive enterprise procurement.",
    origin: "Arrived as an idea. We shaped the scope and built toward a platform that corporate buyers would actually adopt.",
    contribution: [
      "Stepathon challenges, teleconsultation, nutrition and mindfulness programmes",
      "A rewards economy and challenge-based incentives",
      "Closed communities for CXO and HR members",
      "Employer-facing analytics, plus iOS and Android apps"
    ],
    status: "Live, serving corporate clients",
    url: "https://mhealth.ai/"
  }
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
  { number: "01", title: "Discovery", description: "We deep dive into your business model and your users, define the leanest possible MVP — and decide whether there is a build worth doing." },
  { number: "02", title: "Design", description: "We create high-fidelity prototypes. You see exactly what we're building before we build it." },
  { number: "03", title: "Build", description: "Agile development sprints. We ship features weekly so you can test with real users immediately." },
  { number: "04", title: "Launch", description: "We handle deployment, infrastructure, and hand-off. We support you until you're ready to hire in-house." },
];

/**
 * Written as disclosure, not as an offer. Subtitles state the CONDITION under
 * which each model applies rather than recommending one ("Best for...").
 */
export const ENGAGEMENT_CONTENT = {
  eyebrow: "Dosage",
  title: "Three ways to pay us",
  subtitle: "You own the code, the IP and the designs from day one — in every model."
};

export const ENGAGEMENT_MODELS: EngagementOption[] = [
  {
    title: "Fixed Scope",
    subtitle: "When the build is defined",
    features: ["Defined Deliverables", "Fixed Budget", "4-8 Week Timeline", "Clear Roadmap"]
  },
  {
    title: "Retainer",
    subtitle: "When the work is ongoing",
    features: ["Dedicated Team", "Monthly Fee", "Continuous Iteration", "Scale as needed"]
  },
  {
    title: "Co-Build",
    subtitle: "Offered, not applied for",
    features: ["Reduced cash, in exchange for a stake in the outcome", "Long-term Commitment", "CTO-as-a-Service"]
  }
];

export const WHY_US: Feature[] = [
  {
    title: "Founder Mindset",
    description: "We've founded companies. We treat your money like it's ours."
  },
  {
    title: "Speed to Market",
    description: "We ship weekly from the first sprint, so you are testing against real users while a hire would still be on notice period."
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

/**
 * Unsourced market statistics were removed — "90% failure rate without a tech
 * partner" and similar are unverifiable and read as marketing. Replaced with
 * facts about our own work, which we can stand behind.
 *
 * Note: the Market component is not currently rendered on the homepage.
 */
export const MARKET_STATS: MarketStat[] = [
  { label: "Products Shipped", value: "8", sub: "Idea To Live Software" },
  { label: "Still Running", value: "100%", sub: "Deployment & Uptime" },
  { label: "Sectors", value: "7", sub: "One Method" },
  { label: "You Own", value: "Day 1", sub: "Code, IP & Designs" }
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