'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Blocks,
  Bot,
  Check,
  Code2,
  Compass,
  Handshake,
  Lightbulb,
  Mail,
  MapPin,
  MoveRight,
  Network,
  PenTool,
  Phone,
  Rocket,
  Scale,
  ShieldCheck,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { MARKET_BRANDS, WORK_PROJECTS } from '../constants';
import BlurFade from './fx/BlurFade';
import AnimatedGridPattern from './ui/AnimatedGridPattern';
import { AnimatedBeamFlow } from './ui/AnimatedBeam';
import Marquee from './ui/Marquee';
import './FounderPage.css';

const ENTRY_POINTS = [
  {
    icon: Lightbulb,
    label: 'You have an idea',
    path: ['Idea', 'Scope', 'MVP'],
    text: 'You know the problem or market. We turn the opportunity into a product that is clear enough to validate and focused enough to build.',
  },
  {
    icon: Rocket,
    label: 'You already have an MVP',
    path: ['MVP', 'Product', 'Scale'],
    text: 'The product exists, but the roadmap, experience, architecture, or delivery foundation needs to become ready for growth.',
  },
  {
    icon: Wrench,
    label: 'The product needs fixing',
    path: ['Existing product', 'Rework', 'Relaunch'],
    text: 'Technical debt, infrastructure complexity, or slow product decisions are holding the company back. We take ownership and simplify the path forward.',
  },
];

const OUTCOMES = [
  ['Idea without technical direction', 'A clear, buildable product roadmap'],
  ['No technical co-founder or CTO', 'CTO-level technical ownership'],
  ['Disconnected freelancers and vendors', 'One accountable product team'],
  ['An MVP that cannot scale', 'Architecture designed for the next stage'],
  ['Manual operational workflows', 'Productized and automated systems'],
  ['Technical debt slowing delivery', 'Simpler systems and faster releases'],
  ['Launch treated as the finish line', 'Continuous product iteration'],
];

const CORE_CAPABILITIES = [
  {
    number: '01',
    icon: Compass,
    title: 'Fractional CTO',
    text: 'Embedded technical leadership across architecture, infrastructure, feasibility, scalability, and the decisions that shape the roadmap.',
    items: ['Technical strategy', 'Architecture', 'Infrastructure', 'Engineering decisions'],
    href: '/service/strategy',
    cta: 'Explore fractional CTO services',
  },
  {
    number: '02',
    icon: PenTool,
    title: 'Product design',
    text: 'Product thinking that defines what should be built, for whom, and in what order—before expensive engineering decisions are made.',
    items: ['Discovery', 'User journeys', 'UX & prototyping', 'MVP definition'],
    href: '/service/design',
    cta: 'Explore product design',
  },
  {
    number: '03',
    icon: Code2,
    title: 'MVP & software development',
    text: 'Senior execution across the product stack, from first release to the infrastructure and systems required for an operating company.',
    items: ['Web & mobile', 'Backend & APIs', 'Cloud & DevOps', 'AI & data'],
    href: '/service/development',
    cta: 'Explore product engineering',
  },
];

const PROJECTS_01 = ['Bizyl', 'mHealth.ai', 'Hoppity', 'NutriExpert App']
  .map((name) => WORK_PROJECTS.find((project) => project.name === name))
  .filter((project): project is NonNullable<typeof project> => Boolean(project));

const COMMERCE = WORK_PROJECTS.find((project) => project.name === 'D2C Commerce Platform');
const SARYA = WORK_PROJECTS.find((project) => project.name === 'Sarya');

const PROCESS = [
  ['01', 'Scope', 'Understand the customer, market, business model, product requirements, and technical constraints.'],
  ['02', 'Prototype', 'Turn the opportunity into product flows, UX, a testable prototype, and a disciplined MVP scope.'],
  ['03', 'Build', 'Own frontend, backend, infrastructure, integrations, AI, data, and automation as one system.'],
  ['04', 'Launch', 'Take the product from development into real customer use with the right release and feedback loops.'],
  ['05', 'Grow', 'Keep improving the product, infrastructure, performance, automation, and operating experience.'],
];

