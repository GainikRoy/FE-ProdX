'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Check, ChevronDown, Mail, MapPin, MoveRight, Phone } from 'lucide-react';
import { ENGAGEMENT_MODELS, MARKET_BRANDS, WORK_PROJECTS } from '../constants';
import AnimatedGridPattern from './ui/AnimatedGridPattern';
import Marquee from './ui/Marquee';
import './FounderPage.css';

const ROLES = [
  {
    number: '01',
    title: 'Your CTO',
    text: 'Technical direction, product judgement, architecture, and someone accountable for the decisions that shape what comes next.',
  },
  {
    number: '02',
    title: 'Your product team',
    text: 'Discovery, UX, prototyping, and roadmap thinking that turns a promising idea into a focused product plan.',
  },
  {
    number: '03',
    title: 'Your engineering team',
    text: 'Senior product engineering to build, launch, maintain, and improve the product as real customers begin using it.',
  },
  {
    number: '04',
    title: 'Your growth & capital partner',
    text: 'Automation and operating systems that help the business scale—plus capital readiness, funding partners, and relevant pathways when the timing is right.',
  },
];

const OUTCOMES = [
  ['Unclear scope', 'A focused, buildable product plan'],
  ['Technical uncertainty', 'CTO-level product and technical judgement'],
  ['Manual work', 'Automation that supports the way the business operates'],
  ['A launch milestone', 'A product that can keep growing after release'],
];

