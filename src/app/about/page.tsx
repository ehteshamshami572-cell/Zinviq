import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Check, Minus } from 'lucide-react';
import { OG_IMAGE, SITE_URL } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'About the studio',
  description:
    'Zinviq is a focused digital studio building custom Shopify and WordPress sites, technical SEO and paid acquisition with written scope and measured launches.',
  alternates: {
    canonical: `${SITE_URL}/about`,
  },
  openGraph: {
    title: 'About Zinviq',
    description:
      'A focused digital studio for custom Shopify, WordPress, technical SEO and paid acquisition.',
    url: `${SITE_URL}/about`,
    images: [OG_IMAGE],
  },
};

const PRINCIPLES = [
  {
    number: '01',
    title: 'The people who scope are close to the people who build',
    description:
      'You should not have to repeat your requirements to three layers of account management. The studio stays deliberately small so the brief survives contact with the work.',
  },
  {
    number: '02',
    title: 'A written scope is the start, not an upsell',
    description:
      'Milestones, dependencies and a fixed quote are agreed before design or development begins. If the scope changes, the change is discussed and priced.',
  },
  {
    number: '03',
    title: 'Proof is earned, not decorated',
    description:
      'We do not invent testimonials, client logos or performance numbers. Where we have permission, we share the work. Where we do not, we say so.',
  },
];

const FIT = [
  'You want a custom build, not a shuffled template',
  'You care about speed, structure and maintainable code',
  'You can review work weekly and give clear feedback',
  'You want one team for build, SEO and acquisition',
];

const NOT_FIT = [
  'You need the lowest possible upfront price',
  'You want rankings or revenue guaranteed in writing',
  'You need a full campaign team running tomorrow',
  'You would rather not be involved in the process',
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-bg">
        <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0" />
        <div className="container-page relative py-16 md:py-24">
          <p className="eyebrow">About the studio</p>
          <div className="mt-5 grid gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:gap-16">
            <div>
              <h1 className="max-w-[16ch] text-[clamp(2.7rem,5.4vw,4.6rem)]">
                A small studio for serious web work.
              </h1>
              <p className="mt-6 max-w-[58ch] text-lead text-ink-600">
                Zinviq builds custom Shopify and WordPress storefronts, fixes technical
                foundations and runs the acquisition work that follows. We keep the
                team small, the scope written and the reporting honest.
              </p>
            </div>

            <div className="rounded-panel border border-line bg-bg-soft p-7 shadow-card md:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-500">
                Operating rules
              </p>
              <ul className="mt-5 space-y-4">
                <li className="flex items-start gap-3 text-ink-700">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
                  Written scope and fixed quote before work
                </li>
                <li className="flex items-start gap-3 text-ink-700">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
                  Staging access and a weekly progress note
                </li>
                <li className="flex items-start gap-3 text-ink-700">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
                  A recorded baseline before any performance claim
                </li>
              </ul>
              <Link
                href="/contact"
                className="mt-6 inline-flex items-center gap-2 border-t border-line pt-4 text-sm font-semibold text-brand-700 transition-colors hover:text-brand-800"
              >
                Start a conversation
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section border-y border-line bg-bg-soft">
        <div className="container-page">
          <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
            <div>
              <p className="eyebrow">What we believe</p>
              <h2 className="mt-4 max-w-[14ch]">Three working principles.</h2>
            </div>
            <div className="space-y-8">
              {PRINCIPLES.map((principle) => (
                <article
                  key={principle.number}
                  className="grid gap-3 border-t border-line pt-6 sm:grid-cols-[0.6fr_1fr] sm:gap-8"
                >
                  <div>
                    <span className="font-heading text-xs font-bold tracking-[0.12em] text-brand-700">
                      {principle.number}
                    </span>
                    <h3 className="mt-2 text-lg leading-snug">{principle.title}</h3>
                  </div>
                  <p className="text-ink-600">{principle.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-bg">
        <div className="container-page">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <div>
              <p className="eyebrow">Fit</p>
              <h2 className="mt-4 max-w-[16ch]">Who we are right for.</h2>
            </div>
            <p className="max-w-[52ch] text-lead text-ink-600 lg:pb-2">
              A good fit is less about industry and more about how you want to work.
              This is the honest version, not a sales filter.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <article className="rounded-panel border border-brand-200 bg-brand-50 p-7 md:p-8">
              <h3 className="text-xl text-ink-900">A good fit when…</h3>
              <ul className="mt-5 space-y-3">
                {FIT.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-ink-700">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-brand-700" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>

            <article className="rounded-panel border border-line bg-bg-soft p-7 md:p-8">
              <h3 className="text-xl text-ink-900">Probably not when…</h3>
              <ul className="mt-5 space-y-3">
                {NOT_FIT.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-ink-600">
                    <Minus className="mt-1 h-4 w-4 shrink-0 text-ink-400" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="section border-t border-line bg-bg-soft">
        <div className="container-page">
          <div className="flex flex-col gap-6 rounded-panel bg-ink-900 p-8 md:flex-row md:items-center md:justify-between md:p-12">
            <div>
              <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-brand-300">
                Next step
              </p>
              <h2 className="mt-3 max-w-[24ch] text-on-dark-heading">
                Send the site. We will tell you whether we are the right studio.
              </h2>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                data-cta="get_free_audit"
                data-cta-location="about_footer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-control bg-brand-500 px-6 text-base font-semibold text-ink-900 transition-colors hover:bg-brand-400"
              >
                Request a free audit
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/services"
                className="inline-flex h-12 items-center justify-center rounded-control border border-white/20 px-6 text-base font-semibold text-on-dark-heading transition-colors hover:border-white/50"
              >
                Explore services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
