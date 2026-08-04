'use client';

import React, { useEffect } from 'react';
import type Lenis from 'lenis';

/**
 * Module-level handle so anchor-nav code (Navbar, ScrollToTop) can drive the
 * same Lenis instance for animated jumps (lenis.scrollTo).
 */
export const lenisRef: { current: Lenis | null } = { current: null };

/**
 * Lenis is deliberately NOT smoothing regular wheel/trackpad scrolling here.
 * Any lerp-based interpolation (even at a high lerp value) adds a per-frame
 * "catch up" lag versus native scrolling, which is what actually read as
 * slow — native scroll is already fast and, on trackpads, already has its
 * own OS-level inertia. Lenis is kept alive only to power the eased
 * lenis.scrollTo() jump used by nav-anchor clicks (Navbar, ScrollToTop) —
 * that's the one place an animated scroll is actually wanted.
 *
 * Disabled outright under prefers-reduced-motion, same as before.
 *
 * Construction is deferred off the initial mount tick (see below) — a real,
 * measured bug: Lenis's constructor synchronously reads document dimensions,
 * which forces the browser to flush layout for the whole page while React is
 * still mid-mount and Hero's motion elements are applying their own initial
 * inline styles in the same tick. A profiling trace attributed a 50-150ms
 * forced reflow directly to this collision, and it correlated with most of
 * the page's ~1.1s LCP render delay. Constructing Lenis only after the
 * browser has had a chance to paint avoids competing with that first paint.
 */
const SmoothScroll: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    let lenis: Lenis | null = null;
    let frame: number;

    const init = async () => {
      const { default: LenisCtor } = await import('lenis');
      lenis = new LenisCtor({
        smoothWheel: false,
        syncTouch: false,
        duration: 0.9,
        easing: (t: number) => 1 - Math.pow(1 - t, 3),
      });
      lenisRef.current = lenis;

      const raf = (time: number) => {
        lenis?.raf(time);
        frame = requestAnimationFrame(raf);
      };
      frame = requestAnimationFrame(raf);
    };

    // requestIdleCallback (with a setTimeout fallback for Safari) lets the
    // browser finish its first paint before Lenis ever touches the DOM.
    const hasIdleCallback = typeof window.requestIdleCallback === 'function';
    const idleId = hasIdleCallback ? window.requestIdleCallback(init) : window.setTimeout(init, 200);

    return () => {
      if (hasIdleCallback) window.cancelIdleCallback(idleId as number);
      else window.clearTimeout(idleId as number);
      if (frame) cancelAnimationFrame(frame);
      lenis?.destroy();
      lenisRef.current = null;
    };
  }, []);

  return <>{children}</>;
};

export default SmoothScroll;
