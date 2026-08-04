import React from 'react';
import './Reveal.css';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  as?: 'div' | 'li';
  /** Stagger, in ms, applied via animation-delay — only visible where scroll-timelines are supported. */
  delayMs?: number;
}

/**
 * CSS-only scroll reveal (see Reveal.css). No JS, no IntersectionObserver —
 * runs entirely on the compositor via animation-timeline: view().
 */
const Reveal: React.FC<RevealProps> = ({ children, className = '', as = 'div', delayMs }) => {
  const Tag = as;
  return (
    <Tag className={`reveal ${className}`} style={delayMs ? { animationDelay: `${delayMs}ms` } : undefined}>
      {children}
    </Tag>
  );
};

export default Reveal;
