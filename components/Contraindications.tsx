import React from 'react';
import SectionWrapper from './SectionWrapper';
import { CONTRAINDICATIONS, CONTRA_CONTENT } from '../constants';
import BorderBeam from './fx/BorderBeam';
import './Contraindications.css';

const Contraindications: React.FC = () => {
  return (
    <SectionWrapper id="contraindications" variant="dark">
      <div className="contra-box" role="note" aria-label="Contraindications">
        <BorderBeam duration={9} size={2} />

        <div className="contra-head">
          <span className="contra-eyebrow">{CONTRA_CONTENT.eyebrow}</span>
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
