import React from 'react';
import SectionWrapper from './SectionWrapper';
import { SYMPTOMS, SYMPTOMS_CONTENT } from '../constants';
import BlurFade from './fx/BlurFade';
import TextReveal from './fx/TextReveal';
import Card from './ui/Card';
import Pill from './ui/Pill';
import { Compass, TrendingDown, MessageSquareX, Wallet } from 'lucide-react';
import './Symptoms.css';

/** One icon per symptom, in order — purely decorative, matches the reference's graphic-plus-label card pattern. */
const SYMPTOM_ICONS = [Compass, TrendingDown, MessageSquareX, Wallet];

const Symptoms: React.FC = () => {
  return (
    <SectionWrapper id="symptoms" variant="tint">
      <div className="symptoms-header">
        <Pill>{SYMPTOMS_CONTENT.eyebrow}</Pill>
        <h2 className="section-title">{SYMPTOMS_CONTENT.title}</h2>
        <p className="section-subtitle">{SYMPTOMS_CONTENT.subtitle}</p>
      </div>

      <div className="symptoms-grid">
        {SYMPTOMS.map((item, idx) => {
          const Icon = SYMPTOM_ICONS[idx];
          return (
          <BlurFade key={idx} delay={idx * 0.08} amount={0.3}>
            <Card className="symptom-card">
              <span className="symptom-icon-badge">
                <Icon size={20} />
              </span>
              <span className="symptom-index">{String(idx + 1).padStart(2, '0')}</span>
              <p className="symptom-complaint">
                <TextReveal text={item.complaint} />
              </p>
              <p className="symptom-cause">
                <span className="symptom-cause-label">Cause</span>
                {item.cause}
              </p>
            </Card>
          </BlurFade>
          );
        })}
      </div>
    </SectionWrapper>
  );
};

export default Symptoms;
