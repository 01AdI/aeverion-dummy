'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** Floating "Connect With Us" / back-to-top bar. Hidden on the Connect page itself. */
export default function BottomBar() {
  const p = (usePathname() || '').replace(/\/$/, '');
  if (p === '/connect') return null;
  return (
    <div className="bb" role="region" aria-label="Quick actions">
      <Link className="c" href="/connect">
        Connect With Us
      </Link>
      <button className="u off" aria-label="Back to top">
        &uarr;
      </button>
    </div>
  );
}
