import type { CSSProperties } from 'react';
import Link from 'next/link';

const photo = {
  '--img': "url('/assets/img/career_home.avif')",
} as CSSProperties;

export default function Hero() {
  return (
    <header className="ph-hero">
      <div className="photo" style={photo} aria-hidden="true" />
      <div className="wrap">
        <div className="crumb">
          <Link href="/">Home</Link> / Careers
        </div>
        <h1>Build the next chapter of real estate with us.</h1>
        <p className="lead">
          We are always glad to meet thoughtful people who care about markets, development and the decisions that shape them.
        </p>
      </div>
    </header>
  );
}
