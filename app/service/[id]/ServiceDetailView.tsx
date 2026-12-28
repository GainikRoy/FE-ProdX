'use client';

import React from 'react';
import Link from 'next/link';
import { Check, ArrowRight, ArrowUpRight, Plus } from 'lucide-react';
import { motion } from 'motion/react';
import type { DetailedServiceContent, ServiceDepth } from '../../../types';
import Contact from '../../../components/Contact';
import Card from '../../../components/ui/Card';
import Button from '../../../components/ui/Button';
import './ServiceDetailView.css';

const ServiceDetailView: React.FC<{ service: DetailedServiceContent | undefined; depth?: ServiceDepth }> = ({ service, depth }) => {
  if (!service) {
    return (
      <div className="service-not-found">
        <h1>Service not found</h1>
        <Link href="/" className="service-not-found-link">Go Home</Link>
      </div>
    );
  }

  return (
    <div className="service-page">
      <section className="service-hero">
        <div className="container">
          <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="service-hero-label">
            {service.title}
          </motion.span>
          <motion.h1 initial={{ y: 20 }} animate={{ y: 0 }} transition={{ delay: 0.1 }} className="service-hero-title">
            {service.heroTitle}
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="service-hero-sub">
            {service.heroSubtitle}
          </motion.p>
        </div>
      </section>

      <section className="service-content-section">
        <div className="container">
          <div className="service-intro-grid">
            <div>
              <h2 className="section-title service-section-title">Overview</h2>
            </div>
            <div>
              <p className="service-intro-text">{service.intro}</p>
            </div>
          </div>
        </div>
      </section>

      {depth && (
        <section className="service-content-section service-section-flush">
          <div className="container">
            <h2 className="section-title service-section-title">{depth.fit.title}</h2>
            <div className="service-fit-grid">
              {depth.fit.items.map((item) => (
                <div key={item.title} className="service-fit-item">
                  <h3 className="offering-title">{item.title}</h3>
                  <p className="offering-desc">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="service-content-section tint">
        <div className="container">
          <h2 className="section-title service-section-title" style={{ marginBottom: '2.5rem' }}>{depth?.offeringsTitle ?? 'What We Do'}</h2>
          <div className="offerings-grid">
            {service.offerings.map((offer, idx) => (
              <motion.div key={idx} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }}>
                <Card className="offering-card">
                  <h3 className="offering-title">{offer.title}</h3>
                  <p className="offering-desc">{offer.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <section className="service-content-section">
        <div className="container">
          <div className="service-deliverables-grid">
            <div>
              <h2 className="section-title service-section-title">Key Deliverables</h2>
              <p className="section-subtitle">You own the code, IP, and designs from day one.</p>
            </div>
            <div className="deliverables-list">
              {service.deliverables.map((item, idx) => (
                <div key={idx} className="deliverable-item">
                  <Check size={18} />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {depth && (
        <>
          <section className="service-content-section tint">
            <div className="container">
              <h2 className="section-title service-section-title">{depth.process.title}</h2>
              <ol className="service-steps">
                {depth.process.steps.map((step, idx) => (
                  <li key={step.title} className="service-step">
                    <span className="service-step-number" aria-hidden="true">0{idx + 1}</span>
                    <h3 className="offering-title">{step.title}</h3>
                    <p className="offering-desc">{step.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section className="service-content-section">
            <div className="container service-intro-grid">
              <div>
                <h2 className="section-title service-section-title">{depth.guide.title}</h2>
                <p className="offering-desc service-guide-intro">{depth.guide.intro}</p>
              </div>
              <dl className="service-guide-list">
                {depth.guide.items.map((item) => (
                  <div key={item.title} className="service-guide-row">
                    <dt className="offering-title">{item.title}</dt>
                    <dd className="offering-desc">{item.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          {depth.proof && (
            <section className="service-content-section service-proof">
              <div className="container service-intro-grid">
                <h2 className="section-title service-section-title">{depth.proof.title}</h2>
                <div>
                  <p className="service-intro-text">{depth.proof.text}</p>
                  {depth.proof.url && (
                    <a className="service-text-link" href={depth.proof.url} target="_blank" rel="noopener noreferrer">
                      {depth.proof.urlLabel} <ArrowUpRight size={16} />
                    </a>
                  )}
                </div>
              </div>
            </section>
          )}

          <section className="service-content-section">
            <div className="container service-intro-grid">
              <div>
                <h2 className="section-title service-section-title">Frequently asked questions</h2>
                <nav className="service-related" aria-label="Related services">
                  <p>Related services</p>
                  {depth.related.map((link) => (
                    <Link key={link.href} className="service-text-link" href={link.href}>{link.label} <ArrowRight size={16} /></Link>
                  ))}
                </nav>
              </div>
              <div className="service-faqs">
                {depth.faqs.map((faq, idx) => (
                  <details key={faq.question} className="service-faq" open={idx === 0}>
                    <summary><h3>{faq.question}</h3><Plus size={18} aria-hidden="true" /></summary>
                    <p className="offering-desc">{faq.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      <section className="cta-section">
        <div className="container">
          <h2 className="cta-title">Ready to start?</h2>
          <Button href={`/start-building?ref=service_detail&service=${service.id}`}>
            {service.cta} <ArrowRight size={16} />
          </Button>
        </div>
      </section>

      <Contact />
    </div>
  );
};

export default ServiceDetailView;
