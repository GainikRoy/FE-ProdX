import React from 'react';
import SectionWrapper from './SectionWrapper';
import { SERVICES } from '../constants';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Card from './ui/Card';
import './Solution.css';

const Solution: React.FC = () => {
  return (
    <SectionWrapper id="services" variant="base">
      <div className="solution-header">
        <h2 className="section-title">How we can help</h2>
        <p className="section-subtitle">Practical support across the product journey, from early thinking to launch and beyond.</p>
      </div>

      <div className="services-grid">
        {SERVICES.map((col, idx) => (
          <Card key={idx} className="service-card">
            <div className="service-title">{col.title}</div>
            <p className="service-desc">{col.description}</p>
            <ul className="service-details">
              {col.details.map((detail, dIdx) => (
                <li key={dIdx} className="service-detail-item">
                  <span className="dot"></span>
                  {detail}
                </li>
              ))}
            </ul>
            <Link href={`/service/${col.id}`} className="service-link">
              Learn More <ArrowRight size={16} />
            </Link>
          </Card>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default Solution;
