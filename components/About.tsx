import React from 'react';
import SectionWrapper from './SectionWrapper';
import { ABOUT_CONTENT } from '../constants';
import './About.css';

const About: React.FC = () => {
  return (
    <SectionWrapper id="about" variant="base">
      <div className="about-grid">
        <div className="about-text">
          <h2 className="section-title">{ABOUT_CONTENT.title}</h2>
          <p className="about-desc">{ABOUT_CONTENT.description}</p>
          <div className="about-quote-box">
            <p className="about-quote">"{ABOUT_CONTENT.tagline}"</p>
          </div>
        </div>
        <div className="about-visual" aria-hidden="true">
          <span className="about-visual-badge">PX</span>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default About;
