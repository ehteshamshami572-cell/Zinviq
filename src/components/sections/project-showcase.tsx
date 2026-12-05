import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS_DATA } from '@/constants/projects-data';

const FEATURED_PROJECTS = PROJECTS_DATA.slice(0, 3);

function cleanTitle(title: string) {
  return title.replace(/\s*\(Illustrative\)/i, '');
}

export function ProjectShowcase() {
  return (
    <section id="work" className="section border-y border-line bg-bg-soft">
      <div className="container-page">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.82fr] lg:items-end">
          <div>
            <p className="eyebrow">Example engagements</p>
            <h2 className="mt-5 max-w-[18ch]">How we approach the work.</h2>
          </div>
          <div className="lg:pb-2">
            <p className="max-w-[50ch] text-lead text-ink-600">
              These are illustrative scenarios that show our scoping and delivery
              approach. They are not published client results or performance claims.
            </p>
            <Link href="/case-studies" className="link-arrow mt-5">
              See all example engagements
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {FEATURED_PROJECTS.map((project, index) => (
            <article
              key={project.slug}
              className="group relative flex flex-col overflow-hidden rounded-card border border-line bg-bg p-7 transition-colors duration-200 hover:border-ink-400"
            >
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 bg-brand-500"
                style={{ opacity: 0.18 + index * 0.18 }}
              />

              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-brand-700">
                  {project.categoryLabel}
                </span>
                <span className="rounded-full border border-line bg-bg-soft px-2 py-0.5 text-[0.625rem] font-semibold uppercase tracking-[0.08em] text-ink-500">
                  Illustrative
                </span>
              </div>

              <h3 className="mt-4 max-w-[20ch] text-[1.45rem] leading-tight">
                {cleanTitle(project.title)}
              </h3>
              <p className="mt-3 flex-1 text-[0.975rem] leading-relaxed text-ink-600">
                {project.summary}
              </p>

              <ul className="mt-5 flex flex-wrap gap-1.5">
                {project.techStack.slice(0, 3).map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-line bg-bg-soft px-2.5 py-1 text-[0.6875rem] font-medium text-ink-600"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              <Link
                href={`/case-studies/${project.slug}`}
                className="mt-6 inline-flex items-center gap-2 border-t border-line pt-4 text-sm font-semibold text-ink-900 transition-colors hover:text-brand-700"
                aria-label={`See the approach: illustrative ${cleanTitle(project.title)} engagement`}
              >
                See the approach
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>

        <p className="mt-8 text-sm text-ink-500">
          All examples above are hypothetical scenarios. We publish real client work
          only with written permission.
        </p>
      </div>
    </section>
  );
}
