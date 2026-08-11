'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowUpRight, BarChart3, Boxes, Check, Code2, Lightbulb, Mail, MapPin, Phone, Rocket, Settings2, Sparkles } from 'lucide-react';
import AnimatedGridPattern from './ui/AnimatedGridPattern';
import AnimatedBeam, { AnimatedBeamFlow } from './ui/AnimatedBeam';
import { Globe } from './ui/Globe';
import './EcosystemPage.css';

const PILLARS = [
  { number: '01', label: 'Build', title: 'Product Incubator', href: '/product-incubator', description: 'Turn an opportunity into an operating product with strategy, design, engineering, and accountable technical leadership.', capabilities: ['Product strategy', 'MVP definition', 'UX and prototyping', 'Engineering and launch'], icon: Code2 },
  { number: '02', label: 'Grow', title: 'Marketing', href: '/marketing', description: 'Create a measurable growth system across positioning, creative, acquisition, conversion, and retention.', capabilities: ['Brand positioning', 'Campaign strategy', 'Performance marketing', 'Retention systems'], icon: BarChart3 },
  { number: '03', label: 'Operate', title: 'Ciruss OS', href: 'https://www.ciruss.in/', description: 'Run Indian D2C operations on connected infrastructure for compliance, RTO, inventory, and WhatsApp commerce.', capabilities: ['DPDP compliance', 'RTO intelligence', 'Inventory operations', 'WhatsApp commerce'], icon: Settings2, external: true },
];

const FIT_OPTIONS = [
  { id: 'product', label: 'Build a new product', title: 'Product Incubator', text: 'You have an opportunity or early product that needs clearer scope, technical direction, and an accountable build team.', href: '/product-incubator', cta: 'Explore Product Incubator' },
  { id: 'growth', label: 'Grow an existing brand', title: 'Marketing', text: 'You have a product or brand in market and need a connected system for demand, conversion, and retention.', href: '/marketing', cta: 'Explore Marketing' },
  { id: 'operations', label: 'Improve D2C operations', title: 'Ciruss OS', text: 'Your growth is creating operational complexity across compliance, returns, inventory, or customer conversations.', href: 'https://www.ciruss.in/', cta: 'Visit Ciruss OS', external: true },
  { id: 'unsure', label: 'I’m not sure yet', title: 'Start with the constraint', text: 'Bring us the context. We’ll help identify whether the immediate need is product, growth, operations—or a sequence across them.', href: '/start-building?ref=ecosystem', cta: 'Talk to ProdX' },
];

