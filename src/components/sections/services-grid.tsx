import React from 'react';
import Link from 'next/link';
import { Check } from 'lucide-react';

const FEATURED_SERVICE = {
  title: 'Shopify Development',
  description: 'Custom themes and checkout improvements built for speed and sales.',
  bullets: [
    'Custom Shopify 2.0 / Liquid themes',
    'Cart drawer and checkout optimisation',
    'ERP, CRM and Klaviyo integrations',
  ],
  href: '/services/shopify-development',
};

const CORE_SERVICES = [
  {
    title: 'WordPress & WooCommerce',
    description: 'Fast, lean sites your team can edit without a page builder.',
    bullets: [
      'Custom Gutenberg blocks',
      'WooCommerce stores',
      'Speed and security hardening',
    ],
    href: '/services/wordpress-development',
  },
  {
    title: 'Technical SEO',
    description: "Find and fix what's stopping your store from ranking.",
    bullets: [
      'Technical audit and fixes',
      'Collection and product page SEO',
      'Monthly reporting',
    ],
    href: '/services/seo',
  },
  {
    title: 'Paid Ads & Email',
    description: 'Meta and Google campaigns with tracking you can trust.',
    bullets: [
      'Meta and Google Ads',
      'Server-side tracking (CAPI, GA4)',
      'Klaviyo email and SMS flows',
    ],
    href: '/services/digital-marketing',
  },
];

export function ServicesGrid() {
  return (
    <section
      id="services"
      className="bg-bg py-section-sm md:py-section-md lg:py-section-lg"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        <div className="mb-12">
          <h2 className="font-heading text-ink-900">What we do</h2>
          <p className="mt-4 max-w-[640px] text-[clamp(1.125rem,1.5vw,1.25rem)] leading-[1.6] text-ink-600">
            One team for the build, the traffic and the follow-up.
          </p>
        </div>

        <div className="flex flex-col gap-6">
          <article className="rounded-card border border-brand-100 bg-brand-50 p-8 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card-hover motion-reduce:hover:translate-y-0">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
              <div>
                <h3 className="font-heading text-ink-900">{FEATURED_SERVICE.title}</h3>
                <p className="mt-3 max-w-[65ch] text-ink-600">
                  {FEATURED_SERVICE.description}
                </p>
                <Link
                  href={FEATURED_SERVICE.href}
                  className="mt-6 inline-flex items-center gap-2 font-semibold text-brand-600 underline-offset-4 transition-colors hover:text-brand-700 hover:underline"
                >
                  Learn more <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>

              <ul className="space-y-3">
                {FEATURED_SERVICE.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3 text-ink-700">
                    <Check
                      className="mt-1 h-5 w-5 shrink-0 text-brand-600"
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {CORE_SERVICES.map((service) => (
              <article
                key={service.title}
                className="flex flex-col rounded-card border border-line bg-bg p-8 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card-hover motion-reduce:hover:translate-y-0"
              >
                <h3 className="font-heading text-ink-900">{service.title}</h3>
                <p className="mt-3 text-ink-600">{service.description}</p>

                <ul className="my-6 space-y-3">
                  {service.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-3 text-ink-700">
                      <Check
                        className="mt-1 h-5 w-5 shrink-0 text-brand-600"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={service.href}
                  className="mt-auto inline-flex items-center gap-2 font-semibold text-brand-600 underline-offset-4 transition-colors hover:text-brand-700 hover:underline"
                >
                  Learn more <span aria-hidden="true">&rarr;</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
