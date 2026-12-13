import type { CSSProperties } from 'react';
import Link from 'next/link';

export default function Hero() {
  return (
    <header className="ph-hero">
      <div
        className="photo alt"
        style={
          {
            '--img': "url('/assets/img/about-home4.jpeg')",
          } as CSSProperties
        }
        aria-hidden="true"
      />
      <div className="shade2" />
      <div className="wrap">
        <div className="crumb">
          <Link href="/">Home</Link> / About Us
        </div>
        <h1>Created around a simple observation.</h1>
      </div>
    </header>
  );
}
