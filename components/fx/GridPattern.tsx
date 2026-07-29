import React from 'react';
import './GridPattern.css';

interface GridPatternProps {
  /** Cell size in px. */
  size?: number;
  /** 0-1. Kept very low — this is texture, not a feature. */
  opacity?: number;
  /** Fade the grid out towards the edges so it never meets the viewport hard. */
  fade?: boolean;
}

/**
 * A faint engineering grid, drawn with two repeating linear gradients rather
 * than an SVG so it costs nothing and scales to any container.
 *
 * Ported from Magic UI's GridPattern. Purely decorative — the parent must be
 * position: relative and should own its own stacking context.
 */
const GridPattern: React.FC<GridPatternProps> = ({
  size = 64,
  opacity = 0.035,
  fade = true,
}) => (
  <div
    className={`grid-pattern${fade ? ' grid-pattern--fade' : ''}`}
    aria-hidden="true"
    style={
      {
        '--grid-size': `${size}px`,
        '--grid-opacity': opacity,
      } as React.CSSProperties
    }
  />
);

export default GridPattern;
