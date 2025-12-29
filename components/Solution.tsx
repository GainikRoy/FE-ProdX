import React from 'react';
import SectionWrapper from './SectionWrapper';
import { SERVICES } from '../constants';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import './Solution.css';

const Solution: React.FC = () => {
  return (
    <SectionWrapper id="services" variant="light">
       <div style={{textAlign: 'center', marginBottom: '4rem'}}>
        <h2 className="section-title" style={{color: 'var(--color-primary)'}}>Our Services</h2>
        <p style={{fontSize: '1.2rem', color: 'rgba(43, 43, 43, 0.7)'}}>End-to-end product development for startups.</p>
      </div>

      <div className="services-grid">
        {SERVICES.map((col, idx) => (
          <div key={idx} className="service-card">
            <div className="service-title">
              {col.title}
            </div>
            <p className="service-desc">
              {col.description}
            </p>
            <ul className="service-details">
              {col.details.map((detail, dIdx) => (
                <li key={dIdx} className="service-detail-item">
                  <span className="dot"></span>
                  {detail}
                </li>
              ))}
            </ul>
            <div style={{marginTop: 'auto', paddingTop: '2rem'}}>
                <Link to={`/service/${col.id}`} className="service-link">
                    Learn More <ArrowRight size={16} />
                </Link>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default Solution;