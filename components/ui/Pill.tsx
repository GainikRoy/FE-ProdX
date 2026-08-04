import React from 'react';
import './Pill.css';

const Pill: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <span className={`ui-pill ${className}`}>{children}</span>
);

export default Pill;
