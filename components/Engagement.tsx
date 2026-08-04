import React from 'react';
import SectionWrapper from './SectionWrapper';
import { ENGAGEMENT_MODELS, ENGAGEMENT_CONTENT } from '../constants';
import { Check } from 'lucide-react';
import Card from './ui/Card';
import Pill from './ui/Pill';
import './Engagement.css';

const Engagement: React.FC = () => {
  return (
    <SectionWrapper id="engagement" variant="base">
      <div className="engagement-header">
        <Pill>{ENGAGEMENT_CONTENT.eyebrow}</Pill>
        <h2 className="section-title">{ENGAGEMENT_CONTENT.title}</h2>
        <p className="section-subtitle">{ENGAGEMENT_CONTENT.subtitle}</p>
      </div>

      <div className="engagement-grid">
        {ENGAGEMENT_MODELS.map((item, idx) => (
          <Card key={idx} className="engagement-card">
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
          </Card>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default Engagement;
