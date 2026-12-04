import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const WORK_HIGHLIGHTS = [
  {
    slug: 'aura-luxe-shopify',
    title: 'Shopify Store Rebuild (Example)',
    description:
      'Custom Liquid storefront and slide-out cart drawer built without app bloat.',
    tags: ['Shopify', 'Checkout CRO'],
    image: '/images/project-preview.svg',
    imageAlt: 'Shopify storefront rebuild layout preview',
  },
  {
    slug: 'novacrest-wordpress-portal',
    title: 'WordPress Publishing Platform (Example)',
    description:
      'Native Gutenberg block architecture that editors manage without a page builder.',
    tags: ['WordPress', 'Custom Blocks'],
    image: '/images/project-preview.svg',
    imageAlt: 'WordPress publishing platform layout preview',
  },
  {
    slug: 'nordic-biohealth-seo',
    title: 'Technical SEO Programme (Example)',
    description:
      'Crawlability, canonical rules, and structured collection pages with monthly reporting.',
    tags: ['Technical SEO', 'Search Console'],
    image: '/images/project-preview.svg',
    imageAlt: 'Technical SEO architecture preview',
  },
];

export function ProjectShowcase() {
  return (
    <section
      id="work"
      className="bg-bg-soft py-section-sm md:py-section-md lg:py-section-lg"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        <div className="mb-12">
          <h2 className="font-heading text-ink-900">Recent work</h2>
          <p className="mt-4 max-w-[640px] text-[clamp(1.125rem,1.5vw,1.25rem)] leading-[1.6] text-ink-600">
            A look at how we build.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {WORK_HIGHLIGHTS.map((project) => (
            <article
              key={project.slug}
              className="flex flex-col overflow-hidden rounded-card border border-line bg-bg shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card-hover motion-reduce:hover:translate-y-0"
            >
              <div className="aspect-[16/10] border-b border-line bg-bg-soft">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  width={800}
                  height={500}
                  unoptimized
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-heading text-ink-900">{project.title}</h3>
                <p className="mt-2 text-ink-600">{project.description}</p>

                <ul className="mb-6 mt-4 flex flex-wrap gap-2" aria-label="Project scope">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-control border border-line bg-bg-soft px-3 py-1 text-sm font-medium text-ink-700"
                    >
                      {tag}
                    </li>
                  ))}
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
