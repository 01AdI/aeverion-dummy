import Link from 'next/link';
import { Logo } from './Header';

const COLS: { head: string; href: string; links: [string, string][] }[] = [
  { head: 'Services', href: '/what-we-do', links: [['Land', '/land'], ['Residential Development', '/residential-development']] },
  {
    head: 'About Us',
    href: '/about',
    links: [['About Aeverion', '/about'], ['How We Think', '/about#how-we-think'], ['Leadership', '/about#leadership'], ['Careers', '/careers']],
  },
  {
    head: 'Our Approach',
    href: '/our-approach',
    links: [
      ['Land & Opportunity', '/our-approach#land-and-opportunity'],
      ['Development Strategy', '/our-approach#development-strategy'],
      ['Brand & Market', '/our-approach#brand-and-market'],
      ['Sales & Performance', '/our-approach#sales-and-performance'],
      ['Customer', '/our-approach#customer'],
    ],
  },
  {
    head: 'Connect',
    href: '/connect',
    links: [['Land Opportunities', '/connect#land'], ['Residential Development', '/connect#residential'], ['Strategic Partnerships', '/connect#partnership'], ['Corporate Enquiries', '/connect#corporate']],
  },
];

export default function Footer() {
  return (
    <footer className="ft">
      <div className="wrap">
        <div className="grid">
          <div>
            <Link className="logo" href="/" aria-label="Aeverion, home">
              <Logo />
            </Link>
            <p style={{ margin: '14px 0 0', maxWidth: 260, fontSize: 14 }}>Building value across the real estate journey.</p>
          </div>
          {COLS.map((c) => (
            <div key={c.head}>
              <div className="up">
                <Link href={c.href}>{c.head}</Link>
              </div>
              <ul>
                {c.links.map(([t, h]) => (
                  <li key={t + h}>
                    <Link href={h}>{t}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="base">
          <span>&copy; {new Date().getFullYear()} Aeverion</span>
          <span>Strategy. Growth. Lasting Impact.</span>
        </div>
      </div>
    </footer>
  );
}
