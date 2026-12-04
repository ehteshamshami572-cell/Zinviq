'use client';

import { openCookieSettings } from '@/lib/analytics';

export function CookieSettingsButton() {
  return (
    <button
      type="button"
      onClick={openCookieSettings}
      className="rounded-control text-sm text-on-dark-body underline-offset-4 transition-colors hover:text-on-dark-heading hover:underline"
    >
      Cookie settings
    </button>
  );
}
