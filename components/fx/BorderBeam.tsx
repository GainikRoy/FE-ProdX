import React from 'react';
import './BorderBeam.css';

interface BorderBeamProps {
  /** Seconds for one full circuit. Slower reads as an instrument, faster as decoration. */
  duration?: number;
  /** Border thickness the beam rides on, in px. Match the host element's border. */
  size?: number;
}

/**
 * A light that travels the element's border.
 *
 * Ported from Magic UI's BorderBeam. Implemented as a rotating conic gradient
 * masked to a ring, so it overlays an existing border rather than replacing it.
 *
 * Requires @property support for the angle to interpolate. Where that is
 * missing the gradient simply sits still, and the host element's own border is
 * still there — so the degraded state is the design we already had.
 *
 * The parent must be position: relative.
 */
const BorderBeam: React.FC<BorderBeamProps> = ({ duration = 8, size = 2 }) => {
  const ref = React.useRef<HTMLSpanElement>(null);
  const [inView, setInView] = React.useState(false);

  // Animating a custom property that feeds a conic-gradient repaints this
  // element every frame. That cost is pointless while the box is off-screen,
  // so the animation is parked until it scrolls into view.
  React.useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: '120px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <span
      ref={ref}
      className="border-beam"
      aria-hidden="true"
      style={
        {
          padding: `${size}px`,
          animationDuration: `${duration}s`,
          animationPlayState: inView ? 'running' : 'paused',
        } as React.CSSProperties
      }
    />
  );
};

export default BorderBeam;