const FounderPage: React.FC = () => {
  const reduceMotion = useReducedMotion();
  const [expandedProject, setExpandedProject] = useState<string | null>(null);
  const rise = (delay = 0) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 24, filter: 'blur(8px)' },
    whileInView: reduceMotion ? undefined : { opacity: 1, y: 0, filter: 'blur(0px)' },
    viewport: { once: true, amount: 0.22 },
    transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] },
  });

  return (
    <main className="founder-page">
      <section className="founder-hero" aria-labelledby="founder-hero-title">
        <AnimatedGridPattern className="founder-hero-magic-grid" />
        <div className="container founder-hero-inner">
          <motion.p className="founder-kicker" initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
            ProdXStudio · Embedded from day one
          </motion.p>
          <h1 id="founder-hero-title">
            {['Your CTO,', 'product team,', 'and growth partner—'].map((line, index) => (
              <motion.span key={line} initial={reduceMotion ? false : { opacity: 0, y: 34, filter: 'blur(10px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: 0.72, delay: 0.08 + index * 0.11, ease: [0.22, 1, 0.36, 1] }}>
                {line}
              </motion.span>
            ))}
            <motion.em initial={reduceMotion ? false : { opacity: 0, y: 34, filter: 'blur(10px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: 0.72, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}>
              from day one.
            </motion.em>
          </h1>
          <motion.div className="founder-hero-foot" initial={reduceMotion ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.58, ease: [0.22, 1, 0.36, 1] }}>
            <p>Product strategy, engineering, automation, and capital readiness—in one embedded team.</p>
            <Link href="/start-building?ref=hero" className="founder-primary-cta">
              Let&apos;s shape what&apos;s next <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="brand-band" aria-label="Built with founders, now in the market">
        <div className="container brand-band-inner">
          <p>Built with founders, now in the market</p>
        </div>
        <Marquee>
          <div className="brand-list brand-marquee-list">
            {MARKET_BRANDS.map((brand) => (
              <a key={brand.name} className="brand-lockup" href={brand.url} target="_blank" rel="noopener noreferrer">
                <span className="brand-mark" aria-hidden="true">
                  <span>{brand.mark}</span>
                  <img src={brand.logo} alt="" width="44" height="44" />
                </span>
                <span>{brand.name}</span>
              </a>
            ))}
          </div>
        </Marquee>
      </section>

      <section id="roles" className="roles-section">
        <div className="container">
          <motion.div className="section-intro section-intro-light" {...rise()}>
            <p className="founder-kicker">One team, four roles</p>
            <h2>More than a build partner.</h2>
            <p>We plug into the decisions, systems, and work that move an early-stage company forward.</p>
          </motion.div>
          <div className="roles-list">
            {ROLES.map((role, index) => (
              <motion.article key={role.number} className="role-row" {...rise(index * 0.06)}>
                <span>{role.number}</span>
                <h3>{role.title}</h3>
                <p>{role.text}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="work" className="work-section">
        <div className="container">
          <motion.div className="section-intro" {...rise()}>
            <p className="founder-kicker">Proof in the market</p>
            <h2>Different starting points. Products built to move forward.</h2>
          </motion.div>
          <div className="case-grid">
            {WORK_PROJECTS.map((project, index) => (
              <motion.article key={project.name} className={`case-card ${index === 0 ? 'case-card-featured' : ''}`} {...rise(index * 0.08)}>
                <div className="case-card-topline">
                  <span>{project.sector}</span>
                  {project.url && !project.links?.length && (
                    <a href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${project.name}`}>
                      <ArrowUpRight size={18} />
                    </a>
                  )}
                  {project.links?.length && (
                    <button
                      type="button"
                      className="case-link-toggle"
                      aria-expanded={expandedProject === project.name}
                      aria-controls={`${project.name.toLowerCase().replaceAll(' ', '-')}-links`}
                      aria-label={`Show links for ${project.name}`}
                      onClick={() => setExpandedProject(expandedProject === project.name ? null : project.name)}
                    >
                      <ChevronDown size={18} />
                    </button>
                  )}
                </div>
                <h3>{project.name}</h3>
                <p className="case-headline">{project.headline}</p>
                <p className="case-origin">{project.origin}</p>
                <ul>
                  {project.contribution.slice(0, 3).map((item) => <li key={item}>{item}</li>)}
                </ul>
                <div className="case-card-footer">
                  <span className="case-status">{project.status}</span>
                </div>
                <AnimatePresence initial={false}>
                  {project.links && expandedProject === project.name && (
                    <motion.div
                      id={`${project.name.toLowerCase().replaceAll(' ', '-')}-links`}
                      className="case-link-panel"
                      initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div>
                        {project.links.map((link) => <a key={link.label} href={link.url} target="_blank" rel="noopener noreferrer">{link.label} <ArrowUpRight size={13} /></a>)}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="how-we-work" className="operating-section">
        <div className="container operating-layout">
          <motion.div className="operating-sticky" {...rise()}>
            <p className="founder-kicker">How we plug in</p>
            <h2>From first question to operating product.</h2>
            <p>We make each stage visible, deliberate, and connected to the next.</p>
          </motion.div>
          <ol className="operating-steps">
            {[
              ['01', 'Scope', 'Clarify the opportunity, the customer, the smallest useful product, and what success should look like.'],
              ['02', 'Prototype', 'Make the product tangible early, so the important decisions happen before expensive ones.'],
              ['03', 'Build', 'Ship in focused increments with senior product and engineering attention throughout.'],
              ['04', 'Launch', 'Handle the infrastructure, release, and feedback loops needed to put the product into the world.'],
              ['05', 'Grow', 'Keep improving the product, automate the right work, and support the next stage of the business.'],
            ].map(([number, title, description], index) => (
              <motion.li key={number} {...rise(index * 0.07)}>
                <span>{number}</span>
                <div><h3>{title}</h3><p>{description}</p></div>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      <section className="outcomes-section">
        <div className="container outcomes-layout">
          <motion.div className="section-intro" {...rise()}>
            <p className="founder-kicker">What changes when we join</p>
            <h2>Progress becomes easier to see and easier to trust.</h2>
          </motion.div>
          <div className="outcomes-list">
            {OUTCOMES.map(([from, to], index) => (
              <motion.div key={from} className="outcome-row" {...rise(index * 0.07)}>
                <span>{from}</span><MoveRight size={20} /><strong>{to}</strong>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="engagement" className="engagement-section">
        <div className="container">
          <motion.div className="engagement-heading" {...rise()}>
            <p className="founder-kicker">How we work together</p>
            <h2>Built around the stage you’re in.</h2>
            <p>You own the code, IP, and designs from day one—whatever the model.</p>
          </motion.div>
          <div className="engagement-options">
            {ENGAGEMENT_MODELS.map((model, index) => (
              <motion.article key={model.title} className={index === 1 ? 'engagement-option engagement-option-dark' : 'engagement-option'} {...rise(index * 0.08)}>
                <span>0{index + 1}</span>
                <h3>{model.title}</h3>
                <p>{model.subtitle}</p>
                <ul>{model.features.map((feature) => <li key={feature}><Check size={15} /> {feature}</li>)}</ul>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="capital" className="capital-section">
        <div className="container capital-layout">
          <motion.div className="capital-intro" {...rise()}>
            <p className="founder-kicker">Capital support, built into the journey</p>
            <h2>Build the case before you raise the round.</h2>
            <p>We help you become fundable before you start fundraising—then make relevant connections through our partner network when there’s genuine fit.</p>
          </motion.div>
          <motion.ul className="capital-list" {...rise(0.1)}>
            {[
              'A clear product, technical, and traction narrative',
              'Funding-source and partner mapping around your stage',
              'Technical diligence readiness before investor conversations',
              'Relevant introductions when the opportunity and timing align',
            ].map((item) => <li key={item}><Check size={17} /> <span>{item}</span></li>)}
          </motion.ul>
        </div>
      </section>

      <section id="contact" className="founder-cta-section">
        <motion.div className="container founder-cta-inner" {...rise()}>
          <p className="founder-kicker">Your next step</p>
          <h2>Start with a scope,<br /><em>not a contract.</em></h2>
          <p>Bring an idea, a rough brief, or a deck. Leave with a written MVP scope and build estimate—plus a clearer foundation for a stronger funding conversation.</p>
          <Link href="/start-building?ref=final_cta" className="founder-primary-cta founder-primary-cta-light">
            Tell us what you’re building <ArrowRight size={18} />
          </Link>
          <div className="founder-footer">
            <address className="founder-footer-contact">
              <span className="founder-contact-label">Get in touch</span>
              <a href="mailto:hello@prodxstudio.com"><Mail size={14} />hello@prodxstudio.com</a>
              <div className="founder-phone-row"><Phone size={14} /><a href="tel:+917217645873">+91 72176 45873</a><span aria-hidden="true">·</span><a href="tel:+919897132897">+91 98971 32897</a></div>
              <a className="founder-address" href="https://www.google.com/maps/search/?api=1&query=CorporatEdge%20Cyber%20Hub%2C%20Level%201%2C%20Building%2010A%2C%20DLF%20Cyber%20City%2C%20Gurugram%2C%20Haryana%20122002%2C%20India" target="_blank" rel="noopener noreferrer"><MapPin size={14} /><span>CorporatEdge Cyber Hub, Level 1, Building 10A,<br />DLF Cyber City, Gurugram, Haryana 122002, India</span></a>
            </address>
            <p>&copy; {new Date().getFullYear()} Ciruss Technologies. All rights reserved.</p>
          </div>
        </motion.div>
      </section>
    </main>
  );
};

export default FounderPage;
