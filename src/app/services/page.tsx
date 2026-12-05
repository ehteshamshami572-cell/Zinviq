import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { OG_IMAGE, SITE_URL } from '@/lib/site-config';
import { serializeJsonLd } from '@/lib/json-ld';
import { SERVICES_LIST } from '@/constants/services-data';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Custom Shopify builds, lean WordPress and WooCommerce sites, technical SEO and paid acquisition — scoped in writing with clear reporting.',
  alternates: {
    canonical: `${SITE_URL}/services`,
  },
  openGraph: {
    title: 'Services | Zinviq',
    description:
      'Custom Shopify builds, WordPress and WooCommerce development, technical SEO and paid acquisition.',
    url: `${SITE_URL}/services`,
    images: [OG_IMAGE],
  },
};

export default function ServicesPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Zinviq services',
    itemListElement: SERVICES_LIST.map((srv, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Service',
        name: srv.title,
        description: srv.description,
        url: `${SITE_URL}/services/${srv.slug}`,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <section className="relative overflow-hidden bg-bg">
        <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0" />
        <div className="container-page relative py-16 md:py-24">
          <p className="eyebrow">Capabilities</p>
          <div className="mt-5 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <h1 className="max-w-[18ch] text-[clamp(2.6rem,5.2vw,4.4rem)]">
              Build the storefront. Fix the foundation. Grow the demand.
            </h1>
            <p className="max-w-[46ch] text-lead text-ink-600 lg:pb-2">
              Four disciplines that usually belong together. We scope the work in
              writing, record a baseline and report against it after launch.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-bg-soft">
        <div className="container-page">
          {SERVICES_LIST.map((service, index) => (
            <article
              key={service.id}
              className="grid gap-8 border-b border-line py-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-14 lg:py-16"
            >
              <div>
                <div className="flex items-center gap-3">
                  <span className="font-heading text-xs font-bold tracking-[0.12em] text-brand-700">
                    {service.code}
                  </span>
                  <span className="h-px w-8 bg-brand-500" aria-hidden="true" />
                </div>
                <h2 className="mt-4 max-w-[16ch] text-[clamp(1.7rem,2.8vw,2.35rem)] leading-[1.08]">
                  {service.shortTitle}
                </h2>
                <p className="mt-4 max-w-[38ch] text-ink-600">{service.tagline}</p>
                <Link
                  href={`/services/${service.slug}`}
                  className="link-arrow mt-6"
                >
                  Explore {service.shortTitle}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="grid gap-6 sm:grid-cols-[1fr_0.85fr]">
                <p className="text-[0.975rem] leading-relaxed text-ink-600">
                  {service.description}
                </p>
                <ul className="space-y-2.5">
                  {service.deliverables.slice(0, 4).map((deliverable) => (
                    <li
                      key={deliverable.title}
                      className="flex items-start gap-2.5 text-sm text-ink-700"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-brand-600"
                        aria-hidden="true"
                      />
                      {deliverable.title}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section bg-bg">
        <div className="container-page">
          <div className="flex flex-col gap-6 rounded-panel bg-ink-900 p-8 md:flex-row md:items-center md:justify-between md:p-12">
            <div>
              <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-brand-300">
                Not sure where to start?
              </p>
              <h2 className="mt-3 max-w-[22ch] text-on-dark-heading">
                Send the site. We will tell you what we would fix first.
              </h2>
            </div>
            <Link
              href="/contact"
              data-cta="get_free_audit"
              data-cta-location="services_listing"
              className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-control bg-brand-500 px-6 text-base font-semibold text-ink-900 transition-colors hover:bg-brand-400"
            >
              Request a free audit
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
