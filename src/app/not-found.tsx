import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export const metadata = {
  title: '404 - Page Not Found',
  description: 'The requested page could not be located on Zinviq.',
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <section className="bg-bg py-section-sm md:py-section-md lg:py-section-lg">
      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium text-ink-500">404</p>
          <h1 className="mt-4 font-heading text-ink-900">Page not found</h1>
          <p className="mx-auto mt-6 max-w-[640px] text-lg text-ink-600">
            The page you are looking for may have moved or is no longer available.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/">
              <Button variant="primary">Return to homepage</Button>
            </Link>
            <Link href="/services">
              <Button variant="secondary">View services</Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
