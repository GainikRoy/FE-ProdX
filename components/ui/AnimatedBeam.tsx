'use client';

import React, { RefObject, useId, useLayoutEffect, useState } from 'react';
import './AnimatedBeam.css';

type Point = { x: number; y: number };

interface AnimatedBeamProps {
  containerRef: RefObject<HTMLElement | null>;
  fromRef: RefObject<HTMLElement | null>;
  toRef: RefObject<HTMLElement | null>;
  duration?: number;
  delay?: number;
  startColor?: string;
  endColor?: string;
  className?: string;
}

export const AnimatedBeamFlow: React.FC = () => (
  <>
    <svg className="animated-beam animated-beam-flow animated-beam-flow-desktop" viewBox="0 0 1000 300" preserveAspectRatio="none" aria-hidden="true">
      <defs><linearGradient id="flowBeamOne" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#2b2b2b" /><stop offset="100%" stopColor="#8f8880" /></linearGradient><linearGradient id="flowBeamTwo" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#8f8880" /><stop offset="100%" stopColor="#ef2525" /></linearGradient></defs>
      <path d="M 165 106 C 275 106, 390 106, 500 106" className="animated-beam-track" />
      <path d="M 500 106 C 610 106, 725 106, 835 106" className="animated-beam-track" />
      <path d="M 165 106 C 275 106, 390 106, 500 106" className="animated-beam-pulse" stroke="url(#flowBeamOne)" />
      <path d="M 500 106 C 610 106, 725 106, 835 106" className="animated-beam-pulse animated-beam-pulse-delayed" stroke="url(#flowBeamTwo)" />
    </svg>
    <svg className="animated-beam animated-beam-flow animated-beam-flow-mobile" viewBox="0 0 300 1000" preserveAspectRatio="none" aria-hidden="true">
      <defs><linearGradient id="flowBeamMobileOne" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stopColor="#2b2b2b" /><stop offset="100%" stopColor="#8f8880" /></linearGradient><linearGradient id="flowBeamMobileTwo" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stopColor="#8f8880" /><stop offset="100%" stopColor="#ef2525" /></linearGradient></defs>
      <path d="M 44 166 C 44 278, 44 388, 44 500" className="animated-beam-track" />
      <path d="M 44 500 C 44 612, 44 722, 44 834" className="animated-beam-track" />
      <path d="M 44 166 C 44 278, 44 388, 44 500" className="animated-beam-pulse" stroke="url(#flowBeamMobileOne)" />
      <path d="M 44 500 C 44 612, 44 722, 44 834" className="animated-beam-pulse animated-beam-pulse-delayed" stroke="url(#flowBeamMobileTwo)" />
    </svg>
  </>
);

const AnimatedBeam: React.FC<AnimatedBeamProps> = ({
  containerRef,
  fromRef,
  toRef,
  duration = 3.6,
  delay = 0,
  startColor = '#2b2b2b',
  endColor = '#8f8880',
  className = '',
}) => {
  const gradientId = useId().replace(/:/g, '');
  const [points, setPoints] = useState<{ from: Point; to: Point } | null>(null);

  useLayoutEffect(() => {
    let observer: ResizeObserver | undefined;
    let frame = 0;
    let update: (() => void) | undefined;

    const setup = () => {
      const container = containerRef.current;
      const from = fromRef.current;
      const to = toRef.current;
      if (!container || !from || !to) {
        frame = window.requestAnimationFrame(setup);
        return;
      }

      update = () => {
        const containerRect = container.getBoundingClientRect();
        const fromRect = from.getBoundingClientRect();
        const toRect = to.getBoundingClientRect();
        setPoints({
          from: { x: fromRect.left - containerRect.left + fromRect.width / 2, y: fromRect.top - containerRect.top + fromRect.height / 2 },
          to: { x: toRect.left - containerRect.left + toRect.width / 2, y: toRect.top - containerRect.top + toRect.height / 2 },
        });
      };

      update();
      observer = new ResizeObserver(update);
      observer.observe(container);
      observer.observe(from);
      observer.observe(to);
      window.addEventListener('resize', update);
    };

    frame = window.requestAnimationFrame(setup);
    return () => {
      window.cancelAnimationFrame(frame);
      observer?.disconnect();
      if (update) window.removeEventListener('resize', update);
    };
  }, [containerRef, fromRef, toRef]);

  if (!points) return null;

  const horizontal = Math.abs(points.to.x - points.from.x) >= Math.abs(points.to.y - points.from.y);
  const path = horizontal
    ? `M ${points.from.x} ${points.from.y} C ${(points.from.x + points.to.x) / 2} ${points.from.y}, ${(points.from.x + points.to.x) / 2} ${points.to.y}, ${points.to.x} ${points.to.y}`
    : `M ${points.from.x} ${points.from.y} C ${points.from.x} ${(points.from.y + points.to.y) / 2}, ${points.to.x} ${(points.from.y + points.to.y) / 2}, ${points.to.x} ${points.to.y}`;

  return (
    <svg className={`animated-beam ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={startColor} />
          <stop offset="100%" stopColor={endColor} />
        </linearGradient>
      </defs>
      <path d={path} className="animated-beam-track" />
      <path d={path} className="animated-beam-pulse" stroke={`url(#${gradientId})`} style={{ animationDuration: `${duration}s`, animationDelay: `${delay}s` }} />
    </svg>
  );
};

export default AnimatedBeam;
