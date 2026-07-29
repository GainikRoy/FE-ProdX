import React from 'react';
import SectionWrapper from './SectionWrapper';
import { PROBLEM_POINTS } from '../constants';
import { AlertCircle, XOctagon } from 'lucide-react';
import './Problem.css';

const Problem: React.FC = () => {
  return (
    <SectionWrapper id="problem" variant="dark">
      <div className="problem-header">
        <h2 className="section-title">The Challenge</h2>
        <p style={{opacity: 0.7, fontSize: '1.2rem'}}>Why the first version is structurally hard to get built.</p>
      </div>

      <div className="problem-grid">
        <div className="problem-list">
          {PROBLEM_POINTS.map((point, index) => (
            <div key={index} className="problem-item">
              <div className="problem-icon">
                <AlertCircle size={20} />
              </div>
              <p className="problem-text">{point}</p>
            </div>
          ))}
        </div>

        <div className="problem-visual">
          <div className="circle-visual">
            <div className="visual-text">
              Tech Gap<br />
              <span style={{opacity: 0.5, fontSize: '0.8em'}}>is expensive</span>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Problem;