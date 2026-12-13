import type { CSSProperties } from 'react';
import Link from 'next/link';

export default function Hero() {
  return (
    <header className="ph-hero">
      <div
        className="photo"
        style={
          {
            '--img': "url('/assets/img/approach_home.jpeg')",
          } as CSSProperties
        }
        aria-hidden="true"
      />
      <div className="shade2" />
      <div className="wrap">
        <div className="crumb">
          <Link href="/">Home</Link> / Our Approach
        </div>
        <h1>Ideas for a changing real estate landscape.</h1>
        <p className="lead">Thoughtful observations. Practical questions. Different perspectives.</p>
      </div>
    </header>
  );
}
