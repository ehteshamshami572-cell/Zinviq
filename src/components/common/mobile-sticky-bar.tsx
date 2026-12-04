'use client';

import React from 'react';
import Link from 'next/link';
import { MessageCircle } from 'lucide-react';
import { isWhatsappEnabled, whatsappUrl } from '@/lib/contact-config';
import { EVENTS, pushEvent } from '@/lib/analytics';

export function MobileStickyBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-3 border-t border-line bg-bg px-6 py-3 pb-[calc(12px+env(safe-area-inset-bottom))] md:hidden"
      aria-label="Quick actions"
    >
      <Link
        href="/#contact"
        data-cta="get_free_audit"
        data-cta-location="mobile_sticky_bar"
        className="inline-flex h-12 flex-1 items-center justify-center whitespace-nowrap rounded-control bg-brand-600 px-6 text-base font-semibold text-white transition-colors hover:bg-brand-700"
      >
        Get a free audit
      </Link>

      {isWhatsappEnabled && (
        <a
          href={whatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          data-cta="whatsapp"
          data-cta-location="mobile_sticky_bar"
          onClick={() => pushEvent(EVENTS.whatsappClick, { cta_location: 'mobile_sticky_bar' })}
          className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-control border border-line bg-bg text-ink-700 transition-colors hover:border-ink-500 hover:bg-bg-soft hover:text-ink-900"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
        </a>
      )}
    </div>
  );
}
