import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check, ChevronRight } from 'lucide-react';
import { OG_IMAGE, SITE_URL } from '@/lib/site-config';
import { serializeJsonLd } from '@/lib/json-ld';
import { SERVICES_DETAILED_DATA } from '@/constants/services-data';
import { PROJECTS_DATA } from '@/constants/projects-data';

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

const RELATED_PROJECT: Record<string, string> = {
  'shopify-development': 'aura-luxe-shopify',
  'wordpress-development': 'novacrest-wordpress-portal',
  seo: 'nordic-biohealth-seo',
  'digital-marketing': 'veloce-performance-marketing',
};

export async function generateStaticParams() {
  return Object.keys(SERVICES_DETAILED_DATA).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES_DETAILED_DATA[slug];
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

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = SERVICES_DETAILED_DATA[slug];
  if (!service) {
    notFound();
  }

  const relatedProject = PROJECTS_DATA.find(
    (project) => project.slug === RELATED_PROJECT[service.slug]
  );

  const serviceJsonLd = {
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

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: service.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqJsonLd) }}
      />

      <section className="relative overflow-hidden bg-bg">
        <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0" />
        <div className="container-page relative py-12 md:py-20">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-sm text-ink-500"
          >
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

          <div className="mt-10 grid gap-12 lg:grid-cols-[1.12fr_0.88fr] lg:gap-16">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.1em] text-brand-800">
                  {service.badge}
                </span>
                <span className="font-heading text-xs font-bold tracking-[0.12em] text-ink-400">
                  {service.code}
                </span>
              </div>

              <h1 className="mt-5 max-w-[20ch] text-[clamp(2.4rem,4.8vw,3.9rem)]">
                {service.title}
              </h1>
              <p className="mt-5 font-heading text-lg font-semibold text-brand-700">
                {service.heroHighlight}
              </p>
              <p className="mt-5 max-w-[60ch] text-lead text-ink-600">
                {service.longDescription}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/contact"
                  data-cta="get_free_audit"
                  data-cta-location={`service_${service.slug}`}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-control bg-brand-500 px-6 text-base font-semibold text-ink-900 transition-colors hover:bg-brand-400"
                >
                  Request a free audit
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/case-studies"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-control border border-line bg-bg-soft px-6 text-base font-semibold text-ink-900 transition-colors hover:border-ink-900"
                >
                  See example engagements
                </Link>
              </div>
            </div>

            <aside className="rounded-panel border border-line bg-bg-soft p-6 shadow-card md:p-8">
              <p className="eyebrow">How we measure</p>
              <p className="mt-3 text-sm text-ink-500">
                These are the checks we agree before work starts — not performance
                promises.
              </p>
              <dl className="mt-6 divide-y divide-line">
                {service.impactMetrics.map((metric) => (
                  <div key={metric.label} className="py-4 first:pt-0 last:pb-0">
                    <dt className="text-sm font-semibold text-ink-900">{metric.label}</dt>
                    <dd className="mt-1 flex items-baseline justify-between gap-4">
                      <span className="text-sm text-ink-500">{metric.detail}</span>
                      <span className="shrink-0 font-heading text-sm font-bold text-brand-700">
                        {metric.value}
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="mt-6 border-t border-line pt-5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-500">
                  Tools we work with
                </p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {service.featuredTech.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-line bg-bg px-2.5 py-1 text-[0.6875rem] font-medium text-ink-600"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="section border-y border-line bg-bg-soft">
        <div className="container-page">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="eyebrow">Scope</p>
              <h2 className="mt-4 max-w-[14ch]">What we deliver.</h2>
            </div>
            <p className="max-w-[56ch] text-lead text-ink-600 lg:pb-2">
              {service.conversionHighlight}
            </p>
          </div>

          <div className="mt-10 grid gap-px overflow-hidden rounded-panel border border-line bg-line md:grid-cols-2">
            {service.deliverables.map((deliverable, index) => (
              <article key={deliverable.title} className="bg-bg p-7 md:p-8">
                <span className="font-heading text-xs font-bold tracking-[0.12em] text-brand-700">
                  0{index + 1}
                </span>
                <h3 className="mt-3 text-xl">{deliverable.title}</h3>
                <p className="mt-2 text-[0.975rem] leading-relaxed text-ink-600">
                  {deliverable.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-bg">
        <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="eyebrow">How we work</p>
            <h2 className="mt-4 max-w-[14ch]">What you can hold us to.</h2>
          </div>
          <div className="space-y-8">
            {service.whyChooseUs.map((item) => (
              <article
                key={item.title}
                className="grid gap-3 border-t border-line pt-6 sm:grid-cols-[0.55fr_1fr] sm:gap-8"
              >
                <h3 className="text-lg">{item.title}</h3>
                <p className="text-ink-600">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {relatedProject && (
        <section className="section border-y border-line bg-bg-soft">
          <div className="container-page">
            <div className="overflow-hidden rounded-panel border border-line bg-bg">
              <div className="grid gap-8 p-8 md:p-12 lg:grid-cols-[0.35fr_0.65fr] lg:items-center">
                <div>
                  <p className="eyebrow">Example engagement</p>
                  <span className="mt-4 inline-flex rounded-full border border-line bg-bg-soft px-3 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.1em] text-ink-500">
                    Illustrative, not a client result
                  </span>
                </div>
                <div>
                  <h2 className="text-[clamp(1.6rem,2.6vw,2.2rem)]">
                    {relatedProject.title.replace(/\s*\(Illustrative\)/i, '')}
                  </h2>
                  <p className="mt-3 max-w-[54ch] text-ink-600">{relatedProject.summary}</p>
                  <Link
                    href={`/case-studies/${relatedProject.slug}`}
                    className="link-arrow mt-5"
                  >
                    See the approach
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="section bg-bg">
        <div className="container-page grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <div>
            <p className="eyebrow">Questions</p>
            <h2 className="mt-4 max-w-[15ch]">About {service.shortTitle.toLowerCase()}.</h2>
            <Link href="/contact" className="link-arrow mt-5">
              Ask something else
            </Link>
          </div>

          <div className="divide-y divide-line border-y border-line">
            {service.faqs.map((faq) => (
              <details key={faq.question} className="group">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 text-left">
                  <span className="font-heading text-lg font-semibold leading-snug text-ink-900">
                    {faq.question}
                  </span>
                  <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line text-ink-700 transition-transform duration-200 group-open:rotate-45">
                    <span className="text-lg leading-none" aria-hidden="true">+</span>
                  </span>
                </summary>
                <p className="max-w-[62ch] pb-6 pr-10 text-ink-600">{faq.answer}</p>
              </details>
            ))}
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
              <h2 className="mt-3 max-w-[22ch] text-on-dark-heading">
                Get a prioritised list of what we would fix first.
              </h2>
            </div>
            <Link
              href="/contact"
              data-cta="get_free_audit"
              data-cta-location={`service_footer_${service.slug}`}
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
