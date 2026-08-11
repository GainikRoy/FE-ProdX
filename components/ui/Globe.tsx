'use client';

import createGlobe, { type COBEOptions } from 'cobe';
import { useEffect, useRef } from 'react';
import './Globe.css';

const DEFAULT_CONFIG: COBEOptions = {
  width: 600,
  height: 600,
  devicePixelRatio: 2,
  phi: 0,
  theta: 0.28,
  dark: 1,
  diffuse: 1.15,
  mapSamples: 12000,
  mapBrightness: 5.5,
  baseColor: [0.17, 0.17, 0.17],
  markerColor: [0.94, 0.15, 0.15],
  glowColor: [0.86, 0.85, 0.82],
  markers: [
    { location: [28.4595, 77.0266], size: 0.1 },
    { location: [19.076, 72.8777], size: 0.07 },
    { location: [51.5072, -0.1276], size: 0.05 },
    { location: [25.2048, 55.2708], size: 0.06 },
    { location: [1.3521, 103.8198], size: 0.05 },
    { location: [40.7128, -74.006], size: 0.06 },
  ],
};

type GlobeProps = {
  className?: string;
  config?: COBEOptions;
};

export function Globe({ className = '', config = DEFAULT_CONFIG }: GlobeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerStart = useRef<number | null>(null);
  const pointerOffset = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let phi = 0;
    let width = canvas.offsetWidth;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const onResize = () => { width = canvas.offsetWidth; };
    window.addEventListener('resize', onResize);

    const globe = createGlobe(canvas, {
      ...config,
      width: width * 2,
      height: width * 2,
    });

    let frame = 0;
    const render = () => {
      if (pointerStart.current === null && !reduceMotion) phi += 0.004;
      globe.update({
        phi: phi + pointerOffset.current,
        width: width * 2,
        height: width * 2,
      });
      frame = requestAnimationFrame(render);
    };
    render();

    requestAnimationFrame(() => canvas.classList.add('is-ready'));
    return () => {
      cancelAnimationFrame(frame);
      globe.destroy();
      window.removeEventListener('resize', onResize);
    };
  }, [config]);

  const finishInteraction = () => {
    pointerStart.current = null;
    if (canvasRef.current) canvasRef.current.style.cursor = 'grab';
  };

  return (
    <canvas
      ref={canvasRef}
      className={`magic-globe ${className}`}
      onPointerDown={(event) => {
        pointerStart.current = event.clientX;
        event.currentTarget.setPointerCapture(event.pointerId);
        event.currentTarget.style.cursor = 'grabbing';
      }}
      onPointerMove={(event) => {
        if (pointerStart.current !== null) {
          pointerOffset.current += (event.clientX - pointerStart.current) / 900;
          pointerStart.current = event.clientX;
        }
      }}
      onPointerUp={finishInteraction}
      onPointerCancel={finishInteraction}
      aria-label="Interactive rotating globe"
      role="img"
    />
  );
}
