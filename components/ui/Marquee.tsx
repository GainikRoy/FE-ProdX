import React from 'react';
import './Marquee.css';

const COPIES = 6;

/** Pure-CSS marquee with enough repeated groups to stay filled on wide screens. */
const Marquee: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="ui-marquee">
    <div className="ui-marquee-track">
      {Array.from({ length: COPIES }, (_, index) => (
        <div
          className="ui-marquee-group"
          aria-hidden={index === 0 ? undefined : true}
          inert={index === 0 ? undefined : true}
          key={index}
        >
          {children}
        </div>
      ))}
    </div>
  </div>
);

export default Marquee;
