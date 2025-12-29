import React from 'react';
import SectionWrapper from './SectionWrapper';
import { WHY_US } from '../constants';
import { Check } from 'lucide-react';
import './WhyUs.css';

const WhyUs: React.FC = () => {
  return (
    <SectionWrapper id="why-us" variant="dark">
      <div className="why-layout">
        <div className="why-left">
           <div className="why-sticky">
             <h2 className="section-title">Why Us?</h2>
             <p style={{fontSize: '1.2rem', opacity: 0.7}}>We are partners, not just vendors.</p>
           </div>
        </div>
        
        <div className="why-right">
          {WHY_US.map((item, idx) => (
            <div key={idx} className="why-item">
              <div>
                <h3 className="why-item-title">{item.title}</h3>
                <p className="why-item-desc">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default WhyUs;