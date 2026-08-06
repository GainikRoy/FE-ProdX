import React from 'react';
import SectionWrapper from './SectionWrapper';
import { PROCESS_STEPS } from '../constants';
import Card from './ui/Card';
import './Process.css';

const Process: React.FC = () => {
  return (
    <SectionWrapper id="process" variant="tint">
      <div className="process-header">
        <h2 className="section-title">A clear, collaborative process</h2>
        <p className="section-subtitle">From first conversation to launch, we make each step visible and considered.</p>
      </div>

      <div className="process-grid">
        {PROCESS_STEPS.map((step, idx) => (
          <Card key={idx} className="process-step">
            <div className="step-number">{step.number}</div>
            <h3 className="step-title">{step.title}</h3>
            <p className="step-desc">{step.description}</p>
          </Card>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default Process;
