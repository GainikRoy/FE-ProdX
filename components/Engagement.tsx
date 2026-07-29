import React from 'react';
import SectionWrapper from './SectionWrapper';
import { ENGAGEMENT_MODELS, ENGAGEMENT_CONTENT } from '../constants';
import { Check } from 'lucide-react';
import './Engagement.css';

const Engagement: React.FC = () => {
  return (
    <SectionWrapper id="engagement" variant="light">
      <div style={{textAlign: 'center', marginBottom: '4rem'}}>
        <span style={{display: 'block', marginBottom: '1rem', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '3px', textTransform: 'uppercase', color: 'rgba(43, 43, 43, 0.55)'}}>{ENGAGEMENT_CONTENT.eyebrow}</span>
        <h2 className="section-title" style={{color: 'var(--color-primary)'}}>{ENGAGEMENT_CONTENT.title}</h2>
        <p style={{fontSize: '1.2rem', color: 'rgba(43, 43, 43, 0.7)'}}>{ENGAGEMENT_CONTENT.subtitle}</p>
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