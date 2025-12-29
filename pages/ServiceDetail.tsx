import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { DETAILED_SERVICES } from '../constants';
import { Check, ArrowRight } from 'lucide-react';
import Contact from '../components/Contact';
import './ServiceDetail.css';
import { motion } from 'framer-motion';

const ServiceDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const service = id ? DETAILED_SERVICES[id] : null;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!service) {
    return (
        <div style={{height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--color-primary)', color: 'var(--color-secondary)'}}>
            <h1>Service not found</h1>
            <Link to="/" style={{textDecoration: 'underline', marginLeft: '1rem'}}>Go Home</Link>
        </div>
    );
  }

  return (
    <div className="service-page">
      {/* Hero */}
      <section className="service-hero">
        <div className="container">
            <motion.span 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="service-hero-label"
            >
                {service.title}
            </motion.span>
            <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="service-hero-title"
            >
                {service.heroTitle}
            </motion.h1>
            <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="service-hero-sub"
            >
                {service.heroSubtitle}
            </motion.p>
        </div>
      </section>

      {/* Intro */}
      <section className="service-content-section">
        <div className="container">
            <div className="service-intro-grid">
                <div>
                    <h2 className="service-section-title">Overview</h2>
                </div>
                <div>
                    <p className="service-intro-text">
                        {service.intro}
                    </p>
                </div>
            </div>
        </div>
      </section>

      {/* Offerings */}
      <section className="service-content-section" style={{backgroundColor: 'rgba(228, 226, 221, 0.02)'}}>
        <div className="container">
            <h2 className="service-section-title">What We Do</h2>
            <div className="offerings-grid">
                {service.offerings.map((offer, idx) => (
                    <motion.div 
                        key={idx}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.1 }}
                        className="offering-card"
                    >
                        <h3 className="offering-title">{offer.title}</h3>
                        <p className="offering-desc">{offer.description}</p>
                    </motion.div>
                ))}
            </div>
        </div>
      </section>

      {/* Deliverables */}
      <section className="service-content-section">
         <div className="container">
            <div className="service-deliverables-grid">
                <div>
                    <h2 className="service-section-title">Key Deliverables</h2>
                    <p className="service-section-subtitle">Tangible assets you own 100% upon completion.</p>
                </div>
                <div className="deliverables-list">
                    {service.deliverables.map((item, idx) => (
                        <div key={idx} className="deliverable-item">
                            <Check size={20} />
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
              <a href="mailto:hello@prodxstudio.com" className="btn btn-primary" style={{backgroundColor: 'var(--color-primary)', color: 'var(--color-secondary)'}}>
                {service.cta}
              </a>
          </div>
      </section>

      <div style={{height: '1px', backgroundColor: 'var(--color-primary)'}}></div>
      <Contact />
    </div>
  );
};

export default ServiceDetail;