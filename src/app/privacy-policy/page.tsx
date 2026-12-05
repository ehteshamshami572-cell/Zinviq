import React from 'react';
import type { Metadata } from 'next';
import { OG_IMAGE, SITE_URL } from '@/lib/site-config';
import { CONTACT_EMAIL } from '@/lib/contact-config';

export const metadata: Metadata = {
  title: 'Privacy & Cookie Policy',
  description:
    'How Zinviq handles enquiry data, cookies, consent, analytics, chat, push notifications and third-party processors.',
  alternates: { canonical: `${SITE_URL}/privacy-policy` },
  openGraph: {
    title: 'Privacy & Cookie Policy | Zinviq',
    description: 'Data handling, analytics consent and processor details for Zinviq.',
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
    <>
      <section className="border-b border-line bg-bg-soft">
        <div className="container-page py-14 md:py-20">
          <p className="eyebrow">Legal</p>
          <h1 className="mt-4 text-[clamp(2.4rem,5vw,3.8rem)]">Privacy &amp; Cookie Policy</h1>
          <p className="mt-4 text-sm text-ink-500">Last updated: December 2026</p>
        </div>
      </section>

      <section className="section bg-bg">
        <div className="container-page">
          <div className="legal-prose mx-auto max-w-3xl">
            <p>
              This policy explains what Zinviq Digital Technologies (&ldquo;Zinviq&rdquo;,
              &ldquo;we&rdquo;) collects when you use this website, why we collect it and
              which processors are involved. It is written to match what the site
              actually does.
            </p>

            <h2>1. Who is responsible</h2>
            <p>
              Zinviq Digital Technologies is the controller for enquiry data submitted
              through this site. Questions about this policy or a data request can be
              sent to{' '}
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
            </p>

            <h2>2. What we collect</h2>
            <ul>
              <li>
                <strong>Enquiry details:</strong> your name, email address, optional
                website URL and the message you submit through the contact form.
              </li>
              <li>
                <strong>Technical data:</strong> IP address and request metadata used for
                rate limiting, abuse prevention and basic security logging.
              </li>
              <li>
                <strong>Optional analytics and messaging data:</strong> only after you
                select &ldquo;Accept all&rdquo; in the cookie banner.
              </li>
            </ul>

            <h2>3. Why we use it</h2>
            <ul>
              <li>To reply to your enquiry and prepare a scoped audit or proposal.</li>
              <li>To manage an active client relationship and project communication.</li>
              <li>To protect the site against spam, automated abuse and attacks.</li>
              <li>
                To understand aggregate site usage where you have consented to analytics.
              </li>
              <li>To meet legal, tax or accounting obligations where applicable.</li>
            </ul>
            <p>
              We rely on legitimate interests for responding to enquiries and securing
              the site, on consent for optional analytics, chat and push notifications,
              and on contract performance once an engagement begins.
            </p>

            <h2>4. Cookies and consent</h2>
            <p>
              Necessary storage runs the site and remembers your cookie choice. Nothing
              optional loads before you select &ldquo;Accept all&rdquo;. Google Consent
              Mode defaults to denied for analytics and advertising storage, and you can
              reopen your preference from the footer at any time.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-line">
                    <th className="py-3 pr-4 font-semibold text-ink-900">Category</th>
                    <th className="py-3 pr-4 font-semibold text-ink-900">Provider</th>
                    <th className="py-3 font-semibold text-ink-900">Purpose</th>
                  </tr>
                </thead>
                <tbody className="align-top">
                  <tr className="border-b border-line">
                    <td className="py-3 pr-4">Necessary</td>
                    <td className="py-3 pr-4">This site</td>
                    <td className="py-3">
                      Stores your cookie choice and protects the contact form.
                    </td>
                  </tr>
                  <tr className="border-b border-line">
                    <td className="py-3 pr-4">Analytics</td>
                    <td className="py-3 pr-4">Google Tag Manager / GA4</td>
                    <td className="py-3">
                      Aggregate page and event measurement after consent.
                    </td>
                  </tr>
                  <tr className="border-b border-line">
                    <td className="py-3 pr-4">Support chat</td>
                    <td className="py-3 pr-4">Tawk.to</td>
                    <td className="py-3">
                      Live chat widget, loaded only after consent.
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4">Push notifications</td>
                    <td className="py-3 pr-4">OneSignal</td>
                    <td className="py-3">
                      Optional browser notifications, loaded only after consent.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2>5. Processors we use</h2>
            <ul>
              <li>
                <strong>Netlify</strong> — website hosting and edge delivery.
              </li>
              <li>
                <strong>Resend</strong> — delivery of contact-form email to the studio.
              </li>
              <li>
                <strong>Upstash Redis</strong> — rate limiting for form submissions.
              </li>
              <li>
                <strong>Cloudflare Turnstile</strong> — optional spam protection on the
                contact form.
              </li>
              <li>
                <strong>Google Tag Manager and Google Analytics 4</strong> — analytics
                measurement, after consent.
              </li>
              <li>
                <strong>Tawk.to and OneSignal</strong> — chat and push notifications,
                after consent.
              </li>
            </ul>
            <p>
              These providers may process data outside your country. Where required,
              transfers rely on the provider&apos;s standard contractual safeguards.
            </p>

            <h2>6. Retention</h2>
            <p>
              Enquiry details are kept while we handle the enquiry and for a reasonable
              period afterwards so we can pick up the conversation. Analytics data is
              retained according to the Google Analytics property settings. Rate-limit
              counters expire automatically. We do not sell or rent personal data.
            </p>

            <h2>7. Your rights</h2>
            <p>
              Depending on where you live, you may have the right to access, correct or
              delete your personal data, object to certain processing, withdraw consent,
              or request a copy of the data we hold. To exercise a right, email{' '}
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. You also have the
              right to complain to your local data-protection authority.
            </p>

            <h2>8. Security</h2>
            <p>
              The site uses HTTPS, restricted security headers, rate limiting, a honeypot
              and optional Turnstile verification. No method of transmission or storage
              is completely secure, so we cannot promise absolute security.
            </p>

            <h2>9. Changes</h2>
            <p>
              We may update this policy when the site or our processors change. The date
              at the top of this page reflects the latest revision.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
