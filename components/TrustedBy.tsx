import React from 'react';
import { WORK_PROJECTS } from '../constants';
import Marquee from './ui/Marquee';
import './TrustedBy.css';

/**
 * Fills the reference template's "trusted by" logo-strip slot. We don't have
 * real client logos on file, so this uses the three real ProdXStudio
 * projects already in WORK_PROJECTS as a wordmark strip instead — no
 * fabricated names or logos.
 */
const TrustedBy: React.FC = () => {
  return (
    <div className="trusted-by">
      <div className="container">
        <p className="trusted-by-label">Live in the market today</p>
      </div>
      <Marquee>
        {WORK_PROJECTS.map((project) => (
          <span key={project.name} className="trusted-by-item">
            <span className="trusted-by-name">{project.name}</span>
            <span className="trusted-by-sector">{project.sector}</span>
          </span>
        ))}
      </Marquee>
    </div>
  );
};

export default TrustedBy;
