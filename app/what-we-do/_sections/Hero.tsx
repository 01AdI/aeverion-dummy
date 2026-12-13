import type { CSSProperties } from 'react';
import Link from 'next/link';

export default function Hero() {
  return (
    <header className="ph-hero">
      <div
        className="photo"
        style={
          {
            '--img': "url('/assets/img/services-home.avif')",
          } as CSSProperties
        }
        aria-hidden="true"
      />
      <div className="shade2" />
      <div className="wrap">
        <div className="crumb">
          <Link href="/">Home</Link> / Services
        </div>
        <h1>Two businesses. One real estate perspective</h1>
      </div>
    </header>
  );
}
