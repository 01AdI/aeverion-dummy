/** Single place for site-wide facts. Change these and every page follows. */
export const SITE = {
  name: 'Aeverion',
  tagline: 'Strategic Growth Partners',
  /** Set NEXT_PUBLIC_SITE_URL in .env.local / your host once the domain is final. */
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.aeverion.com').replace(/\/$/, ''),
  description: 'Building value across the real estate journey. Land and Residential Development, connected by one perspective.',
  themeColor: '#0A1A1A',
  /**
   * Where the Connect and Careers forms post to. Any form service that accepts a JSON POST works
   * (Formspree, Web3Forms, Getform, your own API). Leave empty and the forms show a "not connected" message.
   */
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT || '',
  /**
   * Careers form: the public address of the "Aeverion Careers" web form in Zoho Recruit
   * (Setup > Career Website > Webforms). Applications become candidates, with the CV attached, and Zoho emails the admin.
   * The ID in the address is a public form ID, not a secret. Override with NEXT_PUBLIC_CAREERS_ENDPOINT if the form changes.
   */
  careersEndpoint:
    process.env.NEXT_PUBLIC_CAREERS_ENDPOINT ||
    'https://aeverion.zohorecruit.in/recruit/v2/public/forms/Leads/251611000000399393/register',
};

export const NAV = [
  { label: 'What We Do', short: 'Services', href: '/what-we-do' },
  { label: 'Our Approach', short: 'Our Approach', href: '/our-approach' },
  { label: 'About Us', short: 'About Us', href: '/about' },
];
