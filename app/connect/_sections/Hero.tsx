import type { CSSProperties } from 'react';
import Link from 'next/link';

export default function Hero() {
  return (
    <header className="ph-hero">
      <div
        className="photo"
        style={
          {
            '--img': "url('/assets/img/career_home.avif')",
          } as CSSProperties
        }
        aria-hidden="true"
      />
      <div className="wrap">
        <div className="crumb">
          <Link href="/">Home</Link> / Connect
        </div>
        <h1>The right opportunities begin with the right conversations.</h1>
      </div>
    </header>
  );
}
