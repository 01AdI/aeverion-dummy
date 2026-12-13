'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NAV } from '@/lib/site';

/** Which top-level nav item a path belongs to (Land and Residential sit under Services, articles under Our Approach). */
export function currentOf(pathname: string | null): string | null {
  const p = (pathname || '/').replace(/\/$/, '') || '/';
  if (p === '/') return null;
  if (['/what-we-do', '/land', '/residential-development'].some((x) => p.startsWith(x))) return '/what-we-do';
  if (p.startsWith('/our-approach')) return '/our-approach';
  return p;
}

export const Logo = () => (
  <svg viewBox="0 0 128.1 28.2" role="img" aria-label="Aeverion">
    <use href="#av-logo" />
  </svg>
);

export default function Header() {
  const cur = currentOf(usePathname());
  const item = (n: (typeof NAV)[number]) => (
    <Link key={n.href} href={n.href} aria-current={cur === n.href ? 'page' : undefined}>
      {n.short}
    </Link>
  );
  // Header order in the approved design: About, Services | logo | Our Approach
  const [wwd, approach, about] = NAV;
  return (
    <>
      <div className="hd">
        <div className="in">
          <div className="side l">
            <button className="mt" aria-expanded="false" aria-controls="menu">
              <i />
              <span>Menu</span>
            </button>
            <nav aria-label="Main">
              {item(about)}
              {item(wwd)}
            </nav>
          </div>
          <Link className="logo" href="/" aria-label="Aeverion, home">
            <Logo />
          </Link>
          <div className="side r">
            <nav aria-label="More">
              {item(approach)}
            </nav>
            <Link className="cn" href="/connect">
              Connect
            </Link>
          </div>
        </div>
      </div>
      <div className="scrim" />
      <div className="mp" id="menu" role="dialog" aria-label="Menu">
        <div className="top">
          <Link className="logo" href="/" aria-label="Aeverion, home">
            <Logo />
          </Link>
          <button className="x">Close</button>
        </div>
        <ul>
          {[about, wwd, approach].map((n) => (
            <li key={n.href}>{item(n)}</li>
          ))}
          <li>
            <Link href="/careers" aria-current={cur === '/careers' ? 'page' : undefined}>
              Careers
            </Link>
          </li>
          <li>
            <Link href="/connect" aria-current={cur === '/connect' ? 'page' : undefined}>
              Connect With Us
            </Link>
          </li>
        </ul>
      </div>
    </>
  );
}
