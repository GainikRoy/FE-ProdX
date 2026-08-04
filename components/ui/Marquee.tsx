import React from 'react';
import './Marquee.css';

/**
 * Pure-CSS infinite marquee — no JS, no extra package. Duplicates the
 * children once so the track can loop seamlessly at -50%.
 */
const Marquee: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="ui-marquee">
    <div className="ui-marquee-track">
      <div className="ui-marquee-group">{children}</div>
      <div className="ui-marquee-group" aria-hidden="true">{children}</div>
    </div>
  </div>
);

export default Marquee;
