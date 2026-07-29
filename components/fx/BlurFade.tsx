import React from 'react';
import { motion, useReducedMotion, type Variants } from 'framer-motion';

interface BlurFadeProps {
  children: React.ReactNode;
  className?: string;
  /** Seconds to wait before animating in. */
  delay?: number;
  /** Vertical travel in px. */
  offset?: number;
  /** Blur radius in px at rest. */
  blur?: number;
  /** Fraction of the element that must be visible before it fires. */
  amount?: number;
  as?: 'div' | 'section' | 'li';
}

/**
 * Entrance transition: opacity + slight rise + a short blur pull.
 * Ported from Magic UI's BlurFade, rewritten for framer-motion without Tailwind.
 *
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
}) => {
  const reduce = useReducedMotion();
  const [animating, setAnimating] = React.useState(true);

  const variants: Variants = {
    hidden: { opacity: 0, y: offset, filter: `blur(${blur}px)` },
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
      // Hint only while the animation is live. Left on permanently, will-change
      // keeps the element on its own layer and wastes memory on every card.
      style={animating ? { willChange: 'opacity, transform, filter' } : undefined}
    >
      {children}
    </MotionTag>
  );
};

export default BlurFade;
