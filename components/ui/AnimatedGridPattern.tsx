import React from 'react';
import './AnimatedGridPattern.css';

/**
 * Magic UI's animated-grid treatment, adapted for this CSS-first project.
 * It stays decorative and is hidden from assistive technology.
 */
const AnimatedGridPattern: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`animated-grid-pattern ${className}`} aria-hidden="true">
    <span className="animated-grid-square square-one" />
    <span className="animated-grid-square square-two" />
    <span className="animated-grid-square square-three" />
    <span className="animated-grid-square square-four" />
  </div>
);

export default AnimatedGridPattern;
