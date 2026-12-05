import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { OG_IMAGE, SITE_URL } from '@/lib/site-config';
import { PROJECTS_DATA } from '@/constants/projects-data';

export const metadata: Metadata = {
  title: 'Example Engagements',
  description:
    'Illustrative engagement scenarios across Shopify, WordPress, technical SEO and paid acquisition. Not published client results.',
  alternates: {
    canonical: `${SITE_URL}/case-studies`,
  },
  openGraph: {
    title: 'Example Engagements | Zinviq',
    description:
      'Illustrative Shopify, WordPress, SEO and paid acquisition scenarios showing our delivery approach.',
    url: `${SITE_URL}/case-studies`,
    images: [OG_IMAGE],
  },
};

function cleanTitle(title: string) {
  return title.replace(/\s*\(Illustrative\)/i, '');
}

export default function CaseStudiesPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-bg">
        <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0" />
        <div className="container-page relative py-16 md:py-24">
          <p className="eyebrow">Work</p>
          <div className="mt-5 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <h1 className="max-w-[18ch] text-[clamp(2.6rem,5.2vw,4.4rem)]">
              Example engagements, clearly labelled.
            </h1>
            <p className="max-w-[48ch] text-lead text-ink-600 lg:pb-2">
              These scenarios show how we scope and deliver projects. They are
              hypothetical examples, not published client results.
            </p>
          </div>

          <div className="mt-10 flex max-w-[70ch] items-start gap-3 rounded-card border border-brand-200 bg-brand-50 p-4 text-sm text-ink-700">
            <span
              aria-hidden="true"
              className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand-600"
            />
            <p>
              No client names, logos, testimonials or performance percentages are
              invented here. Real references are shared during scoping with the
              client&apos;s permission.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-bg-soft">
        <div className="container-page py-12 md:py-16">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {PROJECTS_DATA.map((project, index) => (
              <article
                key={project.slug}
                className="group flex flex-col rounded-card border border-line bg-bg p-6 transition-colors hover:border-ink-400 md:p-7"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-brand-700">
                    {project.categoryLabel}
                  </span>
                  <span className="font-heading text-xs font-bold tracking-[0.1em] text-ink-400">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <h2 className="mt-4 max-w-[20ch] text-[1.4rem] leading-tight">
                  {cleanTitle(project.title)}
                </h2>
                <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-ink-600">
                  {project.summary}
                </p>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-4">
                  <span className="inline-flex items-center gap-1.5 text-[0.625rem] font-semibold uppercase tracking-[0.1em] text-ink-500">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-500" aria-hidden="true" />
                    Illustrative
                  </span>
                  <Link
                    href={`/case-studies/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-900 transition-colors hover:text-brand-700"
                    aria-label={`See the approach: illustrative ${cleanTitle(project.title)} engagement`}
                  >
                    See the approach
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-bg">
        <div className="container-page">
          <div className="flex flex-col gap-6 rounded-panel border border-line bg-bg-soft p-8 md:flex-row md:items-center md:justify-between md:p-12">
            <div>
              <p className="eyebrow">Your project</p>
              <h2 className="mt-4 max-w-[24ch]">
                Want the real version, scoped around your store?
              </h2>
            </div>
            <Link
              href="/contact"
              data-cta="get_free_audit"
              data-cta-location="case_studies_listing"
              className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-control bg-brand-500 px-6 text-base font-semibold text-ink-900 transition-colors hover:bg-brand-400"
            >
              Request a free audit
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
