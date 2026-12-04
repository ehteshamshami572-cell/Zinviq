export interface FaqItem {
  q: string;
  a: string;
}

export const FAQS: FaqItem[] = [
  {
    q: 'How long does a build take?',
    a: 'Most projects take 4–8 weeks depending on scope, integrations, and content readiness. You receive a milestone schedule upfront before any work begins.',
  },
  {
    q: 'Why choose a custom build over a template?',
    a: 'A custom build is written for your needs, so there are no unused scripts slowing down your pages. Your storefront stays lean, maintainable, and easier to optimise for conversion.',
  },
  {
    q: 'How long does technical SEO take to show results?',
    a: 'Technical fixes often show movement in 30–60 days, while competitive rankings take 3–6 months. We report monthly on real traffic and revenue metrics and do not promise specific positions.',
  },
  {
    q: 'Can you migrate our store without losing SEO?',
    a: 'Yes, we preserve URLs wherever possible and map any changed paths using 1-to-1 301 redirects. We also verify metadata, canonicals, and sitemaps on staging and immediately after launch.',
  },
];
