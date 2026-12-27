'use client';

import React from 'react';
import { motion, useReducedMotion, type Variants } from 'motion/react';

interface BlurFadeProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  offset?: number;
  blur?: number;
  amount?: number;
  as?: 'div' | 'section' | 'li';
  /** Set false for above-the-fold LCP text: an opacity-0 start delays LCP until JS runs. */
  fade?: boolean;
}

/**
 * Entrance transition: opacity + slight rise + a short blur pull.
 * Honours prefers-reduced-motion by rendering the resting state immediately.
 */
const BlurFade: React.FC<BlurFadeProps> = ({
  children,
  className,
  delay = 0,
  offset = 16,
  blur = 4,
  amount = 0.25,
  as = 'div',
  fade = true,
}) => {
  const reduce = useReducedMotion();
  const [animating, setAnimating] = React.useState(true);

  const variants: Variants = {
    hidden: { ...(fade ? { opacity: 0 } : {}), y: offset, filter: `blur(${blur}px)` },
    visible: { opacity: 1, y: 0, filter: 'blur(0px)' },
  };

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  const MotionTag = motion[as];

  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
      variants={variants}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      onAnimationComplete={() => setAnimating(false)}
      style={animating ? { willChange: 'opacity, transform, filter' } : undefined}
    >
      {children}
    </MotionTag>
  );
};

export default BlurFade;
