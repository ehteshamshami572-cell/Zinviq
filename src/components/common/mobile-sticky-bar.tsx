'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { isWhatsappEnabled, whatsappUrl } from '@/lib/contact-config';
import { EVENTS, pushEvent } from '@/lib/analytics';

export function MobileStickyBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-2.5 border-t border-line bg-bg px-4 py-3 pb-[calc(12px+env(safe-area-inset-bottom))] md:hidden"
      aria-label="Quick actions"
    >
      <Link
        href="/contact"
        data-cta="get_free_audit"
        data-cta-location="mobile_sticky_bar"
        className="inline-flex h-12 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-control bg-brand-500 px-5 text-base font-semibold text-ink-900 transition-colors hover:bg-brand-400"
      >
        Start a project
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </Link>

      {isWhatsappEnabled && (
        <a
          href={whatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Zinviq on WhatsApp"
          data-cta="whatsapp"
          data-cta-location="mobile_sticky_bar"
          onClick={() => pushEvent(EVENTS.whatsappClick, { cta_location: 'mobile_sticky_bar' })}
          className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-control border border-line bg-bg-soft text-ink-700 transition-colors hover:border-ink-400 hover:text-ink-900"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
        </a>
      )}
    </div>
  );
}