const EcosystemPage: React.FC = () => {
  const reduceMotion = useReducedMotion();
  const [fit, setFit] = useState(FIT_OPTIONS[0]);
  const networkRef = useRef<HTMLDivElement>(null);
  const globeRef = useRef<HTMLDivElement>(null);
  const productRef = useRef<HTMLDivElement>(null);
  const marketingRef = useRef<HTMLDivElement>(null);
  const cirussRef = useRef<HTMLDivElement>(null);
  const rise = (delay = 0) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 24, filter: 'blur(8px)' },
    whileInView: reduceMotion ? undefined : { opacity: 1, y: 0, filter: 'blur(0px)' },
    viewport: { once: true, amount: .2 },
    transition: { duration: .65, delay, ease: [0.22, 1, 0.36, 1] },
  });

  return (
    <main className="ecosystem-page">
      <section className="ecosystem-hero" aria-labelledby="ecosystem-title">
        <AnimatedGridPattern className="ecosystem-hero-grid" />
        <div className="container ecosystem-hero-inner">
          <div className="ecosystem-hero-copy">
          <motion.p className="ecosystem-kicker" initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }}>ProdX Studio · The Ecosystem</motion.p>
          <h1 id="ecosystem-title">
            <motion.span initial={reduceMotion ? false : { opacity: 0, y: 34 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .72, delay: .08 }}>From idea</motion.span>
            <motion.em initial={reduceMotion ? false : { opacity: 0, y: 34 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .72, delay: .2 }}>to venture.</motion.em>
          </h1>
          <motion.div className="ecosystem-hero-foot" initial={reduceMotion ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65, delay: .38 }}>
            <p>We connect product incubation, marketing, and operational infrastructure to help ambitious companies build, grow, and operate.</p>
            <a href="#find-your-fit" className="ecosystem-primary-cta">Find where you fit <ArrowRight size={18} /></a>
          </motion.div>
          </div>
          <motion.div ref={networkRef} className="ecosystem-network-visual" initial={reduceMotion ? false : { opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .9, delay: .28, ease: [0.22, 1, 0.36, 1] }} aria-hidden="true">
            <div className="ecosystem-network-ring ecosystem-network-ring-outer" />
            <div className="ecosystem-network-ring ecosystem-network-ring-inner" />
            <AnimatedBeam containerRef={networkRef} fromRef={globeRef} toRef={productRef} duration={3.8} startColor="#7f7a74" endColor="#2b2b2b" />
            <AnimatedBeam containerRef={networkRef} fromRef={globeRef} toRef={marketingRef} duration={4.2} delay={-.7} startColor="#7f7a74" endColor="#2b2b2b" />
            <AnimatedBeam containerRef={networkRef} fromRef={globeRef} toRef={cirussRef} duration={4.5} delay={-1.2} startColor="#7f7a74" endColor="#ef2525" />
            <div ref={globeRef} className="ecosystem-network-core"><Globe /><span>ProdX ecosystem</span></div>
            <div ref={productRef} className="ecosystem-network-node ecosystem-network-product"><Code2 size={17} /><span><small>01 · Build</small><strong>Product</strong></span></div>
            <div ref={marketingRef} className="ecosystem-network-node ecosystem-network-marketing"><BarChart3 size={17} /><span><small>02 · Grow</small><strong>Marketing</strong></span></div>
            <div ref={cirussRef} className="ecosystem-network-node ecosystem-network-ciruss"><Settings2 size={17} /><span><small>03 · Operate</small><strong>Ciruss OS</strong></span></div>
          </motion.div>
        </div>
      </section>

      <section id="system" className="ecosystem-flow-section">
        <div className="container">
          <motion.div className="ecosystem-section-intro" {...rise()}><p className="ecosystem-kicker">One connected journey</p><h2>Build. Grow. Operate.</h2><p>Each part can stand alone. Together, they preserve context and make every next stage stronger.</p></motion.div>
          <div className="ecosystem-flow">
            <AnimatedBeamFlow />
            <motion.div className="ecosystem-flow-node ecosystem-flow-build" initial={reduceMotion ? false : { opacity: 0, x: 70, y: -24 }} whileInView={reduceMotion ? undefined : { opacity: 1, x: 0, y: 0 }} viewport={{ once: true, amount: .4 }} transition={{ duration: .7, ease: [0.22, 1, 0.36, 1] }}><span>01 · Build</span><div><Code2 size={24} /></div><h3>Product Incubator</h3><p>Idea to operating product</p></motion.div>
            <motion.div className="ecosystem-flow-node ecosystem-flow-grow" initial={reduceMotion ? false : { opacity: 0, y: -45 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: .4 }} transition={{ duration: .7, delay: .08, ease: [0.22, 1, 0.36, 1] }}><span>02 · Grow</span><div><BarChart3 size={24} /></div><h3>Marketing</h3><p>Product to repeatable demand</p></motion.div>
            <motion.div className="ecosystem-flow-node ecosystem-flow-operate" initial={reduceMotion ? false : { opacity: 0, x: -70, y: -24 }} whileInView={reduceMotion ? undefined : { opacity: 1, x: 0, y: 0 }} viewport={{ once: true, amount: .4 }} transition={{ duration: .7, delay: .16, ease: [0.22, 1, 0.36, 1] }}><span>03 · Operate</span><div><Settings2 size={24} /></div><h3>Ciruss OS</h3><p>Growth to operational control</p></motion.div>
          </div>
          <motion.p className="ecosystem-shared-context" {...rise(.14)}><Sparkles size={15} /> Shared context across product, growth, and operations</motion.p>
        </div>
      </section>

      <section id="pillars" className="ecosystem-pillars-section">
        <div className="container">
          <motion.div className="ecosystem-section-intro ecosystem-section-intro-light" {...rise()}><p className="ecosystem-kicker">Three points of leverage</p><h2>Enter where the constraint is strongest.</h2></motion.div>
          <div className="ecosystem-pillar-list">
            {PILLARS.map((pillar, index) => {
              const Icon = pillar.icon;
              const content = <><div className="ecosystem-pillar-number"><span>{pillar.number} · {pillar.label}</span><Icon size={21} /></div><div><h3>{pillar.title}</h3><p>{pillar.description}</p></div><ul>{pillar.capabilities.map(item => <li key={item}><Check size={14} />{item}</li>)}</ul><strong>{pillar.external ? 'Visit' : 'Explore'} {pillar.title} {pillar.external ? <ArrowUpRight size={16} /> : <ArrowRight size={16} />}</strong></>;
              return pillar.external ? <motion.a key={pillar.title} className="ecosystem-pillar ecosystem-pillar-ciruss" href={pillar.href} target="_blank" rel="noopener noreferrer" {...rise(index * .07)}>{content}</motion.a> : <motion.div key={pillar.title} {...rise(index * .07)}><Link className="ecosystem-pillar" href={pillar.href}>{content}</Link></motion.div>;
            })}
          </div>
        </div>
      </section>

      <section id="journey" className="ecosystem-journey-section">
        <div className="container ecosystem-journey-layout">
          <motion.div {...rise()}><p className="ecosystem-kicker">The company-building journey</p><h2>One journey.<br />Different points of entry.</h2><p>You do not need to begin at the first stage. We join where the immediate constraint is strongest and connect the work to what comes next.</p></motion.div>
          <motion.ol className="ecosystem-journey-track" {...rise(.08)}>
            {[[Lightbulb, 'Idea'], [Sparkles, 'Validate'], [Code2, 'Build'], [Rocket, 'Launch'], [BarChart3, 'Grow'], [Boxes, 'Operate']].map(([Icon, label], index) => {
              const JourneyIcon = Icon as typeof Lightbulb;
              return <li key={label as string}><span>{String(index + 1).padStart(2, '0')}</span><JourneyIcon size={18} /><strong>{label as string}</strong></li>;
            })}
          </motion.ol>
        </div>
      </section>

      <section id="find-your-fit" className="ecosystem-fit-section">
        <div className="container ecosystem-fit-layout">
          <motion.div className="ecosystem-fit-question" {...rise()}><p className="ecosystem-kicker">Find your starting point</p><h2>What are you trying to do?</h2><div role="list" aria-label="Choose your current priority">{FIT_OPTIONS.map(option => <button key={option.id} type="button" className={fit.id === option.id ? 'is-active' : ''} aria-pressed={fit.id === option.id} onClick={() => setFit(option)}>{option.label}<ArrowRight size={16} /></button>)}</div></motion.div>
          <motion.div className="ecosystem-fit-answer" key={fit.id} initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .3 }}><span>Your best starting point</span><h3>{fit.title}</h3><p>{fit.text}</p>{fit.external ? <a href={fit.href} target="_blank" rel="noopener noreferrer">{fit.cta}<ArrowUpRight size={17} /></a> : <Link href={fit.href}>{fit.cta}<ArrowRight size={17} /></Link>}</motion.div>
        </div>
      </section>

      <section className="ecosystem-advantage-section">
        <div className="container">
          <motion.div className="ecosystem-section-intro" {...rise()}><p className="ecosystem-kicker">The shared advantage</p><h2>Context compounds.</h2></motion.div>
          <div className="ecosystem-advantage-grid">{[['01', 'Fewer handovers', 'Product, growth, and operations do not restart from zero at every stage.'], ['02', 'One commercial picture', 'Product decisions stay connected to acquisition, retention, margin, and operating reality.'], ['03', 'Systems built to connect', 'Marketing and operational needs can influence the product roadmap before they become expensive constraints.'], ['04', 'Accountability beyond launch', 'The relationship continues after the product or campaign enters the market.']].map(([number, title, text], index) => <motion.article key={number} {...rise(index * .06)}><span>{number}</span><h3>{title}</h3><p>{text}</p></motion.article>)}</div>
        </div>
      </section>

      <section id="contact" className="ecosystem-cta-section">
        <motion.div className="container ecosystem-cta-inner" {...rise()}><p className="ecosystem-kicker">The right place to begin</p><h2>Start with the constraint.<br /><em>We’ll connect the rest.</em></h2><p>Whether you are shaping an idea, growing a brand, or fixing the operations underneath it, we’ll help identify the most useful next move.</p><Link href="/start-building?ref=ecosystem_final" className="ecosystem-primary-cta ecosystem-primary-cta-light">Talk to ProdX <ArrowRight size={18} /></Link>
          <div className="ecosystem-footer"><address><span>Get in touch</span><a href="mailto:hello@prodxstudio.com"><Mail size={14} />hello@prodxstudio.com</a><div><Phone size={14} /><a href="tel:+917217645873">+91 72176 45873</a><i>·</i><a href="tel:+919897132897">+91 98971 32897</a></div><a href="https://www.google.com/maps/search/?api=1&query=CorporatEdge%20Cyber%20Hub%2C%20Level%201%2C%20Building%2010A%2C%20DLF%20Cyber%20City%2C%20Gurugram%2C%20Haryana%20122002%2C%20India" target="_blank" rel="noopener noreferrer"><MapPin size={14} /><span>CorporatEdge Cyber Hub, Level 1, Building 10A,<br />DLF Cyber City, Gurugram, Haryana 122002, India</span></a></address><p>&copy; {new Date().getFullYear()} Ciruss Technologies. All rights reserved.</p></div>
        </motion.div>
      </section>
    </main>
  );
};

export default EcosystemPage;
