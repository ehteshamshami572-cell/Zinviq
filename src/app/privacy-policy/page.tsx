import React from 'react';
import type { Metadata } from 'next';
import { OG_IMAGE, SITE_URL } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Privacy & Cookie Policy',
  description:
    'How Zinviq handles enquiry data, cookies, Google Analytics consent, spam checks, and client confidentiality.',
  alternates: { canonical: `${SITE_URL}/privacy-policy` },
  openGraph: {
    title: 'Privacy & Cookie Policy | Zinviq',
    description: 'Data handling, analytics consent and confidentiality practices at Zinviq.',
    url: `${SITE_URL}/privacy-policy`,
    images: [OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-bg py-section-sm md:py-section-md lg:py-section-lg">
      <div className="mx-auto max-w-4xl px-6 md:px-8">
        <h1 className="font-heading text-ink-900">Privacy Policy</h1>
        <p className="mt-4 text-sm text-ink-500">Last updated: November 2026</p>

        <div className="mt-8 space-y-6 rounded-card border border-line bg-bg-soft p-8 text-ink-600 md:p-12">
          <h2 className="font-heading text-xl font-semibold text-ink-900">
            1. Commitment to Client Confidentiality
          </h2>
          <p>
            At Zinviq (&ldquo;we&rdquo;, &ldquo;us&rdquo;), we prioritize client confidentiality,
            data security, and privacy. When you request an audit, submit your website, or engage
            our services, we treat all intellectual property, revenue figures, store analytics, and
            technical architectures under strict confidentiality.
          </p>

          <h2 className="pt-2 font-heading text-xl font-semibold text-ink-900">
            2. Information We Collect
          </h2>
          <p>
            We collect information you provide via contact forms, project scoping calls, and email.
            This may include your full name, email address, website URL, and project notes.
          </p>

          <h2 className="pt-2 font-heading text-xl font-semibold text-ink-900">
            3. Use of Information
          </h2>
          <ul className="list-disc space-y-2 pl-6">
            <li>Perform requested website speed, checkout, and technical SEO audits.</li>
            <li>Deliver tailored development and marketing proposals.</li>
            <li>Communicate project milestones and operational updates.</li>
            <li>Comply with applicable legal and financial obligations.</li>
          </ul>

          <h2 className="pt-2 font-heading text-xl font-semibold text-ink-900">
            4. Cookies, Analytics and Consent
          </h2>
          <p>
            Necessary storage is used to run this site and remember your cookie choice. Google
            Analytics 4 is loaded through our Google Tag Manager container only after you select
            &ldquo;Accept all&rdquo;; before that, Google Consent Mode is set to denied for
            analytics and advertising storage. You can update your preference at any time in the
            footer.
          </p>

          <h2 className="pt-2 font-heading text-xl font-semibold text-ink-900">
            5. Spam Protection
          </h2>
          <p>
            Our contact form uses a honeypot field, a form-open timestamp, rate limiting, and,
            where enabled, Cloudflare Turnstile to block automated abuse.
          </p>

          <h2 className="pt-2 font-heading text-xl font-semibold text-ink-900">
            6. Retention and Third-Party Processors
          </h2>
          <p>
            Enquiry details are kept only as long as needed to respond and manage the engagement.
            Zinviq never sells or rents client information.
          </p>

          <h2 className="pt-2 font-heading text-xl font-semibold text-ink-900">
            7. Contact Information
          </h2>
          <p>
            If you have questions regarding this Privacy Policy or wish to request data deletion,
            contact us at{' '}
            <a href="mailto:legal@zinviq.com" className="font-medium text-brand-600 underline">
              legal@zinviq.com
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
