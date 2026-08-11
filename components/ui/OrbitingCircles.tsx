import React from 'react';
import './OrbitingCircles.css';

interface OrbitingCirclesProps {
  children: React.ReactNode;
  radius?: number;
  duration?: number;
  reverse?: boolean;
  className?: string;
}

const OrbitingCircles: React.FC<OrbitingCirclesProps> = ({ children, radius = 160, duration = 20, reverse = false, className = '' }) => {
  const items = React.Children.toArray(children);
  return (
    <div className={`orbiting-circles ${className}`} aria-hidden="true">
      <div className="orbiting-circles-path" style={{ width: radius * 2, height: radius * 2 }} />
      {items.map((child, index) => (
        <div
          className={`orbiting-circle-item ${reverse ? 'is-reverse' : ''}`}
          key={index}
          style={{
            '--orbit-angle': `${(360 / items.length) * index}deg`,
            '--orbit-radius': `${radius}px`,
            '--orbit-duration': `${duration}s`,
          } as React.CSSProperties}
        >
          {child}
        </div>
      ))}
    </div>
  );
};

export default OrbitingCircles;
