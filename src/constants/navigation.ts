export interface NavLink {
  label: string;
  href: string;
  badge?: string;
  children?: { label: string; href: string; description: string }[];
}

export const MAIN_NAV_LINKS: NavLink[] = [
  {
    label: 'Services',
    href: '/services',
    children: [
      {
        label: 'Shopify Development',
        href: '/services/shopify-development',
        description: 'Custom Liquid themes, headless Hydrogen builds and checkout improvements.',
      },
      {
        label: 'WordPress Development',
        href: '/services/wordpress-development',
        description: 'Lean Gutenberg blocks, ACF structures and WooCommerce builds.',
      },
      {
        label: 'Technical SEO',
        href: '/services/seo',
        description: 'Crawlability, Core Web Vitals and structured, verifiable search work.',
      },
      {
        label: 'Paid Acquisition',
        href: '/services/digital-marketing',
        description: 'Meta and Google campaigns with consent-aware conversion tracking.',
      },
    ],
  },
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export const FOOTER_LINKS = {
  services: [
    { label: 'Shopify Development', href: '/services/shopify-development' },
    { label: 'WordPress & WooCommerce', href: '/services/wordpress-development' },
    { label: 'Technical SEO', href: '/services/seo' },
    { label: 'Paid Acquisition', href: '/services/digital-marketing' },
    { label: 'All services', href: '/services' },
  ],
  company: [
    { label: 'About the studio', href: '/about' },
    { label: 'Example engagements', href: '/case-studies' },
    { label: 'Request a free audit', href: '/contact' },
    { label: 'Privacy & cookies', href: '/privacy-policy' },
    { label: 'Terms of engagement', href: '/terms' },
  ],
  caseStudies: [
    { label: 'Shopify rebuild example', href: '/case-studies/aura-luxe-shopify' },
    { label: 'WordPress platform example', href: '/case-studies/novacrest-wordpress-portal' },
    { label: 'Technical SEO example', href: '/case-studies/nordic-biohealth-seo' },
    { label: 'Paid acquisition example', href: '/case-studies/veloce-performance-marketing' },
  ],
};
