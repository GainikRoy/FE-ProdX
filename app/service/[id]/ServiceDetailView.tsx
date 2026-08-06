'use client';

import React from 'react';
import Link from 'next/link';
import { Check, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import type { DetailedServiceContent } from '../../../types';
import Contact from '../../../components/Contact';
import Card from '../../../components/ui/Card';
import Button from '../../../components/ui/Button';
import './ServiceDetailView.css';

const ServiceDetailView: React.FC<{ service: DetailedServiceContent | undefined }> = ({ service }) => {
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
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="service-hero-title">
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

      <section className="service-content-section tint">
        <div className="container">
          <h2 className="section-title service-section-title" style={{ marginBottom: '2.5rem' }}>What We Do</h2>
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
              <p className="section-subtitle">Tangible assets you own 100% upon completion.</p>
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
