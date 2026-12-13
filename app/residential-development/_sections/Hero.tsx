import type { CSSProperties } from 'react';
import Link from 'next/link';

export default function Hero() {
  return (
    <header className="ph-hero">
      <div
        className="photo alt"
        style={
          {
           '--img': "url('/assets/img/service_resi.jpg')",
          } as CSSProperties
        }
        aria-hidden="true"
      />
      <div className="shade2" />
      <div className="wrap">
        <div className="crumb">
          <Link href="/">Home</Link> / <Link href="/what-we-do">Services</Link> / Residential Development
        </div>
        <h1>From Design to Delivery.</h1>
      </div>
    </header>
  );
}
