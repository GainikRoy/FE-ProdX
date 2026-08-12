import { ImageResponse } from 'next/og';

export const alt = 'ProdX Studio — your product and technology team before you build one';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const dynamic = 'force-static';

export default function OpenGraphImage() {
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
        <div
          style={{
            position: 'absolute',
            inset: '-150px -80px auto auto',
            width: 520,
            height: 520,
            borderRadius: '50%',
            border: '2px solid rgba(43,43,43,.08)',
            boxShadow: '0 0 0 80px rgba(43,43,43,.025), 0 0 0 160px rgba(43,43,43,.018)',
          }}
        />
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 25, fontWeight: 700 }}>
          <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#e73524' }} />
          ProdX Studio
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 1020 }}>
          <div style={{ fontSize: 76, lineHeight: .96, letterSpacing: '-4px', fontWeight: 750 }}>
            Your product &amp; technology team—before you build one.
          </div>
          <div style={{ marginTop: 30, fontSize: 23, color: 'rgba(43,43,43,.65)' }}>
            Fractional CTO · Product · UX · Engineering · Launch · Scale
          </div>
        </div>
      </div>
    ),
    size,
  );
}
