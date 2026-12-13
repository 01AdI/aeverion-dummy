import type { CSSProperties } from 'react';
import Link from 'next/link';

export default function Hero() {
  return (
    <header className="ph-hero">
      <div
        className="photo"
        style={
          {
            '--img': "url('/assets/img/services_land.jpg')",
          } as CSSProperties
        }
        aria-hidden="true"
      />
      <div className="shade2" />
      <div className="wrap">
        <div className="crumb">
          <Link href="/">Home</Link> / <Link href="/what-we-do">Services</Link> / Land
        </div>
        <h1>Where opportunity begins.</h1>
        <p className="lead">Land carries value. Understanding its possibilities creates opportunity.</p>
      </div>
    </header>
  );
}
