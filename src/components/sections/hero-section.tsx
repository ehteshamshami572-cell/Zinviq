import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

export function HeroSection() {
  return (
    <section className="bg-bg py-section-sm md:py-section-md lg:py-section-lg">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-12 px-6 md:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div className="flex flex-col items-start">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-bg-soft px-4 py-2 text-sm font-medium text-ink-700">
            <span className="h-2 w-2 shrink-0 rounded-full bg-success" aria-hidden="true" />
            <span>Accepting new projects</span>
          </div>

          <h1 className="font-heading text-ink-900">
            Shopify stores that load fast and convert.
          </h1>

          <p className="mt-6 max-w-[640px] text-[clamp(1.125rem,1.5vw,1.25rem)] leading-[1.6] text-ink-600">
            We build custom Shopify and WordPress sites, fix technical SEO, and run paid ads, with a
            fixed scope upfront and a progress update every week.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-6">
            <Link
              href="#contact"
              data-cta="get_free_store_audit"
              data-cta-location="hero"
              className="inline-flex h-12 items-center justify-center whitespace-nowrap rounded-control bg-brand-600 px-6 text-base font-semibold text-white transition-colors hover:bg-brand-700"
            >
              Get a free store audit
            </Link>

            <Link
              href="#work"
              data-cta="see_our_work"
              data-cta-location="hero"
              className="inline-flex items-center gap-2 text-base font-semibold text-brand-600 underline-offset-4 transition-colors hover:text-brand-700 hover:underline"
            >
              See our work <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>

          <p className="mt-6 text-sm leading-normal text-ink-500">
            4&ndash;8 week typical build &middot; Fixed-scope quotes &middot; Audit within 24 hours
          </p>
        </div>

        <div>
          <figure className="aspect-[4/3] overflow-hidden rounded-card border border-line bg-bg-soft shadow-card">
            {/* Replace with a real store screenshot or PageSpeed report (.webp/.png) and remove unoptimized */}
            <Image
              src="/images/hero-preview.svg"
              alt="Storefront performance and checkout layout preview"
              width={1200}
              height={900}
              priority
              unoptimized
              className="h-full w-full object-cover"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}