const LEVERAGE = [
  {
    icon: Bot,
    title: 'Automation',
    text: 'Turn repetitive operational work into dependable systems that help the company scale without adding the same amount of overhead.',
  },
  {
    icon: ShieldCheck,
    title: 'Fundraising readiness',
    text: 'Prepare the architecture, roadmap, engineering strategy, product metrics, and technical diligence story investors may examine.',
    href: '/service/funding',
  },
  {
    icon: Handshake,
    title: 'Investor access',
    text: 'For selected companies, and where there is genuine fit, we can make relevant introductions through our VC and investor network.',
  },
  {
    icon: Scale,
    title: 'Post-funding execution',
    text: 'Stay embedded after the round to translate new capital into a stronger team, product, infrastructure, and delivery rhythm.',
  },
];

const ENGAGEMENTS = [
  {
    label: 'Defined outcome',
    title: 'Project',
    text: 'For a focused product milestone with a clear beginning and outcome.',
    items: ['Product discovery', 'MVP or prototype', 'Architecture project', 'Product rebuild'],
  },
  {
    label: 'Ongoing ownership',
    title: 'Embedded Team',
    text: 'For companies that need a product and technology function working alongside the founder.',
    items: ['CTO leadership', 'Product direction', 'Senior engineering', 'Continuous iteration'],
  },
  {
    label: 'Selected partnerships',
    title: 'Co-Build',
    text: 'For opportunities where there is strong long-term alignment and shared conviction.',
    items: ['Reduced upfront cash', 'Long-term partnership', 'Equity or upside structure', 'Deeper strategic involvement'],
  },
];

