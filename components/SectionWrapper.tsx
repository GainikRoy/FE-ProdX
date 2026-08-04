import React from 'react';
import Reveal from './ui/Reveal';
import './SectionWrapper.css';

interface SectionWrapperProps {
  id?: string;
  children: React.ReactNode;
  className?: string;
  /** 'base' = page background, 'tint' = the cream alt-background. Replaces the old dark/light split — this template has no dark sections. */
  variant?: 'base' | 'tint';
}

const SectionWrapper: React.FC<SectionWrapperProps> = ({ id, children, className = '', variant = 'base' }) => {
  return (
    <section id={id} className={`section-wrapper ${variant} ${className}`}>
      <div className="container">
        <Reveal className="wrapper-content">{children}</Reveal>
      </div>
    </section>
  );
};

export default SectionWrapper;
