import React from 'react';
import SectionWrapper from './SectionWrapper';
import { WHY_US } from '../constants';
import './WhyUs.css';

const WhyUs: React.FC = () => {
  return (
    <SectionWrapper id="why-us" variant="tint">
      <div className="why-layout">
        <div className="why-left">
          <div className="why-sticky">
            <h2 className="section-title">Why work with us?</h2>
            <p className="section-subtitle">A collaborative product partner from first idea to first launch.</p>
          </div>
        </div>

        <div className="why-right">
          {WHY_US.map((item, idx) => (
            <div key={idx} className="why-item">
              <h3 className="why-item-title">{item.title}</h3>
              <p className="why-item-desc">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default WhyUs;
