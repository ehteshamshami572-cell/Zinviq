import React from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';

const PROOF_POINTS = [
  'Written scope before work',
  'Weekly progress updates',
  'One team from build to growth',
];

const DELIVERY_ROWS = [
  {
    index: '01',
    title: 'Storefront',
    detail: 'Shopify · WordPress',
    stage: 'Build',
  },
  {
    index: '02',
    title: 'Foundation',
    detail: 'Speed · SEO · Analytics',
    stage: 'Measure',
  },
  {
    index: '03',
    title: 'Growth',
    detail: 'Paid · Email · CRO',
    stage: 'Improve',
  },
];

const STACK_CHIPS = ['Core Web Vitals', 'Checkout', 'Search Console', 'GA4'];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-bg">
      <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-10 h-[520px] w-[520px] rounded-full bg-brand-100 opacity-70 blur-3xl"
      />

      <div className="container-page relative grid grid-cols-1 items-center gap-14 py-16 md:py-24 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16 lg:py-28">
        <div className="max-w-[660px]">
          <p className="eyebrow animate-rise">Digital engineering &amp; growth studio</p>

          <h1 className="mt-6 animate-rise animate-delay-1">
            Storefronts built with care. Measured for speed.{' '}
            <span className="text-brand-600">Made to grow.</span>
          </h1>

          <p className="mt-7 max-w-[600px] animate-rise animate-delay-2 text-lead text-ink-600">
            Zinviq is a digital engineering and growth studio for Shopify and WordPress brands. We
            design and build the storefront, fix the technical foundations, and run the acquisition
            work that follows.
          </p>

          <div className="mt-9 flex animate-rise animate-delay-2 flex-col gap-3 sm:flex-row">
            <Link
              href="/contact"
              data-cta="get_free_audit"
              data-cta-location="hero"
              className="inline-flex h-14 items-center justify-center gap-2 rounded-control bg-brand-500 px-7 text-base font-semibold text-ink-900 transition-colors hover:bg-brand-400"
            >
              Start a project
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="#process"
              className="inline-flex h-14 items-center justify-center gap-2 rounded-control border border-line bg-bg-soft px-7 text-base font-semibold text-ink-900 transition-colors hover:border-ink-900 hover:bg-ink-900 hover:text-bg"
            >
              See how we work
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <ul className="mt-9 flex animate-fade animate-delay-3 flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-x-6">
            {PROOF_POINTS.map((point) => (
              <li key={point} className="flex items-center gap-2 text-sm text-ink-600">
                <Check className="h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-[520px] animate-rise animate-delay-2">
          <div
            aria-hidden="true"
            className="absolute -inset-6 rounded-[36px] bg-brand-100 opacity-60 blur-2xl"
          />
          <div
            role="img"
            aria-label="Diagram of Zinviq's build, measure and improve engagement model"
            className="relative rounded-panel border border-line bg-bg-soft p-3 shadow-panel"
          >
            <div className="rounded-[20px] border border-line bg-bg p-5 sm:p-6">
              <div className="flex items-center justify-between gap-4 border-b border-line pb-4">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2 w-2 rounded-full bg-ink-400" />
                  <span className="h-2 w-2 rounded-full bg-brand-300" />
                  <span className="h-2 w-2 rounded-full bg-brand-500" />
                </div>
                <span className="text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-ink-500">
                  Engagement model
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-200 bg-brand-50 px-2.5 py-1 text-[0.625rem] font-semibold uppercase tracking-[0.12em] text-brand-800">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-500" aria-hidden="true" />
                  One team
                </span>
              </div>

              <ol className="relative mt-5 space-y-3">
                <span
                  aria-hidden="true"
                  className="absolute bottom-6 left-[1.15rem] top-6 w-px bg-line"
                />
                {DELIVERY_ROWS.map((row) => (
                  <li
                    key={row.index}
                    className="relative grid grid-cols-[2.3rem_1fr_auto] items-center gap-3 rounded-control border border-line bg-bg-soft px-3 py-3"
                  >
                    <span className="relative z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-brand-200 bg-brand-50 font-heading text-[0.7rem] font-bold text-brand-800">
                      {row.index}
                    </span>
                    <div className="min-w-0">
                      <p className="font-heading text-sm font-semibold text-ink-900">{row.title}</p>
                      <p className="truncate text-xs text-ink-500">{row.detail}</p>
                    </div>
                    <span className="rounded-full bg-ink-900 px-2.5 py-1 text-[0.625rem] font-semibold uppercase tracking-[0.1em] text-bg">
                      {row.stage}
                    </span>
                  </li>
                ))}
              </ol>

              <div className="mt-5 border-t border-line pt-4">
                <p className="text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-ink-500">
                  Included in every engagement
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {STACK_CHIPS.map((chip) => (
                    <li
                      key={chip}
                      className="rounded-full border border-line bg-bg px-2.5 py-1 text-[0.7rem] font-medium text-ink-600"
                    >
                      {chip}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="absolute -bottom-5 -left-4 hidden rounded-card border border-line bg-bg-soft p-4 shadow-lift sm:block">
            <p className="text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-ink-500">
              Scope
            </p>
            <p className="mt-1 font-heading text-sm font-bold text-ink-900">Fixed &amp; written</p>
          </div>
        </div>
      </div>
    </section>
  );
}
