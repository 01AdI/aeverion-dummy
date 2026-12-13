import type { Metadata, Viewport } from 'next';
import { preconnect } from 'react-dom';
import '@fontsource-variable/montserrat';
import '../styles/aeverion.css';
import './globals.css';
import { SITE } from '@/lib/site';
import { ld } from '@/lib/seo';
import Sprite from '@/components/Sprite';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BottomBar from '@/components/BottomBar';
import SiteBehavior from '@/components/SiteBehavior';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} · ${SITE.tagline}`, template: `%s` },
  description: SITE.description,
  applicationName: SITE.name,
  formatDetection: { telephone: false },
  icons: { icon: [{ url: '/icon.svg', type: 'image/svg+xml' }] },
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover', themeColor: SITE.themeColor };

const orgLd = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', '@id': `${SITE.url}/#org`, name: SITE.name, url: SITE.url, logo: `${SITE.url}/icon.svg`, slogan: 'Strategy. Growth. Lasting Impact.', description: SITE.description },
    { '@type': 'WebSite', '@id': `${SITE.url}/#site`, url: SITE.url, name: SITE.name, publisher: { '@id': `${SITE.url}/#org` }, inLanguage: 'en' },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  preconnect('https://images.unsplash.com');
  return (
    // suppressHydrationWarning: the inline script below adds the "js" class to <html> before React loads
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld(orgLd) }} />
      </head>
      <body>
        <Sprite />
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <BottomBar />
        <SiteBehavior />
      </body>
    </html>
  );
}
