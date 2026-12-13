/**
 * Aeverion Perspectives: one entry per article.
 *  - To publish an article, add `body` (an array of paragraphs). Until then the page shows the
 *    "to be supplied" placeholder, is marked noindex and is left out of sitemap.xml.
 *  - `viz` / `vizState` pick the interactive picture shown on the page (0-5 / state).
 *  - `next` is the slug of the "Next idea" card.
 */
export type Article = {
  slug: string;
  title: string;
  description: string;
  category: string;
  categoryId: string;
  viz: number;
  vizState: number;
  next: string;
  body?: string[];
};

export const articles: Article[] = [
  {
    slug: 'seeing-beyond-the-parcel',
    title: 'Seeing Beyond the Parcel',
    description: 'Understanding the relationship between land potential and development potential.',
    category: 'Land & Opportunity',
    categoryId: 'land-and-opportunity',
    viz: 0,
    vizState: 10,
    next: 'when-does-a-location-become-an-opportunity',
  },
  {
    slug: 'when-does-a-location-become-an-opportunity',
    title: 'When Does a Location Become an Opportunity?',
    description: 'Looking beyond current perception towards emerging development relevance.',
    category: 'Land & Opportunity',
    categoryId: 'land-and-opportunity',
    viz: 0,
    vizState: 10,
    next: 'land-value-and-development-value',
  },
  {
    slug: 'land-value-and-development-value',
    title: 'Land Value and Development Value',
    description: 'Why the two should not always be viewed through the same lens.',
    category: 'Land & Opportunity',
    categoryId: 'land-and-opportunity',
    viz: 0,
    vizState: 10,
    next: 'product-market-fit-before-the-final-development-plan',
  },
  {
    slug: 'product-market-fit-before-the-final-development-plan',
    title: 'Product-Market Fit Before the Final Development Plan',
    description: 'Why market relevance deserves consideration before product decisions become difficult to change.',
    category: 'Development Strategy',
    categoryId: 'development-strategy',
    viz: 1,
    vizState: 1,
    next: 'the-decisions-before-the-launch',
  },
  {
    slug: 'the-decisions-before-the-launch',
    title: 'The Decisions Before the Launch',
    description: 'Why some of the most important marketing outcomes are shaped before marketing begins.',
    category: 'Development Strategy',
    categoryId: 'development-strategy',
    viz: 1,
    vizState: 1,
    next: 'designing-for-relevance',
  },
  {
    slug: 'designing-for-relevance',
    title: 'Designing for Relevance',
    description: 'Connecting customer understanding with development decisions.',
    category: 'Development Strategy',
    categoryId: 'development-strategy',
    viz: 1,
    vizState: 1,
    next: 'positioning-starts-with-the-product',
  },
  {
    slug: 'positioning-starts-with-the-product',
    title: 'Positioning Starts with the Product',
    description: 'Why meaningful differentiation requires substance before storytelling.',
    category: 'Brand & Market',
    categoryId: 'brand-and-market',
    viz: 3,
    vizState: 2,
    next: 'beyond-premium',
  },
  {
    slug: 'beyond-premium',
    title: 'Beyond Premium',
    description: 'What happens when an entire category begins using the same language.',
    category: 'Brand & Market',
    categoryId: 'brand-and-market',
    viz: 3,
    vizState: 2,
    next: 'building-development-brands-beyond-advertising',
  },
  {
    slug: 'building-development-brands-beyond-advertising',
    title: 'Building Development Brands Beyond Advertising',
    description: 'Why customer experience, sales, CRM and delivery influence brand perception.',
    category: 'Brand & Market',
    categoryId: 'brand-and-market',
    viz: 3,
    vizState: 2,
    next: 'beyond-lead-volume',
  },
  {
    slug: 'beyond-lead-volume',
    title: 'Beyond Lead Volume',
    description: 'Understanding demand through quality, intent and conversion.',
    category: 'Sales & Performance',
    categoryId: 'sales-and-performance',
    viz: 4,
    vizState: 3,
    next: 'pricing-as-strategy',
  },
  {
    slug: 'pricing-as-strategy',
    title: 'Pricing as Strategy',
    description: 'Why pricing needs market, product and inventory perspective.',
    category: 'Sales & Performance',
    categoryId: 'sales-and-performance',
    viz: 4,
    vizState: 3,
    next: 'what-inventory-is-telling-you',
  },
  {
    slug: 'what-inventory-is-telling-you',
    title: 'What Inventory Is Telling You',
    description: 'Reading market signals through movement, resistance and customer preference.',
    category: 'Sales & Performance',
    categoryId: 'sales-and-performance',
    viz: 4,
    vizState: 3,
    next: 'beyond-booking',
  },
  {
    slug: 'beyond-booking',
    title: 'Beyond Booking',
    description: 'Why customer relationships continue to influence brand value after the transaction.',
    category: 'Customer',
    categoryId: 'customer',
    viz: 5,
    vizState: 0,
    next: 'crm-as-experience',
  },
  {
    slug: 'crm-as-experience',
    title: 'CRM as Experience',
    description: 'Moving from process management towards relationship management.',
    category: 'Customer',
    categoryId: 'customer',
    viz: 5,
    vizState: 0,
    next: 'home-finance-and-the-customer-journey',
  },
  {
    slug: 'home-finance-and-the-customer-journey',
    title: 'Home Finance and the Customer Journey',
    description: 'Why financial enablement deserves a more integrated role within the purchase experience.',
    category: 'Customer',
    categoryId: 'customer',
    viz: 5,
    vizState: 0,
    next: 'seeing-beyond-the-parcel',
  },
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
