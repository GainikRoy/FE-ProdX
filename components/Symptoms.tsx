import React from 'react';
import SectionWrapper from './SectionWrapper';
import { SYMPTOMS, SYMPTOMS_CONTENT } from '../constants';
import BlurFade from './fx/BlurFade';
import TextReveal from './fx/TextReveal';
import './Symptoms.css';

const Symptoms: React.FC = () => {
  return (
    <SectionWrapper id="symptoms" variant="dark">
      <div className="symptoms-header">
        <span className="symptoms-eyebrow">{SYMPTOMS_CONTENT.eyebrow}</span>
        <h2 className="section-title">{SYMPTOMS_CONTENT.title}</h2>
        <p className="symptoms-subtitle">{SYMPTOMS_CONTENT.subtitle}</p>
      </div>

      <div className="symptoms-list">
        {SYMPTOMS.map((item, idx) => (
          <BlurFade key={idx} className="symptom" amount={0.4} offset={20}>
            <span className="symptom-index">{String(idx + 1).padStart(2, '0')}</span>
            <div className="symptom-body">
              <p className="symptom-complaint">
                <TextReveal text={item.complaint} />
              </p>
              <p className="symptom-cause">
                <span className="symptom-cause-label">Cause</span>
                {item.cause}
              </p>
            </div>
          </BlurFade>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default Symptoms;
