'use client';

import React from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Check, Mail, MapPin, MoveRight, Phone } from 'lucide-react';
import AnimatedGridPattern from './ui/AnimatedGridPattern';
import Marquee from './ui/Marquee';
import './D2CMarketingPage.css';

const BRANDS = [
  { name: 'Supplemart', category: 'Nutrition commerce', logo: '/brands/supplemart.avif', mark: 'S', url: 'https://supplemart.in/' },
  { name: 'Otakukulture', category: 'Culture & collectibles', logo: '/brands/otakukulture.avif', mark: 'O', url: 'https://otakukulture.in/' },
  { name: 'NutriExpert', category: 'Health & wellness', logo: '/brands/nutriexpert.avif', mark: 'N', url: 'https://nutriexpert.in/' },
  { name: 'Lucien Bags', category: 'Fashion accessories', logo: '/brands/lucien-bags.avif', mark: 'L', url: 'https://lucienbags.com/' },
  { name: 'Cherish Jewels', category: 'Jewellery', logo: '/brands/cherish-jewels.webp', mark: 'C', url: 'https://cherishjewels.in/' },
  { name: 'The Brik', category: 'Luxury rental', logo: '/brands/the-brik.png', mark: 'B', url: 'https://www.thebrik.in/', summary: 'Positioning, campaign journeys, and digital acquisition designed for a high-consideration luxury audience.' },
  { name: 'WayAway', category: 'Trip planning', logo: '/brands/wayaway.webp', mark: 'W', url: 'https://linktr.ee/wayaway.in', summary: 'Content, demand generation, and conversion journeys that turn travel intent into trip enquiries.' },
];

const ROLES = [
  ['01', 'Your strategy team', 'Positioning, audience insight, messaging, offers, and the marketing plan that gives every channel a clear job.'],
  ['02', 'Your creative team', 'Campaign concepts, content systems, landing pages, and conversion-focused creative built to earn attention and action.'],
  ['03', 'Your performance team', 'Channel strategy, paid acquisition, campaign management, testing, and disciplined weekly optimisation.'],
  ['04', 'Your retention team', 'Email, WhatsApp, lifecycle automation, segmentation, remarketing, and repeat-purchase systems that compound growth.'],
];

const GROWTH_STEPS = [
  ['01', 'Position', 'Define the customer, category, offer, and sharp reason to buy.'],
  ['02', 'Create', 'Build the campaign idea, content, landing journeys, and measurement foundation.'],
  ['03', 'Acquire', 'Launch the right mix of paid, organic, search, social, and creator channels.'],
  ['04', 'Convert', 'Improve creative, product pages, offers, checkout, and buying confidence.'],
  ['05', 'Retain', 'Build lifecycle journeys that turn first orders into repeat customers.'],
  ['06', 'Scale', 'Repeat what works while improving efficiency, margin, and operating rhythm.'],
];

const OUTCOMES = [
  ['An unclear brand proposition', 'A distinct and credible market position'],
  ['Activity without attribution', 'A measurable marketing funnel'],
  ['One-off campaigns', 'A repeatable growth system'],
  ['First-time customers', 'A structured retention engine'],
];

const ENGAGEMENTS = [
  { title: 'Marketing foundation', subtitle: 'For brands that need a sharper position and a focused route to market.', features: ['Positioning and audience', 'Messaging and offer design', 'Channel and campaign plan'] },
  { title: 'Campaign launch', subtitle: 'For brands that need an integrated campaign built and taken to market.', features: ['Creative concept and content', 'Landing journeys and tracking', 'Media launch and optimisation'] },
  { title: 'Embedded marketing team', subtitle: 'For brands ready to run the full marketing system continuously.', features: ['Campaign and channel strategy', 'Creative testing and conversion', 'Retention and weekly reporting'] },
];

const CHANNELS = ['Meta & Google performance', 'Landing pages & conversion', 'Email & WhatsApp automation', 'Media planning & buying', 'Creator campaigns', 'SEO & content systems', 'Analytics & attribution', 'Campaign creative'];

const CHART_LINES = [
  { name: 'Brand 01', color: '#f5f2ec', points: '32,294 112,278 192,258 272,224 352,194 432,154 512,102 592,58' },
  { name: 'Brand 02', color: '#c8c1b6', points: '32,294 112,284 192,252 272,236 352,183 432,146 512,112 592,58' },
  { name: 'Brand 03', color: '#928b82', points: '32,294 112,270 192,264 272,215 352,203 432,166 512,96 592,58' },
  { name: 'Brand 04', color: '#65615c', points: '32,294 112,286 192,270 272,246 352,210 432,178 512,126 592,58' },
];

