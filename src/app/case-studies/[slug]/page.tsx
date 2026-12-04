import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Check, ChevronRight } from 'lucide-react';
import { OG_IMAGE, SITE_URL } from '@/lib/site-config';
import { serializeJsonLd } from '@/lib/json-ld';
import { PROJECTS_DATA } from '@/constants/projects-data';
import { Button } from '@/components/ui/button';

interface CaseStudyPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return PROJECTS_DATA.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: CaseStudyPageProps): Promise<Metadata> {
  const project = PROJECTS_DATA.find((p) => p.slug === params.slug);
  if (!project) {
    return { title: 'Case Study Not Found' };
  }

  return {
    title: project.title,
    description: project.summary,
    alternates: {
      canonical: `${SITE_URL}/case-studies/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} | Zinviq`,
      description: project.summary,
      url: `${SITE_URL}/case-studies/${project.slug}`,
      siteName: 'Zinviq',
      type: 'article',
      images: [OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: project.title,
      description: project.summary,
      images: ['/brand/og-image.png'],
    },
  };
}

export default function CaseStudyDetailPage({ params }: CaseStudyPageProps) {
  const project = PROJECTS_DATA.find((p) => p.slug === params.slug);
  if (!project) {
    notFound();
  }

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Work', item: `${SITE_URL}/case-studies` },
      {
        '@type': 'ListItem',
        position: 3,
        name: project.title,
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

      <section className="bg-bg py-section-sm md:py-section-md lg:py-section-lg">
        <div className="mx-auto max-w-[1200px] px-6 md:px-8">
          <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-sm text-ink-500">
            <Link href="/" className="hover:text-ink-900">
              Home
            </Link>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
            <Link href="/case-studies" className="hover:text-ink-900">
              Work
            </Link>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
            <span className="font-medium text-ink-900">{project.categoryLabel}</span>
          </nav>

          <div className="max-w-3xl">
            <h1 className="font-heading text-ink-900">{project.title}</h1>
            <p className="mt-6 max-w-[640px] text-[clamp(1.125rem,1.5vw,1.25rem)] leading-[1.6] text-ink-600">
              {project.summary}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <article className="rounded-card border border-line bg-bg-soft p-8">
              <h2 className="font-heading text-2xl font-bold text-ink-900">The challenge</h2>
              <p className="mt-4 text-ink-600">{project.challenge}</p>
            </article>

            <article className="rounded-card border border-brand-100 bg-brand-50 p-8">
              <h2 className="font-heading text-2xl font-bold text-ink-900">The approach</h2>
              <p className="mt-4 text-ink-600">{project.solution}</p>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-bg-soft py-section-sm md:py-section-md lg:py-section-lg">
        <div className="mx-auto max-w-[1200px] px-6 md:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            <div>
              <h2 className="font-heading text-ink-900">Deliverables</h2>
              <ul className="mt-6 space-y-3">
                {project.deliverablesList.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-ink-700">
                    <Check
                      className="mt-1 h-5 w-5 shrink-0 text-brand-600"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-heading text-ink-900">What we verify</h2>
              <ul className="mt-6 space-y-3">
                {project.resultsOverview?.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-ink-700">
                    <Check
                      className="mt-1 h-5 w-5 shrink-0 text-brand-600"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap gap-4">
            <Link href="/#contact">
              <Button variant="primary">Get a free store audit</Button>
            </Link>
            <Link href="/case-studies">
              <Button variant="secondary">Back to work</Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
