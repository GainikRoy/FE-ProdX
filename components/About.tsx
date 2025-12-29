import React from 'react';
import SectionWrapper from './SectionWrapper';
import { ABOUT_CONTENT } from '../constants';
import './About.css';

const About: React.FC = () => {
  return (
    <SectionWrapper id="about" variant="light">
      <div className="about-grid">
        <div className="about-left">
           <h2 className="section-title">
            {ABOUT_CONTENT.title}
          </h2>
          <div className="about-divider"></div>
        </div>
        <div>
          <p className="about-desc">
            {ABOUT_CONTENT.description}
          </p>
          <div className="about-quote-box">
             <p className="about-quote">
              "{ABOUT_CONTENT.tagline}"
             </p>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default About;