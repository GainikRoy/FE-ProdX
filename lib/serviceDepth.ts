import type { ServiceDepth } from '../types';

/**
 * Longer-form copy for /service/[id]. Every claim about ProdX here should trace
 * back to WORK_PROJECTS, ENGAGEMENT_MODELS, or the offerings in constants.ts.
 * Do not add prices, timelines, or results that have not been confirmed.
 */
export const SERVICE_DEPTH: Record<string, ServiceDepth> = {
  strategy: {
    offeringsTitle: 'What our fractional CTO services include',
    fit: {
      title: 'When a startup needs a fractional CTO',
      items: [
        { title: 'You have no technical co-founder', text: 'You know the customer and the market, but nobody on the team can judge an architecture, an estimate, or a technical hire.' },
        { title: 'You are about to commission a build', text: 'You want the scope, priorities, and technical risks understood before you commit money to an agency, freelancers, or a first engineering team.' },
        { title: 'Your product has outgrown its first version', text: 'Releases are slowing down, infrastructure costs are hard to explain, and every new feature seems to disturb an old one.' },
      ],
    },
    guide: {
      title: 'Fractional CTO, full-time CTO, or technical co-founder?',
      intro: 'All three can own technical direction. The right choice depends on your stage, how much leadership work there is, and what you can commit.',
      items: [
        { title: 'Fractional CTO', text: 'Part-time senior leadership for architecture, roadmap, hiring, and vendor decisions. It suits startups that need experienced judgement now but do not yet have a full-time role to fill.' },
        { title: 'Full-time CTO', text: 'A dedicated executive who builds and manages the engineering organisation. It makes sense once technology leadership is a daily job and the company can support a senior salary.' },
        { title: 'Technical co-founder', text: 'A long-term partner who shares the risk and holds meaningful equity. The fit has to be right on more than skills, so it is rarely a quick answer to an urgent product problem.' },
      ],
    },
    process: {
      title: 'How the engagement works',
      steps: [
        { title: 'Understand the business', text: 'We start with your customers, commercial model, constraints, and whatever already exists: an idea, a prototype, or a live codebase.' },
        { title: 'Test the assumptions', text: 'We separate what is known from what is hoped, then look at feasibility, integrations, and the riskiest parts of the product.' },
        { title: 'Decide what to build first', text: 'Features are prioritised into a focused MVP or next release, with clear reasons for what is left out.' },
        { title: 'Set the technical direction', text: 'You get an architecture, a roadmap, and requirements that a delivery team can work from.' },
        { title: 'Stay involved where useful', text: 'We can continue as your embedded CTO and product team, or hand the plan to the team you already have.' },
      ],
    },
    proof: {
      title: 'Technical leadership in practice: Sarya',
      text: 'Sarya, a travel product, came to us partway through its journey. We re-architected it to reduce infrastructure spend, addressed the technical debt slowing delivery, re-scoped the product direction, and took over deployment and uptime. The product was reworked and relaunched.',
    },
    faqs: [
      { question: 'What does a fractional CTO do for a startup?', answer: 'A fractional CTO provides senior technical leadership on a part-time basis. That usually covers product feasibility, architecture, technology choices, the development roadmap, engineering quality, and decisions about vendors or early hires.' },
      { question: 'How much does a fractional CTO cost?', answer: 'It depends on how much involvement you need, how complex the product is, and whether you want leadership alone or a delivery team as well. A defined project such as discovery or an architecture review is scoped differently from ongoing ownership. Tell us your stage and we will suggest the smallest engagement that solves the problem.' },
      { question: 'Can you work with our existing developers or agency?', answer: 'Yes. We can review the current product, set technical direction, and give your team a clear roadmap. If the existing setup is working, we will say so rather than recommend a rebuild.' },
      { question: 'Do we need a finished idea before we talk?', answer: 'No. A clear problem and a customer you understand are enough to begin. Discovery is there to test the direction and turn it into a scope that can be built.' },
      { question: 'What do we own at the end?', answer: 'You own the code, IP, and designs from day one. For a strategy engagement, that includes the product requirements, architecture diagram, feature priorities, and roadmap.' },
    ],
    related: [
      { label: 'Startup product design and MVP prototyping', href: '/service/design' },
      { label: 'MVP and startup software development', href: '/service/development' },
    ],
  },
  design: {
    offeringsTitle: 'Our startup product design services',
    fit: {
      title: 'When to start with product design',
      items: [
        { title: 'You need to explain the idea', text: 'Customers, investors, and developers each picture something different. A clickable prototype gives everyone the same product to react to.' },
        { title: 'You are preparing to build an MVP', text: 'You want to settle the main journeys and remove unnecessary screens while changes still happen in a design file, not in code.' },
        { title: 'People struggle with the current product', text: 'Users drop out, ask the same questions, or need a demo to get started. The journey needs work before more features are added.' },
      ],
    },
    guide: {
      title: 'Wireframe, prototype, or MVP: which do you need?',
      intro: 'These terms are often used interchangeably, but each one answers a different question. Choosing the right one keeps early spending in proportion to what you know.',
      items: [
        { title: 'Wireframe', text: 'A simple layout of screens and steps. Use it to agree on structure and content before anyone discusses colours or branding.' },
        { title: 'Clickable prototype', text: 'A realistic simulation with no working software behind it. Use it to test whether people understand the product, or to show it to investors.' },
        { title: 'MVP', text: 'The smallest working product that real customers can use. Use it to learn whether people will adopt, return to, and pay for what you offer.' },
      ],
    },
    process: {
      title: 'From early idea to MVP prototype',
      steps: [
        { title: 'Frame the problem', text: 'We define who the product is for, what they are trying to do, and which business result the design needs to support.' },
        { title: 'Map the user journeys', text: 'User flows show each step, decision, and edge case, so missing requirements appear early.' },
        { title: 'Wireframe the key screens', text: 'We work out structure and priority with you in low-fidelity layouts that are quick to change.' },
        { title: 'Prototype and test', text: 'A clickable prototype lets you put the product in front of users, collect reactions, and refine it before development.' },
        { title: 'Prepare for engineering', text: 'High-fidelity screens, reusable components, and a style guide give developers a clear reference to build from.' },
      ],
    },
    proof: {
      title: 'Product design in practice: Hoppity',
      text: 'Hoppity helps travellers explore curated trips and offbeat itineraries across India. We shaped a focused discovery experience, clear itinerary browsing, and a simple path from inspiration to enquiry, on a foundation that can grow with its travel content. The product is live and in market.',
      url: 'https://www.hoppity.in/',
      urlLabel: 'Visit Hoppity',
    },
    faqs: [
      { question: 'What is MVP prototyping?', answer: 'MVP prototyping means designing a clickable version of your first release before it is developed. It shows the main journeys and screens, so you can test the concept, agree on scope, and spot problems while they are inexpensive to change.' },
      { question: 'How much does startup product design cost?', answer: 'The main factors are the number of user types and journeys, whether you need web, mobile, or both, how much research and testing is involved, and whether a brand or design system already exists. We agree the scope with you before design work begins.' },
      { question: 'Can we show the prototype to investors?', answer: 'Yes. A clickable prototype can make a product much easier to understand in a pitch. It should be presented as a prototype, not as working software, and it is strongest alongside evidence from real users.' },
      { question: 'Can you redesign an existing product?', answer: 'Yes. We review the current journeys, identify where people get stuck, and prioritise improvements. This does not always require redesigning every screen.' },
      { question: 'Do you also build what you design?', answer: 'Yes. Our design and engineering teams work together, so the prototype can move into development with the same people. You also own the design files and can take them to another team.' },
    ],
    related: [
      { label: 'Fractional CTO services for startups', href: '/service/strategy' },
      { label: 'MVP and startup software development', href: '/service/development' },
    ],
  },
  development: {
    offeringsTitle: 'MVP and software development services',
    fit: {
      title: 'Who our MVP development team is for',
      items: [
        { title: 'Founders building a first product', text: 'You need one accountable team to take a focused scope through design, development, and launch.' },
        { title: 'Startups moving beyond an MVP', text: 'The first version proved something useful. Now the architecture, infrastructure, and release process need to support more customers.' },
        { title: 'Teams with a stalled product', text: 'Technical debt or a difficult handover is blocking progress, and you need experienced engineers to stabilise the product and move it forward.' },
      ],
    },
    guide: {
      title: 'What affects MVP development cost?',
      intro: 'A price without a scope is a guess. These are the decisions that usually move an MVP budget up or down.',
      items: [
        { title: 'Number of journeys and user types', text: 'A product with customers, staff, and administrators is effectively several connected products. Starting with one core journey keeps the first release smaller.' },
        { title: 'Platforms', text: 'Web, iOS, and Android each add design, testing, and release work. Cross-platform tools can reduce the duplication when mobile apps are needed.' },
        { title: 'Integrations and data', text: 'Payments, job boards, inventory, or older systems bring outside limits and failure cases that have to be handled.' },
        { title: 'AI, security, and compliance', text: 'AI features need evaluation and running-cost controls. Sensitive data may add security and regulatory requirements from the first release.' },
      ],
    },
    process: {
      title: 'Our MVP development process',
      steps: [
        { title: 'Scope', text: 'We agree the customer, the core journey, the technical constraints, and what the first release needs to prove.' },
        { title: 'Prototype', text: 'Key flows are designed and tested before engineering begins, which reduces expensive changes later.' },
        { title: 'Build', text: 'We work in sprints and share progress often. Frontend, backend, infrastructure, and integrations are handled as one system.' },
        { title: 'Launch', text: 'We set up deployment, prepare the release, and take the product into real customer use.' },
        { title: 'Improve', text: 'Feedback and product data shape the next priorities. We can keep building with you or support a handover to your in-house team.' },
      ],
    },
    proof: {
      title: 'MVP development in practice: Bizyl',
      text: 'We worked with Bizyl from an early idea to a hiring product that is live and in market. It converts CVs and job descriptions into one shared skill structure, matches applicants on skills instead of keywords, connects to external job boards, and automates first-pass screening.',
      url: 'https://www.bizyl.com/',
      urlLabel: 'Visit Bizyl',
    },
    faqs: [
      { question: 'How long does it take to build an MVP?', answer: 'It depends on the number of user journeys, platforms, and integrations. A narrow web product takes far less time than a marketplace with several user types and mobile apps. We provide a roadmap and timeline once the scope is clear, and we will suggest what to leave out if time is the main constraint.' },
      { question: 'How much does MVP development cost in India?', answer: 'There is no reliable single figure, because scope, platforms, integrations, and team seniority all change the budget. Compare proposals on what is included, such as design, testing, infrastructure, and post-launch support, and not only on the total. We estimate after understanding your scope.' },
      { question: 'Which technologies do you use?', answer: 'We commonly work with React, Next.js, Node.js, and Python for web products, React Native and Flutter for mobile apps, and AWS, GCP, or Azure for infrastructure. The choice follows the product, your future team, and the cost of running it.' },
      { question: 'Can you take over an existing codebase?', answer: 'Yes. We begin by reviewing the code, infrastructure, and release process. From there we recommend whether to continue, refactor specific parts, or rebuild, and explain the reasons.' },
      { question: 'Who owns the code?', answer: 'You do. You own the code, IP, and designs from day one, whichever engagement model we use.' },
      { question: 'Do you work with startups outside India?', answer: 'Yes. ProdX is based in Gurugram and works with startups in India and internationally.' },
    ],
    related: [
      { label: 'Startup product design and MVP prototyping', href: '/service/design' },
      { label: 'Fundraising readiness and technical diligence', href: '/service/funding' },
    ],
  },
  funding: {
    offeringsTitle: 'How we help you prepare to raise',
    fit: {
      title: 'When to work on fundraising readiness',
      items: [
        { title: 'You plan to raise and want to prepare early', text: 'There is still time to fix weak points in the product, the roadmap, or the story before investors begin asking about them.' },
        { title: 'Your product is hard to explain', text: 'The technology is valuable, but the pitch does not yet connect it to customers, traction, and the reason for raising now.' },
        { title: 'Technical diligence is approaching', text: 'You need to organise the evidence, understand the gaps, and answer questions about architecture and engineering with confidence.' },
      ],
    },
    guide: {
      title: 'Technical due diligence checklist for startups',
      intro: 'The depth varies by investor and stage. These are the areas worth preparing before a technical review begins.',
      items: [
        { title: 'Architecture and scalability', text: 'A current architecture diagram, known limits, and a realistic view of what must change as usage grows.' },
        { title: 'Code quality and technical debt', text: 'How code is reviewed, tested, and released, plus an honest list of shortcuts and the plan to address them.' },
        { title: 'IP and open-source licences', text: 'Evidence that the company owns its code, including contractor agreements, and a record of third-party licences. Ask your lawyer to review this area.' },
        { title: 'Security and data', text: 'Who can access production, how customer data is protected and backed up, and how incidents are handled.' },
        { title: 'Team and roadmap', text: 'Who holds critical knowledge, which hires come next, and how the funding turns into product milestones.' },
        { title: 'Costs and metrics', text: 'Infrastructure spending, how it changes with growth, and product metrics that match the numbers in your deck.' },
      ],
    },
    process: {
      title: 'How we prepare you for investor conversations',
      steps: [
        { title: 'Review the starting point', text: 'We look at the product, traction, architecture, roadmap, and existing pitch materials.' },
        { title: 'Find the gaps', text: 'We identify claims that need evidence and technical questions that do not yet have a good answer.' },
        { title: 'Strengthen the story', text: 'The deck and narrative connect the customer problem, product, technology, numbers, and use of funds.' },
        { title: 'Plan the raise', text: 'Round size, timing, and a target list are built around your stage and actual traction.' },
        { title: 'Support the conversations', text: 'We help you prepare for technical questions and make introductions where there is genuine fit.' },
      ],
    },
    faqs: [
      { question: 'What is fundraising readiness?', answer: 'It is the work done before a raise so that your product, numbers, technical foundation, and story support each other. The aim is to enter investor conversations with clear evidence and fewer surprises.' },
      { question: 'What is technical due diligence for a startup?', answer: 'It is an investor’s review of the technology behind the company. It may cover architecture, code quality, security, IP ownership, infrastructure costs, the engineering team, and whether the roadmap is realistic.' },
      { question: 'Do you guarantee funding or investor introductions?', answer: 'No. Funding decisions belong to investors, and nobody can promise the result. We help you prepare, and we make introductions only when the company, stage, and timing are a genuine fit.' },
      { question: 'When should we start preparing?', answer: 'Start before you need the money. Gaps in ownership records, security, or product metrics can take time to fix, and they are harder to address once an investor is waiting for an answer.' },
      { question: 'Can you help after the round closes?', answer: 'Yes. We can stay embedded to turn the plan into product delivery, infrastructure improvements, and a stronger engineering team.' },
    ],
    related: [
      { label: 'Fractional CTO services for startups', href: '/service/strategy' },
      { label: 'MVP and startup software development', href: '/service/development' },
    ],
  },
};
