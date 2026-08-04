import React from 'react';
import SectionWrapper from './SectionWrapper';
import { CONTRAINDICATIONS, CONTRA_CONTENT } from '../constants';
import Pill from './ui/Pill';
import './Contraindications.css';

const Contraindications: React.FC = () => {
  return (
    <SectionWrapper id="contraindications" variant="tint">
      <div className="contra-box" role="note" aria-label="Contraindications">
        <div className="contra-head">
          <Pill>{CONTRA_CONTENT.eyebrow}</Pill>
          <h2 className="contra-title">{CONTRA_CONTENT.title}</h2>
        </div>

        <ol className="contra-list">
          {CONTRAINDICATIONS.map((item, idx) => (
            <li key={idx} className="contra-item">
              <span className="contra-marker">{String(idx + 1).padStart(2, '0')}</span>
              <div>
                <p className="contra-condition">{item.condition}</p>
                <p className="contra-advice">{item.advice}</p>
              </div>
            </li>
          ))}
        </ol>

        <p className="contra-footnote">{CONTRA_CONTENT.footnote}</p>
      </div>
    </SectionWrapper>
  );
};

export default Contraindications;
