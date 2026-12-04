import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Check } from 'lucide-react';
import { OG_IMAGE, SITE_URL } from '@/lib/site-config';
import { serializeJsonLd } from '@/lib/json-ld';
import { SERVICES_LIST } from '@/constants/services-data';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Custom Shopify builds, lean WordPress & WooCommerce sites, technical SEO, and paid ads with clear reporting.',
  alternates: {
    canonical: `${SITE_URL}/services`,
  },
  openGraph: {
    title: 'Services | Zinviq',
    description:
      'Custom Shopify builds, WordPress portals, technical SEO, and paid acquisition with fixed-scope quotes.',
    url: `${SITE_URL}/services`,
    images: [OG_IMAGE],
  },
};

export default function ServicesPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Zinviq Core Services',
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

      <section className="bg-bg py-section-sm md:py-section-md lg:py-section-lg">
        <div className="mx-auto max-w-[1200px] px-6 md:px-8">
          <div className="mb-12 max-w-3xl">
            <h1 className="font-heading text-ink-900">What we do</h1>
            <p className="mt-6 max-w-[640px] text-[clamp(1.125rem,1.5vw,1.25rem)] leading-[1.6] text-ink-600">
              One team for the build, the traffic, and the follow-up. Fixed scope upfront and a
              progress update every week.
            </p>
          </div>

          <div className="space-y-8">
            {SERVICES_LIST.map((service, index) => (
              <article
                key={service.id}
                className={`rounded-card border p-8 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card-hover motion-reduce:hover:translate-y-0 ${
                  index === 0 ? 'border-brand-100 bg-brand-50' : 'border-line bg-bg'
                }`}
              >
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">
                  <div>
                    <h2 className="font-heading text-2xl font-bold text-ink-900">
                      {service.shortTitle}
                    </h2>
                    <p className="mt-3 text-ink-600">{service.description}</p>

                    <div className="mt-6 flex flex-wrap items-center gap-4">
                      <Link href={`/services/${service.slug}`}>
                        <Button variant="primary">Learn more</Button>
                      </Link>
                      <Link href="/#contact">
                        <Button variant="secondary">Get a free store audit</Button>
                      </Link>
                    </div>
                  </div>

                  <ul className="space-y-3">
                    {service.deliverables.slice(0, 4).map((d) => {
                      const title = typeof d === 'string' ? d : d.title;
                      return (
                        <li key={title} className="flex items-start gap-3 text-ink-700">
                          <Check
                            className="mt-1 h-5 w-5 shrink-0 text-brand-600"
                            aria-hidden="true"
                          />
                          <span>{title}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
