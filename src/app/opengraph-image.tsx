import { ImageResponse } from 'next/og';
import { heroData } from '@/data/profile';

export const alt = `${heroData.name} — cybersecurity portfolio`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: 90,
          background: '#090B0A',
          borderLeft: '16px solid #26890D',
        }}
      >
        <div style={{ display: 'flex', fontSize: 32, color: '#A3E635' }}>$ whoami</div>
        <div style={{ display: 'flex', marginTop: 24, fontSize: 92, color: '#FFFFFF' }}>{heroData.name}</div>
        <div style={{ display: 'flex', marginTop: 16, fontSize: 36, color: '#6FB854' }}>{heroData.roles}</div>
        <div style={{ display: 'flex', marginTop: 40, fontSize: 30, color: '#9CA3AF' }}>{heroData.headline}</div>
      </div>
    ),
    size,
  );
}
