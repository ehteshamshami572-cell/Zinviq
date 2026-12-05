export interface FaqItem {
  q: string;
  a: string;
}

export const FAQS: FaqItem[] = [
  {
    q: 'How long does a build take?',
    a: 'Most custom builds take roughly 4–8 weeks depending on scope, integrations and content readiness. You receive a milestone schedule in writing before any work begins.',
  },
  {
    q: 'Why choose a custom build over a template?',
    a: 'A custom build is written for your needs, so there are no unused scripts slowing down your pages. Your storefront stays lean, maintainable and easier to change later.',
  },
  {
    q: 'How long does technical SEO take to show results?',
    a: 'Technical fixes often show movement in 30–60 days, while competitive rankings take 3–6 months. We report monthly on traffic and conversion metrics and do not promise specific positions.',
  },
  {
    q: 'Can you migrate our store without losing SEO?',
    a: 'We preserve URLs wherever possible and map changed paths with 1-to-1 301 redirects. Metadata, canonicals and sitemaps are checked on staging and immediately after launch. No provider can guarantee that rankings will not fluctuate.',
  },
  {
    q: 'What does the free audit include?',
    a: 'A short review of the site you send: the most obvious speed, checkout or indexation problems, and what we would fix first. It is a prioritised list, not a full technical audit or a guarantee of results.',
  },
  {
    q: 'Do you publish client results?',
    a: 'Only with written permission. The case studies on this site are labelled illustrative; we do not publish invented client names, logos or metrics. Live references are shared during scoping where clients agree.',
  },
];
