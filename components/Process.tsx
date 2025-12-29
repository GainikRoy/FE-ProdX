import React from 'react';
import SectionWrapper from './SectionWrapper';
import { PROCESS_STEPS } from '../constants';
import './Process.css';

const Process: React.FC = () => {
  return (
    <SectionWrapper id="process" variant="dark">
      <div style={{marginBottom: '4rem'}}>
        <h2 className="section-title">Our Process</h2>
        <p style={{fontSize: '1.2rem', opacity: 0.7}}>From concept to launch in 4 steps.</p>
      </div>

      <div className="process-grid">
        {PROCESS_STEPS.map((step, idx) => (
          <div key={idx} className="process-step">
            <div className="step-number">{step.number}</div>
            <h3 className="step-title">{step.title}</h3>
            <p className="step-desc">{step.description}</p>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default Process;