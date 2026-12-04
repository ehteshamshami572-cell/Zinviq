import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { OG_IMAGE, SITE_URL } from '@/lib/site-config';
import { PROJECTS_DATA } from '@/constants/projects-data';

export const metadata: Metadata = {
  title: 'Recent Work',
  description:
    'Illustrative engagement examples across Shopify, WordPress, technical SEO, and paid acquisition.',
  alternates: {
    canonical: `${SITE_URL}/case-studies`,
  },
  openGraph: {
    title: 'Recent Work | Zinviq',
    description:
      'Illustrative Shopify, WordPress, SEO, and paid acquisition engagements showing our delivery approach.',
    url: `${SITE_URL}/case-studies`,
    images: [OG_IMAGE],
  },
};

export default function CaseStudiesPage() {
  return (
    <section className="bg-bg py-section-sm md:py-section-md lg:py-section-lg">
      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        <div className="mb-12 max-w-3xl">
          <h1 className="font-heading text-ink-900">Recent work</h1>
          <p className="mt-6 max-w-[640px] text-[clamp(1.125rem,1.5vw,1.25rem)] leading-[1.6] text-ink-600">
            Example engagements showing how we scope, build, and report on Shopify, WordPress,
            technical SEO, and paid acquisition.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS_DATA.map((project) => (
            <article
              key={project.id}
              className="flex flex-col overflow-hidden rounded-card border border-line bg-bg shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card-hover motion-reduce:hover:translate-y-0"
            >
              <div className="aspect-[16/10] border-b border-line bg-bg-soft">
                <Image
                  src="/images/project-preview.svg"
                  alt={`${project.title} preview`}
                  width={800}
                  height={500}
                  unoptimized
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h2 className="font-heading text-[1.375rem] font-semibold leading-[1.3] text-ink-900">
                  {project.title}
                </h2>
                <p className="mt-2 text-ink-600">{project.summary}</p>

                <ul className="mb-6 mt-4 flex flex-wrap gap-2">
                  <li className="rounded-control border border-line bg-bg-soft px-3 py-1 text-sm font-medium text-ink-700">
                    {project.categoryLabel}
                  </li>
                  <li className="rounded-control border border-line bg-bg-soft px-3 py-1 text-sm font-medium text-ink-700">
                    {project.industry}
                  </li>
                </ul>

                <Link
                  href={`/case-studies/${project.slug}`}
                  className="mt-auto inline-flex items-center gap-2 font-semibold text-brand-600 underline-offset-4 transition-colors hover:text-brand-700 hover:underline"
                >
                  View project <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