const D2CMarketingPage: React.FC = () => {
  const reduceMotion = useReducedMotion();
  const rise = (delay = 0) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 24, filter: 'blur(8px)' },
    whileInView: reduceMotion ? undefined : { opacity: 1, y: 0, filter: 'blur(0px)' },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] },
  });

  return (
    <main className="d2c-page">
      <section className="d2c-hero" aria-labelledby="d2c-hero-title">
        <AnimatedGridPattern className="d2c-hero-grid" />
        <div className="container d2c-hero-inner">
          <motion.p className="d2c-kicker" initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .5 }}>
            ProdX Studio · Marketing
          </motion.p>
          <h1 id="d2c-hero-title">
            {['Different brands.', 'One consistently repeated'].map((line, index) => (
              <motion.span key={line} initial={reduceMotion ? false : { opacity: 0, y: 34, filter: 'blur(10px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: .72, delay: .08 + index * .11, ease: [0.22, 1, 0.36, 1] }}>{line}</motion.span>
            ))}
            <motion.em initial={reduceMotion ? false : { opacity: 0, y: 34, filter: 'blur(10px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: .72, delay: .3, ease: [0.22, 1, 0.36, 1] }}>growth pattern.</motion.em>
          </h1>
          <motion.div className="d2c-hero-foot" initial={reduceMotion ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65, delay: .48 }}>
            <p>An embedded D2C growth marketing team for strategy, creative, acquisition, conversion, and retention—with a pattern that has helped brands move from ₹0 to ₹1 Cr in eight months.</p>
            <Link href="/start-building?ref=marketing_hero" className="d2c-primary-cta">Start your growth plan <ArrowRight size={18} /></Link>
          </motion.div>
        </div>
      </section>

      <section className="d2c-brand-band" aria-label="Brands we market and grow">
        <Marquee>
          <div className="d2c-brand-list">
            {BRANDS.map((brand) => <a className="d2c-brand-lockup" key={brand.name} href={brand.url} target="_blank" rel="noopener noreferrer" aria-label={brand.name} title={brand.name}><span aria-hidden="true"><b>{brand.mark}</b><img src={brand.logo} alt="" onError={(event) => { event.currentTarget.style.display = 'none'; }} /></span></a>)}
          </div>
        </Marquee>
      </section>

      <section id="growth-pattern" className="d2c-pattern-section">
        <div className="container">
          <motion.div className="d2c-section-intro" {...rise()}>
            <p className="d2c-kicker">A consistently repeated pattern</p>
            <h2>Different brands.<br />The same growth trajectory.</h2>
            <p>Across categories, the marketing system stays consistent: find the right audience, build demand, convert attention, and give customers a reason to return.</p>
          </motion.div>
          <motion.div className="d2c-chart-card" {...rise(.08)}>
            <div className="d2c-chart-head">
              <div><span>Revenue pattern</span><strong>₹0 → ₹1 Cr</strong></div>
              <p>Eight-month trajectory</p>
            </div>
            <div className="d2c-chart-wrap">
              <div className="d2c-chart-y"><span>₹1 Cr</span><span>₹50L</span><span>₹0</span></div>
              <svg viewBox="0 0 624 320" role="img" aria-label="Four brand revenue paths rising from zero to one crore across eight months">
                {[58, 176, 294].map(y => <line key={y} x1="32" y1={y} x2="592" y2={y} className="d2c-chart-gridline" />)}
                {CHART_LINES.map((line, index) => (
                  <motion.polyline key={line.name} points={line.points} fill="none" stroke={line.color} strokeWidth={index === 0 ? 4 : 2.5} strokeLinecap="round" strokeLinejoin="round" initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }} whileInView={{ pathLength: 1, opacity: 1 }} viewport={{ once: true, amount: .5 }} transition={{ duration: 1.3, delay: index * .14, ease: [0.22, 1, 0.36, 1] }} />
                ))}
                <motion.circle cx="592" cy="58" r="7" fill="#f5f2ec" initial={reduceMotion ? false : { scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: 1.2, type: 'spring' }} />
              </svg>
              <div className="d2c-chart-x"><span>Month 0</span><span>Month 2</span><span>Month 4</span><span>Month 6</span><strong>Month 8</strong></div>
            </div>
            <div className="d2c-pattern-stats">
              <div><strong>₹0 → ₹1 Cr</strong><span>Revenue journey</span></div>
              <div><strong>8 months</strong><span>Growth window</span></div>
              <div><strong>Repeated</strong><span>Across brands</span></div>
              <div><strong>One system</strong><span>Strategy to retention</span></div>
            </div>
            <p className="d2c-chart-note">The chart illustrates the recurring growth pattern across the portfolio; individual trajectories vary by category, budget, sales cycle, and channel mix.</p>
          </motion.div>
        </div>
      </section>

      <section id="what-we-do" className="d2c-roles-section">
        <div className="container">
          <motion.div className="d2c-section-intro d2c-section-intro-light" {...rise()}><p className="d2c-kicker">One team, four roles</p><h2>The whole growth system, working together.</h2></motion.div>
          <div className="d2c-role-list">{ROLES.map(([number, title, text], index) => <motion.article className="d2c-role-row" key={number} {...rise(index * .06)}><span>{number}</span><h3>{title}</h3><p>{text}</p></motion.article>)}</div>
        </div>
      </section>

      <section id="brands" className="d2c-proof-section">
        <div className="container">
          <motion.div className="d2c-section-intro" {...rise()}><p className="d2c-kicker">The pattern in practice</p><h2>Built for different categories. Run on the same fundamentals.</h2></motion.div>
          <div className="d2c-proof-grid">
            {BRANDS.map((brand, index) => <motion.article className={index === 0 ? 'd2c-proof-card d2c-proof-card-featured' : 'd2c-proof-card'} key={brand.name} {...rise(index * .06)}><div className="d2c-proof-top"><span>{brand.category}</span><span>0{index + 1}</span></div><div className="d2c-proof-logo"><b>{brand.mark}</b><img src={brand.logo} alt="" onError={(event) => { event.currentTarget.style.display = 'none'; }} /></div><a className="d2c-proof-title" href={brand.url} target="_blank" rel="noopener noreferrer"><h3>{brand.name}</h3><ArrowUpRight size={18} /></a><p>{brand.summary ?? 'Strategy, creative, acquisition, conversion, and retention working as one connected marketing system.'}</p></motion.article>)}
          </div>
        </div>
      </section>

      <section id="how-we-grow" className="d2c-process-section">
        <div className="container d2c-process-layout">
          <motion.div className="d2c-process-sticky" {...rise()}><p className="d2c-kicker">How we market and grow</p><h2>A repeatable marketing system, not disconnected campaigns.</h2><p>Each stage produces the evidence, creative learning, and operating rhythm needed for the next.</p></motion.div>
          <ol className="d2c-process-list">{GROWTH_STEPS.map(([number, title, text], index) => <motion.li key={number} {...rise(index * .05)}><span>{number}</span><div><h3>{title}</h3><p>{text}</p></div></motion.li>)}</ol>
        </div>
      </section>

      <section className="d2c-outcomes-section">
        <div className="container d2c-outcomes-layout">
          <motion.div className="d2c-section-intro" {...rise()}><p className="d2c-kicker">What changes</p><h2>Growth becomes a system you can see and improve.</h2></motion.div>
          <div className="d2c-outcomes-list">{OUTCOMES.map(([from, to], index) => <motion.div className="d2c-outcome-row" key={from} {...rise(index * .06)}><span>{from}</span><MoveRight size={20} /><strong>{to}</strong></motion.div>)}</div>
        </div>
      </section>

      <section id="engagement" className="d2c-engagement-section">
        <div className="container">
          <motion.div className="d2c-section-intro" {...rise()}><p className="d2c-kicker">How we work together</p><h2>Start where the growth system is weakest.</h2></motion.div>
          <div className="d2c-engagement-grid">{ENGAGEMENTS.map((item, index) => <motion.article className={index === 1 ? 'd2c-engagement-card d2c-engagement-card-dark' : 'd2c-engagement-card'} key={item.title} {...rise(index * .07)}><span>0{index + 1}</span><h3>{item.title}</h3><p>{item.subtitle}</p><ul>{item.features.map(feature => <li key={feature}><Check size={15} />{feature}</li>)}</ul></motion.article>)}</div>
        </div>
      </section>

      <section className="d2c-channels-section">
        <div className="container d2c-channels-layout">
          <motion.div {...rise()}><p className="d2c-kicker">Channel capabilities</p><h2>The right channel mix—not every channel at once.</h2></motion.div>
          <motion.ul {...rise(.08)}>{CHANNELS.map(channel => <li key={channel}><Check size={17} />{channel}</li>)}</motion.ul>
        </div>
      </section>

      <section id="contact" className="d2c-cta-section">
        <motion.div className="container d2c-cta-inner" {...rise()}>
          <p className="d2c-kicker">Your next growth curve</p>
          <h2>Start with the constraint,<br /><em>not an agency package.</em></h2>
          <p>Bring the product, the brand, and the ambition. We’ll map the strategy, creative, acquisition, conversion, and retention system needed for the next stage.</p>
          <Link href="/start-building?ref=marketing" className="d2c-primary-cta d2c-primary-cta-light">Tell us about your brand <ArrowRight size={18} /></Link>
          <div className="d2c-footer">
            <address className="d2c-footer-contact">
              <span className="d2c-contact-label">Get in touch</span>
              <a href="mailto:hello@prodxstudio.com"><Mail size={14} />hello@prodxstudio.com</a>
              <div className="d2c-phone-row"><Phone size={14} /><a href="tel:+917217645873">+91 72176 45873</a><span aria-hidden="true">·</span><a href="tel:+919897132897">+91 98971 32897</a></div>
              <a className="d2c-address" href="https://www.google.com/maps/search/?api=1&query=CorporatEdge%20Cyber%20Hub%2C%20Level%201%2C%20Building%2010A%2C%20DLF%20Cyber%20City%2C%20Gurugram%2C%20Haryana%20122002%2C%20India" target="_blank" rel="noopener noreferrer"><MapPin size={14} /><span>CorporatEdge Cyber Hub, Level 1, Building 10A,<br />DLF Cyber City, Gurugram, Haryana 122002, India</span></a>
            </address>
            <p>&copy; {new Date().getFullYear()} Ciruss Technologies. All rights reserved.</p>
          </div>
        </motion.div>
      </section>
    </main>
  );
};

export default D2CMarketingPage;
