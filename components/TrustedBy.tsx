'use client';

import React from 'react';
import { MARKET_BRANDS } from '../constants';
import Marquee from './ui/Marquee';
import './TrustedBy.css';

/**
 * Fills the reference template's "trusted by" logo-strip slot. We don't have
 * Each logo is loaded directly from its brand's public favicon. A local
 * monogram remains visible behind it, so every brand retains a clear mark if
 * an external icon is unavailable.
 */
const TrustedBy: React.FC = () => {
  return (
    <div className="trusted-by">
      <div className="container">
        <p className="trusted-by-label">Built with founders, now in the market</p>
      </div>
      <Marquee>
        {MARKET_BRANDS.map((brand) => {
          const brandMark = (
            <>
            <span className="trusted-by-logo-frame" aria-hidden="true">
              <span className="trusted-by-logo-fallback">{brand.mark}</span>
              <img
                className="trusted-by-logo"
                src={brand.logo}
                alt=""
                width="40"
                height="40"
                onError={(event) => {
                  event.currentTarget.style.display = 'none';
                }}
              />
            </span>
            <span>
              <span className="trusted-by-name">{brand.name}</span>
              <span className="trusted-by-sector">{brand.sector}</span>
            </span>
            </>
          );

          return brand.url ? (
            <a key={brand.name} className="trusted-by-item" href={brand.url} target="_blank" rel="noopener noreferrer">
              {brandMark}
            </a>
          ) : (
            <span key={brand.name} className="trusted-by-item trusted-by-item-static">
              {brandMark}
            </span>
          );
        })}
      </Marquee>
    </div>
  );
};

export default TrustedBy;
