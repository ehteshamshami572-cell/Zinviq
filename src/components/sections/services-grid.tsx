import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  LayoutTemplate,
  Search,
  TrendingUp,
} from 'lucide-react';
import { SERVICES_DETAILED_DATA } from '@/constants/services-data';

const FEATURED_SLUG = 'shopify-development';
const SUPPORTING_SLUGS = ['wordpress-development', 'seo', 'digital-marketing'];

const ICONS = {
  'shopify-development': Code2,
  'wordpress-development': LayoutTemplate,
  seo: Search,
  'digital-marketing': TrendingUp,
} as const;

export function ServicesGrid() {
  const featured = SERVICES_DETAILED_DATA[FEATURED_SLUG];
  const supporting = SUPPORTING_SLUGS.map((slug) => SERVICES_DETAILED_DATA[slug]);

  return (
    <section id="services" className="section bg-bg">
      <div className="container-page">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-end">
          <div>
            <p className="eyebrow">What we do</p>
            <h2 className="mt-5 max-w-[16ch]">Four disciplines, one accountable team.</h2>
          </div>
          <div className="lg:pb-2">
            <p className="max-w-[46ch] text-lead text-ink-600">
              Strategy, design, engineering and acquisition sit in the same studio — so hand-offs
              don&apos;t become excuses.
            </p>
            <Link href="/services" className="link-arrow mt-5">
              Explore all services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <article className="mt-12 overflow-hidden rounded-panel bg-ink-900 text-on-dark-body shadow-panel">
          <div className="grid gap-10 p-8 md:p-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
            <div className="flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-brand-300">
                    01 / Featured
                  </span>
                  <span className="rounded-full border border-white/15 px-3 py-1 text-[0.625rem] font-semibold uppercase tracking-[0.12em] text-on-dark-body">
                    {featured.badge}
                  </span>
                </div>

                <h3 className="mt-6 max-w-[14ch] text-[clamp(1.9rem,3.2vw,2.8rem)] leading-[1.05] tracking-[-0.035em] text-on-dark-heading">
                  {featured.shortTitle}
                </h3>
                <p className="mt-4 max-w-[46ch] text-on-dark-body">{featured.tagline}</p>
              </div>

              <Link
                href={`/services/${featured.slug}`}
                className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand-300 transition-colors hover:text-brand-200"
              >
                Explore {featured.shortTitle}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <ul className="grid gap-3 self-center">
              {featured.deliverables.slice(0, 3).map((deliverable) => (
                <li
                  key={deliverable.title}
                  className="rounded-card border border-white/10 bg-white/[0.04] p-4"
                >
                  <p className="font-heading text-sm font-semibold text-on-dark-heading">
                    {deliverable.title}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-on-dark-body">
                    {deliverable.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </article>

        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {supporting.map((service, index) => {
            const Icon = ICONS[service.slug as keyof typeof ICONS];
            return (
              <article
                key={service.slug}
                className="group flex flex-col rounded-card border border-line bg-bg-soft p-7 shadow-card transition-all duration-200 hover:-translate-y-1 hover:shadow-lift motion-reduce:hover:translate-y-0"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-control border border-brand-200 bg-brand-50 text-brand-700">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-ink-400">
                    0{index + 2}
                  </span>
                </div>

                <h3 className="mt-5">{service.shortTitle}</h3>
                <p className="mt-3 flex-1 text-ink-600">{service.tagline}</p>

                <ul className="mt-5 space-y-2 border-t border-line pt-4">
                  {service.deliverables.slice(0, 3).map((deliverable) => (
                    <li key={deliverable.title} className="flex items-start gap-2 text-sm text-ink-700">
                      <span
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brand-500"
                        aria-hidden="true"
                      />
                      {deliverable.title}
                    </li>
                  ))}
                </ul>

                <Link
                  href={`/services/${service.slug}`}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-700 transition-colors group-hover:text-brand-800"
                >
                  Explore {service.shortTitle}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
