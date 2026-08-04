import React from 'react';
import './GradientBlur.css';

/**
 * Soft blue/pink/peach mesh, matching the reference template's hero wash.
 */
const GradientBlur: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`gradient-blur ${className}`} aria-hidden="true">
    <span className="gradient-blur-blob gradient-blur-blob-a" />
    <span className="gradient-blur-blob gradient-blur-blob-b" />
    <span className="gradient-blur-blob gradient-blur-blob-c" />
  </div>
);

export default GradientBlur;
