import React from 'react';

const PLATFORMS = [
  {
    name: 'Shopify',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M6 7h12l1 13H5L6 7z" />
        <path d="M9 7a3 3 0 0 1 6 0" />
      </svg>
    ),
  },
  {
    name: 'WordPress',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M7.5 9.5l3 7 2-5 2 5 2.5-7" />
      </svg>
    ),
  },
  {
    name: 'WooCommerce',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="5" width="18" height="12" rx="3" />
        <path d="M7 9.5l1.5 3 1.5-2 1.5 2 1.5-3" />
        <circle cx="16.5" cy="11" r="1.5" />
      </svg>
    ),
  },
  {
    name: 'Klaviyo',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 6h16v12H4z" />
        <path d="M4 7l8 6 8-6" />
      </svg>
    ),
  },
  {
    name: 'Google',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20 12.2a8 8 0 1 1-2.3-5.6" />
        <path d="M20 12h-7.5" />
      </svg>
    ),
  },
  {
    name: 'Meta',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 14c0-3.5 2.2-6 4.5-6 2 0 3.2 1.5 4.5 4 1.3-2.5 2.5-4 4.5-4 2.3 0 4.5 2.5 4.5 6 0 2.5-1.5 4-3.5 4-1.8 0-3-1.4-5.5-5.5C9.5 16.6 8.3 18 6.5 18 4.5 18 3 16.5 3 14z" />
      </svg>
    ),
  },
];

export function SocialProof() {
  return (
    <section
      className="border-y border-line bg-bg-soft py-8"
      aria-label="Supported platforms"
    >
      <div className="mx-auto flex max-w-[1200px] flex-col gap-4 px-6 md:flex-row md:items-center md:justify-between md:px-8">
        <p className="shrink-0 text-sm font-medium text-ink-500">Works with</p>

        <ul className="flex flex-wrap items-center gap-x-8 gap-y-4">
          {PLATFORMS.map((platform) => (
            <li
              key={platform.name}
              className="inline-flex items-center gap-2 font-heading text-base font-semibold text-ink-500"
            >
              {platform.icon}
              <span>{platform.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
