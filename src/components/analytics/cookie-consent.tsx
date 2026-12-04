'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { CONSENT_OPEN_EVENT, readConsent, saveConsent } from '@/lib/analytics';

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(readConsent() === null);
    const open = () => setVisible(true);
    window.addEventListener(CONSENT_OPEN_EVENT, open);
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, open);
  }, []);

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-consent-title"
      aria-describedby="cookie-consent-description"
      className="fixed inset-x-0 bottom-0 z-[90] border-t border-line bg-bg px-6 py-6 shadow-card-hover"
    >
      <div className="mx-auto flex max-w-[1200px] flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 id="cookie-consent-title" className="font-heading text-base font-semibold text-ink-900">
            Cookie preferences
          </h2>
          <p
            id="cookie-consent-description"
            className="mt-1 max-w-3xl text-sm leading-relaxed text-ink-600"
          >
            We use necessary storage for this site to work. With your permission, Google Analytics
            via Google Tag Manager, live chat, and push notifications help us understand enquiries
            and reply to visitors. See our{' '}
            <Link href="/privacy-policy" className="font-medium text-brand-600 underline hover:text-brand-700">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => {
              saveConsent('necessary');
              setVisible(false);
            }}
            className="inline-flex h-12 items-center justify-center rounded-control border border-line bg-bg px-6 text-base font-semibold text-ink-900 transition-colors hover:bg-bg-soft"
          >
            Necessary only
          </button>
          <button
            type="button"
            onClick={() => {
              saveConsent('all');
              setVisible(false);
            }}
            className="inline-flex h-12 items-center justify-center rounded-control bg-brand-600 px-6 text-base font-semibold text-white transition-colors hover:bg-brand-700"
          >
            Accept all
          </button>
        </div>
      </div>
    </div>
  );
}
