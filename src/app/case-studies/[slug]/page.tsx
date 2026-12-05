import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check, ChevronRight } from 'lucide-react';
import { OG_IMAGE, SITE_URL } from '@/lib/site-config';
import { serializeJsonLd } from '@/lib/json-ld';
import { PROJECTS_DATA } from '@/constants/projects-data';

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

function cleanTitle(title: string) {
  return title.replace(/\s*\(Illustrative\)/i, '');
}

export async function generateStaticParams() {
  return PROJECTS_DATA.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS_DATA.find((item) => item.slug === slug);
  if (!project) {
    return { title: 'Case Study Not Found' };
  }

  return {
    title: `${cleanTitle(project.title)} (Illustrative)`,
    description: project.summary,
    alternates: {
      canonical: `${SITE_URL}/case-studies/${project.slug}`,
    },
    openGraph: {
      title: `${cleanTitle(project.title)} | Zinviq`,
      description: project.summary,
      url: `${SITE_URL}/case-studies/${project.slug}`,
      type: 'article',
      images: [OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${cleanTitle(project.title)} | Zinviq`,
      description: project.summary,
      images: ['/brand/og-image.png'],
    },
  };
}

export default async function CaseStudyDetailPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const project = PROJECTS_DATA.find((item) => item.slug === slug);
  if (!project) {
    notFound();
  }

  const related = PROJECTS_DATA.filter((item) => item.slug !== project.slug).slice(0, 3);

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Example engagements',
        item: `${SITE_URL}/case-studies`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: cleanTitle(project.title),
        item: `${SITE_URL}/case-studies/${project.slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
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
            <Link href="/case-studies" className="hover:text-ink-900">
              Example engagements
            </Link>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
            <span className="font-medium text-ink-900">{cleanTitle(project.title)}</span>
          </nav>

          <div className="mt-10 max-w-4xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.1em] text-brand-800">
                {project.categoryLabel}
              </span>
              <span className="rounded-full border border-line bg-bg-soft px-3 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.1em] text-ink-500">
                Illustrative example
              </span>
              <span className="text-xs text-ink-500">{project.industry}</span>
            </div>

            <h1 className="mt-5 text-[clamp(2.4rem,4.8vw,3.9rem)]">
              {cleanTitle(project.title)}
            </h1>
            <p className="mt-5 max-w-[62ch] text-lead text-ink-600">{project.summary}</p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                data-cta="get_free_audit"
                data-cta-location={`case_study_${project.slug}`}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-control bg-brand-500 px-6 text-base font-semibold text-ink-900 transition-colors hover:bg-brand-400"
              >
                Discuss a similar project
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/case-studies"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-control border border-line bg-bg-soft px-6 text-base font-semibold text-ink-900 transition-colors hover:border-ink-900"
              >
                All examples
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section border-y border-line bg-bg-soft">
        <div className="container-page grid gap-10 lg:grid-cols-2 lg:gap-12">
          <article className="rounded-panel border border-line bg-bg p-8 md:p-10">
            <p className="eyebrow">The challenge</p>
            <p className="mt-5 text-lg leading-relaxed text-ink-700">{project.challenge}</p>
          </article>
          <article className="rounded-panel border border-line bg-bg p-8 md:p-10">
            <p className="eyebrow">The approach</p>
            <p className="mt-5 text-lg leading-relaxed text-ink-700">{project.solution}</p>
          </article>
        </div>
      </section>

      <section className="section bg-bg">
        <div className="container-page grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <p className="eyebrow">Deliverables</p>
            <h2 className="mt-4 max-w-[16ch]">What the engagement includes.</h2>
            <ul className="mt-8 space-y-4">
              {project.deliverablesList.map((item) => (
                <li key={item} className="flex items-start gap-3 border-b border-line pb-4 text-ink-700">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <aside>
            <div className="rounded-panel border border-line bg-bg-soft p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-500">
                Engagement snapshot
              </p>
              <p className="mt-2 text-sm text-ink-500">
                Illustrative framing, not a verified client outcome.
              </p>
              <div className="mt-5 border-t border-line pt-5">
                <p className="font-heading text-2xl font-bold text-ink-900">
                  {project.impactMetric.value}
                </p>
                <p className="mt-1 text-sm text-ink-600">{project.impactMetric.label}</p>
              </div>
              <dl className="mt-5 space-y-3 border-t border-line pt-5">
                {project.secondaryMetrics.map((metric) => (
                  <div key={metric.label} className="flex items-start justify-between gap-4">
                    <dt className="text-sm text-ink-500">{metric.label}</dt>
                    <dd className="text-right text-sm font-medium text-ink-900">
                      {metric.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="mt-5 border-t border-line pt-5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-500">
                  Stack
                </p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-line bg-bg px-2.5 py-1 text-[0.6875rem] font-medium text-ink-600"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="section border-y border-line bg-bg-soft">
        <div className="container-page">
          <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
            <div>
              <p className="eyebrow">Verification</p>
              <h2 className="mt-4 max-w-[14ch]">What we would check.</h2>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2">
              {project.resultsOverview.map((item) => (
                <li key={item} className="rounded-card border border-line bg-bg p-5 text-ink-600">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section bg-bg">
        <div className="container-page">
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="eyebrow">More examples</p>
              <h2 className="mt-4">Other approaches.</h2>
            </div>
            <Link href="/case-studies" className="link-arrow hidden sm:inline-flex">
              See all
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/case-studies/${item.slug}`}
                className="group rounded-card border border-line bg-bg-soft p-6 transition-colors hover:border-ink-400"
              >
                <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-brand-700">
                  {item.categoryLabel}
                </span>
                <h3 className="mt-3 text-lg leading-snug">{cleanTitle(item.title)}</h3>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-900">
                  See the approach
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-t border-line bg-bg-soft">
        <div className="container-page">
          <div className="flex flex-col gap-6 rounded-panel bg-ink-900 p-8 md:flex-row md:items-center md:justify-between md:p-12">
            <div>
              <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-brand-300">
                Your version
              </p>
              <h2 className="mt-3 max-w-[24ch] text-on-dark-heading">
                Tell us what is broken. We will tell you what we would do first.
              </h2>
            </div>
            <Link
              href="/contact"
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
