'use client';

import React from 'react';
import { motion, useReducedMotion, type Variants } from 'motion/react';

interface TextRevealProps {
  text: string;
  className?: string;
  stagger?: number;
  delay?: number;
}

const container = (stagger: number, delay: number): Variants => ({
  hidden: {},
  visible: {
    transition: { staggerChildren: stagger, delayChildren: delay },
  },
});

const word: Variants = {
  hidden: { opacity: 0.12, y: '0.18em' },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

/**
 * Word-by-word reveal on scroll-into-view. Fires once on entry rather than
 * driving off scroll progress, so it never hijacks the scroll position.
 */
const TextReveal: React.FC<TextRevealProps> = ({ text, className, stagger = 0.045, delay = 0 }) => {
  const reduce = useReducedMotion();

  if (reduce) {
    return <span className={className}>{text}</span>;
  }

  return (
    <motion.span
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.6 }}
      variants={container(stagger, delay)}
      aria-label={text}
    >
      {text.split(' ').map((w, i) => (
        <motion.span
          key={`${w}-${i}`}
          variants={word}
          aria-hidden="true"
          style={{ display: 'inline-block', whiteSpace: 'pre' }}
        >
          {w}
          {i < text.split(' ').length - 1 ? ' ' : ''}
        </motion.span>
      ))}
    </motion.span>
  );
};

export default TextReveal;
