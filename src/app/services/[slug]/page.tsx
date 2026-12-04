import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ChevronRight, ShieldCheck } from 'lucide-react';
import { OG_IMAGE, SITE_URL } from '@/lib/site-config';
import { serializeJsonLd } from '@/lib/json-ld';
import { SERVICES_DETAILED_DATA } from '@/constants/services-data';
import { Button } from '@/components/ui/button';

interface ServicePageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return Object.keys(SERVICES_DETAILED_DATA).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const service = SERVICES_DETAILED_DATA[params.slug];
  if (!service) {
    return { title: 'Service Not Found' };
  }

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    keywords: service.keywords,
    alternates: {
      canonical: `${SITE_URL}/services/${service.slug}`,
    },
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      url: `${SITE_URL}/services/${service.slug}`,
      siteName: 'Zinviq',
      type: 'website',
      images: [OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: service.metaTitle,
      description: service.metaDescription,
      images: ['/brand/og-image.png'],
    },
  };
}

export default function ServiceDetailPage({ params }: ServicePageProps) {
  const service = SERVICES_DETAILED_DATA[params.slug];
  if (!service) {
    notFound();
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    serviceType: service.shortTitle,
    description: service.metaDescription,
    provider: {
      '@type': 'Organization',
      name: 'Zinviq Digital Technologies',
      url: SITE_URL,
    },
    areaServed: 'Worldwide',
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_URL}/services` },
      {
        '@type': 'ListItem',
        position: 3,
        name: service.shortTitle,
        item: `${SITE_URL}/services/${service.slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
      />

      <section className="bg-bg py-section-sm md:py-section-md lg:py-section-lg">
        <div className="mx-auto max-w-[1200px] px-6 md:px-8">
          <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-sm text-ink-500">
            <Link href="/" className="hover:text-ink-900">
              Home
            </Link>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
            <Link href="/services" className="hover:text-ink-900">
              Services
            </Link>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
            <span className="font-medium text-ink-900">{service.shortTitle}</span>
          </nav>

          <div className="max-w-3xl">
            <h1 className="font-heading text-ink-900">{service.title}</h1>
            <p className="mt-6 max-w-[640px] text-[clamp(1.125rem,1.5vw,1.25rem)] leading-[1.6] text-ink-600">
              {service.longDescription}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/#contact">
                <Button variant="primary">Get a free store audit</Button>
              </Link>
              <Link href="/case-studies">
                <Button variant="secondary">See our work</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-bg-soft py-section-sm md:py-section-md lg:py-section-lg">
        <div className="mx-auto max-w-[1200px] px-6 md:px-8">
          <div className="mb-12">
            <h2 className="font-heading text-ink-900">What we deliver</h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {service.deliverables.map((d) => (
              <article
                key={d.title}
                className="rounded-card border border-line bg-bg p-8 shadow-card"
              >
                <h3 className="font-heading text-ink-900">{d.title}</h3>
                <p className="mt-3 text-ink-600">{d.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-bg py-section-sm md:py-section-md lg:py-section-lg">
        <div className="mx-auto max-w-[1200px] px-6 md:px-8">
          <div className="mb-12">
            <h2 className="font-heading text-ink-900">Why work with Zinviq</h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {service.whyChooseUs.map((item) => (
              <article
                key={item.title}
                className="rounded-card border border-line bg-bg-soft p-8"
              >
                <ShieldCheck className="h-6 w-6 text-brand-600" aria-hidden="true" />
                <h3 className="mt-4 font-heading text-ink-900">{item.title}</h3>
                <p className="mt-3 text-ink-600">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-bg-soft py-section-sm md:py-section-md lg:py-section-lg">
        <div className="mx-auto max-w-[1200px] px-6 md:px-8">
          <div className="mb-12">
            <h2 className="font-heading text-ink-900">
              Questions about {service.shortTitle}
            </h2>
          </div>

          <div className="max-w-[780px] border-t border-line">
            {service.faqs.map((faq) => (
              <details key={faq.question} className="border-b border-line py-6">
                <summary className="cursor-pointer font-heading text-lg font-semibold text-ink-900">
                  {faq.question}
                </summary>
                <p className="mt-3 text-ink-600">{faq.answer}</p>
              </details>
            ))}
          </div>

          <div className="mt-12">
            <Link href="/#contact">
              <Button variant="primary">Get a free store audit</Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
