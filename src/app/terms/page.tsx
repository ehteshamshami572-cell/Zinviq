import React from 'react';
import type { Metadata } from 'next';
import { OG_IMAGE, SITE_URL } from '@/lib/site-config';
import { CONTACT_EMAIL } from '@/lib/contact-config';

export const metadata: Metadata = {
  title: 'Terms of Engagement',
  description:
    'Terms covering Zinviq audit requests, project scoping, payment, delivery milestones, intellectual property and client responsibilities.',
  alternates: { canonical: `${SITE_URL}/terms` },
  openGraph: {
    title: 'Terms of Engagement | Zinviq',
    description: 'Scope, delivery, payment and engagement terms for Zinviq services.',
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
    <>
      <section className="border-b border-line bg-bg-soft">
        <div className="container-page py-14 md:py-20">
          <p className="eyebrow">Legal</p>
          <h1 className="mt-4 text-[clamp(2.4rem,5vw,3.8rem)]">Terms of Engagement</h1>
          <p className="mt-4 text-sm text-ink-500">Last updated: December 2026</p>
        </div>
      </section>

      <section className="section bg-bg">
        <div className="container-page">
          <div className="legal-prose mx-auto max-w-3xl">
            <p>
              These terms describe how Zinviq Digital Technologies (&ldquo;Zinviq&rdquo;,
              &ldquo;we&rdquo;) quotes and delivers work. A signed proposal or statement
              of work (&ldquo;SOW&rdquo;) takes precedence over this page where the two
              differ.
            </p>

            <h2>1. Audits and enquiries</h2>
            <p>
              A free audit is a short, good-faith review of the site you submit. It is
              not a full technical audit and does not create an obligation to proceed.
              We may decline a project if we are not a good fit.
            </p>

            <h2>2. Scope and changes</h2>
            <p>
              Every engagement begins with a written scope covering deliverables,
              milestones, dependencies and assumptions. Work outside that scope is
              treated as a change request and must be agreed in writing before it starts.
            </p>

            <h2>3. Fees and payment</h2>
            <p>
              Fees, the payment schedule and any late-payment terms are set out in the
              signed proposal or SOW. Invoices are payable in the currency and by the
              date stated there. Work may be paused if an invoice is overdue.
            </p>

            <h2>4. Client responsibilities</h2>
            <ul>
              <li>Provide timely access to platforms, accounts and content.</li>
              <li>Nominate one person who can approve work and give consolidated feedback.</li>
              <li>Ensure any content, imagery or data you supply is lawful to use.</li>
              <li>Review staging and milestone deliverables within the agreed window.</li>
            </ul>

            <h2>5. Revisions and approval</h2>
            <p>
              The number of revision rounds is stated in the SOW. Additional rounds or
              rework caused by a change in direction are scoped and priced separately.
              Approval of a milestone authorises the next stage.
            </p>

            <h2>6. Intellectual property</h2>
            <p>
              On full payment of the relevant invoices, ownership of custom code and
              deliverables produced specifically for you transfers as set out in the
              signed agreement. Third-party assets, plugins, fonts and platform
              licences remain subject to their own terms.
            </p>

            <h2>7. Third-party platforms</h2>
            <p>
              Shopify, WordPress, Google, Meta and other platforms can change their
              policies, algorithms, pricing or APIs. We do not control those platforms
              and cannot guarantee search rankings, ad performance or uninterrupted
              third-party service.
            </p>

            <h2>8. Confidentiality</h2>
            <p>
              We treat project information, analytics and commercial details as
              confidential and share them only with team members and processors who need
              them to deliver the work. We publish client work only with permission.
            </p>

            <h2>9. Liability</h2>
            <p>
              To the extent permitted by law, our liability is limited to the fees paid
              for the specific engagement giving rise to the claim. We are not liable for
              indirect or consequential loss, including lost profit or lost data, where
              that loss was not reasonably foreseeable.
            </p>

            <h2>10. Termination</h2>
            <p>
              Either party may terminate an engagement as set out in the SOW. On
              termination, you pay for work completed up to that point and we hand over
              completed deliverables and access that belong to you.
            </p>

            <h2>11. Governing law</h2>
            <p>
              The governing law and dispute-resolution forum are stated in the signed
              agreement. Nothing on this page removes rights you have under mandatory
              consumer law.
            </p>

            <h2>12. Contact</h2>
            <p>
              Questions about these terms can be sent to{' '}
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
