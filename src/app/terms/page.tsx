import React from 'react';
import type { Metadata } from 'next';
import { OG_IMAGE, SITE_URL } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Terms of Engagement',
  description:
    'Terms covering Zinviq audit requests, project scoping, delivery milestones and client responsibilities.',
  alternates: { canonical: `${SITE_URL}/terms` },
  openGraph: {
    title: 'Terms of Engagement | Zinviq',
    description: 'Scope, delivery and engagement terms for Zinviq services.',
    url: `${SITE_URL}/terms`,
    images: [OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function TermsPage() {
  return (
    <section className="bg-bg py-section-sm md:py-section-md lg:py-section-lg">
      <div className="mx-auto max-w-4xl px-6 md:px-8">
        <h1 className="font-heading text-ink-900">Terms of Engagement</h1>
        <p className="mt-4 text-sm text-ink-500">Last updated: November 2026</p>

        <div className="mt-8 space-y-6 rounded-card border border-line bg-bg-soft p-8 text-ink-600 md:p-12">
          <h2 className="font-heading text-xl font-semibold text-ink-900">1. Scope of Services</h2>
          <p>
            Zinviq provides Shopify and WordPress development, technical SEO, and paid acquisition
            services as detailed in agreed Statements of Work (SOW).
          </p>

          <h2 className="pt-2 font-heading text-xl font-semibold text-ink-900">
            2. Intellectual Property Ownership
          </h2>
          <p>
            Upon full settlement of milestone invoices, ownership of custom themes, custom code,
            and deliverables produced by Zinviq transfers to the client as set out in the signed
            agreement.
          </p>

          <h2 className="pt-2 font-heading text-xl font-semibold text-ink-900">
            3. Performance &amp; Reporting
          </h2>
          <p>
            Zinviq commits to professional coding standards, agreed performance budgets, and
            milestone schedules. Search engine algorithms and ad auction costs remain subject to
            third-party platform changes.
          </p>

          <h2 className="pt-2 font-heading text-xl font-semibold text-ink-900">4. Contact</h2>
          <p>
            For inquiries regarding service agreements, contact{' '}
            <a
              href="mailto:contracts@zinviq.com"
              className="font-medium text-brand-600 underline"
            >
              contracts@zinviq.com
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
