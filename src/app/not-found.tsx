import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export const metadata = {
  title: '404 — Page Not Found',
  description: 'The requested page could not be located on Zinviq.',
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-bg">
      <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0" />
      <div className="container-page relative py-20 md:py-32">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-heading text-sm font-bold tracking-[0.24em] text-brand-700">404</p>
          <h1 className="mt-5 text-[clamp(2.6rem,5.4vw,4.4rem)]">This page is not here.</h1>
          <p className="mx-auto mt-5 max-w-[52ch] text-lead text-ink-600">
            It may have moved, or the link may be out of date. The services and example
            engagements are still where you left them.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-control bg-brand-500 px-6 text-base font-semibold text-ink-900 transition-colors hover:bg-brand-400"
            >
              Return to homepage
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/services"
              className="inline-flex h-12 items-center justify-center rounded-control border border-line bg-bg-soft px-6 text-base font-semibold text-ink-900 transition-colors hover:border-ink-900"
            >
              View services
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
