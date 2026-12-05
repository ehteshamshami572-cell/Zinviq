import React from 'react';

const PLATFORMS = ['Shopify', 'WordPress', 'WooCommerce', 'Next.js', 'Klaviyo', 'GA4'];

export function SocialProof() {
  return (
    <section
      aria-label="Platforms and tools we work with"
      className="border-y border-line bg-bg-soft"
    >
      <div className="container-page flex flex-col gap-4 py-6 md:flex-row md:items-center md:justify-between">
        <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-ink-500">
          Platforms we build on
        </p>

        <ul className="flex flex-wrap items-center gap-x-7 gap-y-2">
          {PLATFORMS.map((platform) => (
            <li
              key={platform}
              className="inline-flex items-center gap-2 font-heading text-sm font-semibold text-ink-700"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-brand-400" aria-hidden="true" />
              {platform}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
