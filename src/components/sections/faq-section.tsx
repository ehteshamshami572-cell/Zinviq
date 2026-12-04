import React from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '@/constants/faqs-data';

export function FaqSection() {
  return (
    <section
      id="faq"
      className="bg-bg py-section-sm md:py-section-md lg:py-section-lg"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        <div className="mb-12">
          <h2 className="font-heading text-ink-900">Common questions</h2>
        </div>

        <div className="max-w-[780px] border-t border-line">
          {FAQS.map((faq) => (
            <details key={faq.q} className="group border-b border-line">
              <summary className="flex min-h-12 w-full cursor-pointer list-none items-center justify-between gap-4 py-6 text-left font-heading text-lg font-semibold leading-[1.4] text-ink-900 [&::-webkit-details-marker]:hidden">
                <span>{faq.q}</span>
                <ChevronDown
                  className="h-5 w-5 shrink-0 text-ink-500 transition-transform duration-200 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <div className="pb-6">
                <p className="max-w-[65ch] text-ink-600">{faq.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
