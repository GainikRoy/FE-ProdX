import { ImageResponse } from 'next/og';

// A route handler (not the opengraph-image file convention) so the static export
// writes a file ending in .png, which the host then serves as image/png.
const size = { width: 1200, height: 630 };

// Concentric circles centred off the top-right corner. Satori ignores `inset`
// and clips large box-shadow spreads, so each ring is its own element.
const RINGS = [
  { diameter: 840, background: 'rgba(43,43,43,.018)' },
  { diameter: 680, background: 'rgba(43,43,43,.025)' },
  { diameter: 520, background: '#faf8f4', border: '2px solid rgba(43,43,43,.08)' },
];
const RING_CENTER = { x: 1020, y: 110 };

export const dynamic = 'force-static';

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '68px 76px',
          background: '#faf8f4',
          color: '#2b2b2b',
          fontFamily: 'sans-serif',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {RINGS.map(({ diameter, ...ring }) => (
          <div
            key={diameter}
            style={{
              position: 'absolute',
              top: RING_CENTER.y - diameter / 2,
              left: RING_CENTER.x - diameter / 2,
              width: diameter,
              height: diameter,
              borderRadius: '50%',
              ...ring,
            }}
          />
        ))}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 25, fontWeight: 700 }}>
          <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#e73524' }} />
          ProdX Studio
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 1020 }}>
          <div style={{ fontSize: 76, lineHeight: .96, letterSpacing: '-4px', fontWeight: 750 }}>
            Fractional CTO &amp; product team for startups.
          </div>
          <div style={{ marginTop: 30, fontSize: 23, color: 'rgba(43,43,43,.65)' }}>
            Strategy · Product · UX · Engineering · Launch · Scale
          </div>
        </div>
      </div>
    ),
    size,
  );
}