const FounderPage: React.FC = () => (
  <main className="founder-page">
    <section className="founder-hero" aria-labelledby="founder-hero-title">
      <AnimatedGridPattern className="founder-hero-magic-grid" />
      <div className="founder-hero-orbit" aria-hidden="true"><span /><span /><span /></div>
      <div className="container founder-hero-inner">
        <BlurFade delay={0.05} fade={false}>
          <p className="founder-kicker"><span className="signal-dot" /> Product Incubator · Embedded product & technology</p>
        </BlurFade>
        <h1 id="founder-hero-title">
          <BlurFade delay={0.12} fade={false}><span>Fractional CTO</span></BlurFade>{' '}
          <BlurFade delay={0.2} fade={false}><span>&amp; product team</span></BlurFade>{' '}
          <BlurFade delay={0.28} fade={false}><em>for startups.</em></BlurFade>
        </h1>
        <BlurFade delay={0.38} fade={false} className="founder-hero-copy">
          <p>Startup product development, before you build the team in-house. ProdX embeds as your fractional CTO, product, and senior engineering team, from idea and MVP development to a product that scales.</p>
          <div className="founder-hero-actions">
            <Link href="/start-building?ref=hero" className="founder-primary-cta">Scope my product <ArrowRight size={18} /></Link>
            <a href="#work" className="founder-secondary-cta">See what we&apos;ve built <ArrowRight size={17} /></a>
          </div>
        </BlurFade>
        <BlurFade delay={0.48} className="founder-service-line">
          <span>Strategy</span><i /> <span>Product</span><i /> <span>UX</span><i /> <span>Engineering</span><i /> <span>Launch</span><i /> <span>Scale</span>
        </BlurFade>
      </div>
    </section>

    <section className="brand-band" aria-label="Companies and products built with ProdX">
      <div className="brand-band-label"><span>Companies built with ProdX</span></div>
      <Marquee>
        <div className="brand-list brand-marquee-list">
          {MARKET_BRANDS.map((brand) => (
            <a key={brand.name} className="brand-lockup" href={brand.url} target="_blank" rel="noopener noreferrer">
              <span className="brand-mark" aria-hidden="true"><span>{brand.mark}</span><img src={brand.logo} alt="" width="44" height="44" loading="lazy" decoding="async" /></span>
              <span className="brand-name">{brand.name}</span>
            </a>
          ))}
        </div>
      </Marquee>
    </section>

    <section id="where-we-enter" className="entry-section section-pad">
      <div className="container">
        <BlurFade className="section-intro">
          <p className="founder-kicker">Where we enter</p>
          <h2>From startup idea to MVP.<br /><em>From MVP to scale.</em></h2>
          <p>You do not need to assemble a CTO, product manager, designer, and engineering team before the product can move.</p>
        </BlurFade>
        <div className="entry-grid">
          {ENTRY_POINTS.map((entry, index) => {
            const Icon = entry.icon;
            return (
              <BlurFade key={entry.label} delay={index * 0.08} className="entry-card">
                <div className="entry-card-top"><span>0{index + 1}</span><Icon size={21} strokeWidth={1.6} /></div>
                <h3>{entry.label}</h3>
                <p>{entry.text}</p>
                <div className="entry-path" aria-label={entry.path.join(' to ')}>
                  {entry.path.map((step, stepIndex) => <React.Fragment key={step}><strong>{step}</strong>{stepIndex < entry.path.length - 1 && <ArrowRight size={14} />}</React.Fragment>)}
                </div>
              </BlurFade>
            );
          })}
        </div>
      </div>
    </section>

    <section id="transformation" className="transformation-section section-pad">
      <div className="container transformation-layout">
        <BlurFade className="transformation-heading">
          <p className="founder-kicker">What changes when ProdX joins</p>
          <h2>From technical uncertainty to product momentum.</h2>
          <p>We take product and technical ownership, so the company can move with one plan, one accountable team, and a foundation built for what comes next.</p>
        </BlurFade>
        <div className="outcomes-list">
          <div className="outcomes-labels" aria-hidden="true"><span>Before</span><span>After</span></div>
          {OUTCOMES.map(([from, to], index) => (
            <BlurFade key={from} delay={index * 0.045} className="outcome-row">
              <span>{from}</span><MoveRight size={18} /><strong>{to}</strong>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>

    <section id="roles" className="capabilities-section section-pad">
      <div className="container">
        <BlurFade className="section-intro section-intro-light">
          <p className="founder-kicker">Your embedded product organization</p>
          <h2>Fractional CTO, product design, and engineering in one team.</h2>
          <p>Not a hand-off between vendors. A senior, embedded team making product and technology decisions together.</p>
        </BlurFade>
        <div className="capability-grid">
          {CORE_CAPABILITIES.map((capability, index) => {
            const Icon = capability.icon;
            return (
              <BlurFade key={capability.title} delay={index * 0.08} className="capability-card">
                <div className="capability-card-head"><span>{capability.number}</span><Icon size={23} strokeWidth={1.5} /></div>
                <h3>{capability.title}</h3>
                <p>{capability.text}</p>
                <ul>{capability.items.map((item) => <li key={item}>{item}</li>)}</ul>
                <Link className="capability-link" href={capability.href}>{capability.cta} <ArrowRight size={14} /></Link>
              </BlurFade>
            );
          })}
        </div>
        <BlurFade className="leverage-strip">
          <span>Additional leverage</span>
          <p>Automation <i /> Growth support <i /> Fundraising readiness <i /> Investor access</p>
        </BlurFade>
      </div>
    </section>

    <section id="work" className="work-section section-pad">
      <div className="container">
        <BlurFade className="section-intro">
          <p className="founder-kicker">Selected work · Organized by product challenge</p>
          <h2>Startup products we&apos;ve built, launched, and rescued.</h2>
          <p>Different markets. The same job: enter at the hard part, take ownership, and move the product to its next meaningful stage.</p>
        </BlurFade>

        <div className="portfolio-block portfolio-zero-one">
          <BlurFade className="portfolio-block-head"><span>01</span><div><h3>Built from 0 → 1</h3><p>From early product thinking to an operating product in the market.</p></div></BlurFade>
          <div className="zero-one-grid">
            {PROJECTS_01.map((project, index) => (
              <BlurFade key={project.name} delay={index * 0.06} className="project-card">
                <div className="project-card-top"><span>{project.sector}</span>{project.url && <a href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${project.name}`}><ArrowUpRight size={17} /></a>}</div>
                <h4>{project.name}</h4>
                <p className="project-start"><strong>Starting point</strong>{project.origin}</p>
                <div className="project-role"><span>CTO</span><span>Product</span><span>UX</span><span>Engineering</span></div>
                <div className="project-outcome"><span>Outcome</span><strong>0 → 1 · {project.status}</strong></div>
              </BlurFade>
            ))}
          </div>
        </div>

        {COMMERCE && (
          <BlurFade className="portfolio-feature portfolio-feature-commerce">
            <div className="portfolio-feature-copy">
              <span className="portfolio-index">02 · Reusable infrastructure</span>
              <h3>{COMMERCE.name}</h3>
              <p className="portfolio-feature-lead">One flexible commerce foundation, adapted across distinct consumer brands.</p>
              <p><strong>What ProdX owned</strong> Product, UX, engineering, storefront architecture, mobile buying journeys, and the reusable systems behind ongoing growth.</p>
              <div className="project-role"><span>Architecture</span><span>Product</span><span>Engineering</span></div>
              <div className="project-outcome"><span>Outcome</span><strong>Platform → Multi-brand infrastructure</strong></div>
            </div>
            <div className="commerce-network" aria-label="Commerce platform used across five brands">
              <div className="commerce-core"><Network size={25} /><span>ProdX commerce<br />infrastructure</span></div>
              <div className="commerce-brands">
                {COMMERCE.links?.map((link) => <a key={link.label} href={link.url} target="_blank" rel="noopener noreferrer">{link.label}<ArrowUpRight size={13} /></a>)}
              </div>
            </div>
          </BlurFade>
        )}

        {SARYA && (
          <BlurFade className="portfolio-feature portfolio-feature-rescue">
            <div className="rescue-signal" aria-hidden="true"><Wrench size={25} /><span>Takeover</span><ArrowRight size={18} /><span>Rework</span><ArrowRight size={18} /><span>Relaunch</span></div>
            <div className="portfolio-feature-copy">
              <span className="portfolio-index">03 · Product rescue</span>
              <h3>{SARYA.name}</h3>
              <p className="portfolio-feature-lead">An existing product with potential—and a technical foundation preventing it from moving forward.</p>
              <p><strong>What ProdX changed</strong> We simplified the infrastructure, addressed technical debt, reinforced the product direction, and took ownership of deployment and uptime.</p>
              <div className="project-role"><span>CTO</span><span>Architecture</span><span>Engineering</span><span>Operations</span></div>
              <div className="project-outcome"><span>Outcome</span><strong>Rebuilt → Relaunched</strong></div>
            </div>
          </BlurFade>
        )}
      </div>
    </section>

    <section id="how-we-work" className="process-section section-pad">
      <div className="container">
        <BlurFade className="section-intro section-intro-light">
          <p className="founder-kicker">How ProdX builds</p>
          <h2>Our MVP development process, from scope to growth.</h2>
        </BlurFade>
        <div className="process-flow">
          <AnimatedBeamFlow />
          {PROCESS.map(([number, title, description], index) => (
            <BlurFade key={number} delay={index * 0.07} className="process-step">
              <span>{number}</span><h3>{title}</h3><p>{description}</p>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>

    <section id="beyond" className="beyond-section section-pad">
      <div className="container beyond-layout">
        <BlurFade className="beyond-heading">
          <p className="founder-kicker">Beyond the product</p>
          <h2>Ready for fundraising, automation, and scale.</h2>
          <p>Shipping is rarely the final milestone. We help founders build the product and technical foundations required for traction, fundraising, and scale.</p>
          <div className="milestone-line"><span>Idea</span><i /><span>Product</span><i /><span>Launch</span><i /><span>Traction</span><i /><span>Fundraise</span><i /><span>Scale</span></div>
        </BlurFade>
        <div className="leverage-bento">
          {LEVERAGE.map((item, index) => {
            const Icon = item.icon;
            return <BlurFade key={item.title} delay={index * 0.06} className={`leverage-card leverage-card-${index + 1}`}><Icon size={22} strokeWidth={1.6} /><h3>{item.title}</h3><p>{item.text}</p>{item.href && <Link className="leverage-link" href={item.href}>Explore readiness support <ArrowRight size={13} /></Link>}</BlurFade>;
          })}
        </div>
      </div>
    </section>

    <section id="engagement" className="engagement-section section-pad">
      <div className="container">
        <BlurFade className="section-intro">
          <p className="founder-kicker">How we work together</p>
          <h2>Choose the level of ownership the stage needs.</h2>
          <p>You own the code, IP, and designs from day one—whatever the model.</p>
        </BlurFade>
        <div className="engagement-grid">
          {ENGAGEMENTS.map((engagement, index) => (
            <BlurFade key={engagement.title} delay={index * 0.08} className={`engagement-card ${index === 1 ? 'engagement-card-primary' : ''}`}>
              <div className="engagement-card-head"><span>0{index + 1}</span><em>{engagement.label}</em></div>
              <h3>{engagement.title}</h3><p>{engagement.text}</p>
              <ul>{engagement.items.map((item) => <li key={item}><Check size={15} />{item}</li>)}</ul>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>

    <section className="ecosystem-section section-pad">
      <div className="container ecosystem-layout">
        <BlurFade className="ecosystem-heading">
          <p className="founder-kicker">The ProdX ecosystem</p>
          <h2>More capability when the company needs it.</h2>
          <p>The Product Incubator is the core relationship. As the company grows, the broader ProdX ecosystem can add growth and operating capability around it.</p>
        </BlurFade>
        <div className="ecosystem-list">
          <div className="ecosystem-row ecosystem-row-active"><span>01</span><Blocks size={21} /><div><strong>Product Incubator</strong><p>Product and technology ownership</p></div><em>Core offer</em></div>
          <Link href="/marketing" className="ecosystem-row"><span>02</span><Sparkles size={21} /><div><strong>Growth Marketing</strong><p>Positioning, acquisition, conversion, retention</p></div><ArrowUpRight size={17} /></Link>
          <a href="https://www.ciruss.in/" target="_blank" rel="noopener noreferrer" className="ecosystem-row"><span>03</span><Network size={21} /><div><strong>Ciruss OS</strong><p>Operating infrastructure for D2C brands</p></div><ArrowUpRight size={17} /></a>
        </div>
      </div>
    </section>

    <section id="contact" className="founder-cta-section">
      <div className="container founder-cta-inner">
        <BlurFade>
          <p className="founder-kicker">Your next step</p>
          <h2>Let&apos;s figure out<br /><em>what needs to be built.</em></h2>
          <p>Start with the problem, product, or technical challenge. We&apos;ll help scope the path forward.</p>
          <Link href="/start-building?ref=final_cta" className="founder-primary-cta founder-primary-cta-light">Scope my product <ArrowRight size={18} /></Link>
        </BlurFade>
        <div className="founder-footer">
          <address className="founder-footer-contact">
            <span className="founder-contact-label">Get in touch</span>
            <a href="mailto:hello@prodxstudio.com"><Mail size={14} />hello@prodxstudio.com</a>
            <div className="founder-phone-row"><Phone size={14} /><a href="tel:+917217645873">+91 72176 45873</a><span aria-hidden="true">·</span><a href="tel:+919897132897">+91 98971 32897</a></div>
            <a className="founder-address" href="https://www.google.com/maps/search/?api=1&query=CorporatEdge%20Cyber%20Hub%2C%20Level%201%2C%20Building%2010A%2C%20DLF%20Cyber%20City%2C%20Gurugram%2C%20Haryana%20122002%2C%20India" target="_blank" rel="noopener noreferrer"><MapPin size={14} /><span>CorporatEdge Cyber Hub, Level 1, Building 10A,<br />DLF Cyber City, Gurugram, Haryana 122002, India</span></a>
          </address>
          <p>&copy; {new Date().getFullYear()} Ciruss Technologies. All rights reserved.</p>
        </div>
      </div>
    </section>
  </main>
);

export default FounderPage;
