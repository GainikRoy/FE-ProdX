import React from 'react';
import SectionWrapper from './SectionWrapper';
import { ENGAGEMENT_MODELS } from '../constants';
import { Check } from 'lucide-react';
import './Engagement.css';

const Engagement: React.FC = () => {
  return (
    <SectionWrapper id="engagement" variant="light">
      <div style={{textAlign: 'center', marginBottom: '4rem'}}>
        <h2 className="section-title" style={{color: 'var(--color-primary)'}}>Engagement Models</h2>
        <p style={{fontSize: '1.2rem', color: 'rgba(43, 43, 43, 0.7)'}}>Flexible options that fit your startup stage.</p>
      </div>
      
      <div className="engagement-grid">
        {ENGAGEMENT_MODELS.map((item, idx) => (
          <div key={idx} className="engagement-card">
             <h3 className="engagement-title">{item.title}</h3>
             <span className="engagement-subtitle">{item.subtitle}</span>
             
             <ul className="engagement-features">
               {item.features.map((feat, fIdx) => (
                 <li key={fIdx} className="engagement-item">
                   <div className="engagement-check">
                     <Check size={12} />
                   </div>
                   {feat}
                 </li>
               ))}
             </ul>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default Engagement;