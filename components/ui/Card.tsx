import React from 'react';
import './Card.css';

const Card: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <div className={`ui-card ${className}`}>{children}</div>
);

export default Card;
