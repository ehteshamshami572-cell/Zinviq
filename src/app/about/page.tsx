import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ShieldCheck, Zap, Target, Check } from 'lucide-react';
import { OG_IMAGE, SITE_URL } from '@/lib/site-config';
import { BrandLogo } from '@/components/common/brand-logo';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'About Zinviq',
  description:
    'How Zinviq approaches custom Shopify and WordPress builds, technical SEO, and paid ads with fixed-scope quotes and weekly updates.',
  alternates: {
    canonical: `${SITE_URL}/about`,
  },
  openGraph: {
    title: 'About Zinviq',
    description:
      'Custom Shopify and WordPress builds, technical SEO, and paid acquisition with transparent reporting.',
    url: `${SITE_URL}/about`,
    images: [OG_IMAGE],
  },
};

const PRINCIPLES = [
  {
    title: 'Written scope before work',
    description:
      'Every project begins with a written specification, timeline, and fixed quote so there are no surprises mid-build.',
    icon: ShieldCheck,
  },
  {
    title: 'Lean, maintainable code',
    description:
      'We avoid heavy page builders and redundant app scripts so your storefront stays fast on mobile and easy for your team to edit.',
    icon: Zap,
  },
  {
    title: 'Baseline before claims',
    description:
      'We record speed, crawlability, and conversion baselines upfront and report against real metrics every week and month.',
    icon: Target,
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-bg py-section-sm md:py-section-md lg:py-section-lg">
        <div className="mx-auto max-w-[1200px] px-6 md:px-8">
          <div className="max-w-3xl">
            <h1 className="font-heading text-ink-900">
              Built for speed, clarity, and measurable growth.
            </h1>
            <p className="mt-6 max-w-[640px] text-[clamp(1.125rem,1.5vw,1.25rem)] leading-[1.6] text-ink-600">
              Zinviq builds custom Shopify and WordPress websites, fixes technical SEO, and manages
              paid acquisition for brands that want dependable execution over agency hype.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 items-start gap-12 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="space-y-6 text-ink-600">
              <p>
                Too many e-commerce and service sites get stuck on bloated themes, conflicting
                apps, and unclear marketing reports. Every change feels risky because no one owns
                the whole system.
              </p>
              <p>
                We keep engineering, technical SEO, and paid tracking under one roof. You get a
                fixed scope before work starts, a staging environment for review, and a direct
                progress update every week.
              </p>
            </div>

            <div className="rounded-card border border-line bg-bg-soft p-8 shadow-card">
              <BrandLogo variant="light" />
              <ul className="mt-6 space-y-3 border-t border-line pt-6 text-sm text-ink-700">
                <li className="flex items-center gap-3">
                  <Check className="h-5 w-5 shrink-0 text-brand-600" aria-hidden="true" />
                  <span>4&ndash;8 week typical custom build</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="h-5 w-5 shrink-0 text-brand-600" aria-hidden="true" />
                  <span>Fixed-scope quotes upfront</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="h-5 w-5 shrink-0 text-brand-600" aria-hidden="true" />
                  <span>Weekly staging updates</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-bg-soft py-section-sm md:py-section-md lg:py-section-lg">
        <div className="mx-auto max-w-[1200px] px-6 md:px-8">
          <div className="mb-12">
            <h2 className="font-heading text-ink-900">How we work</h2>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {PRINCIPLES.map(({ title, description, icon: Icon }) => (
              <article
                key={title}
                className="rounded-card border border-line bg-bg p-8 shadow-card"
              >
                <Icon className="h-6 w-6 text-brand-600" aria-hidden="true" />
                <h3 className="mt-4 font-heading text-ink-900">{title}</h3>
                <p className="mt-3 text-ink-600">{description}</p>
              </article>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-4">
            <Link href="/#contact">
              <Button variant="primary">Get a free store audit</Button>
            </Link>
            <Link href="/services">
              <Button variant="secondary">Explore services</Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
