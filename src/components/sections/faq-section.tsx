import React from 'react';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import { FAQS } from '@/constants/faqs-data';

export function FaqSection() {
  return (
    <section id="faq" className="section border-t border-line bg-bg-soft">
      <div className="container-page grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow">Common questions</p>
          <h2 className="mt-5 max-w-[14ch]">Straight answers, including the awkward ones.</h2>
          <p className="mt-5 max-w-[40ch] text-ink-600">
            If your question is not here, ask it directly. We will answer before you
            commit to anything.
          </p>
          <Link href="/contact" className="link-arrow mt-6">
            Ask a question
          </Link>
        </div>

        <div className="divide-y divide-line border-y border-line">
          {FAQS.map((faq, index) => (
            <details key={faq.q} className="group">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 text-left">
                <span className="flex items-start gap-4">
                  <span className="mt-1 font-heading text-xs font-bold tracking-[0.1em] text-brand-700">
                    0{index + 1}
                  </span>
                  <span className="font-heading text-lg font-semibold leading-snug text-ink-900 md:text-xl">
                    {faq.q}
                  </span>
                </span>
                <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-bg text-ink-700 transition-transform duration-200 group-open:rotate-45">
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </span>
              </summary>
              <div className="pb-6 pl-8 pr-12 md:pl-9">
                <p className="max-w-[62ch] text-ink-600">{faq.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
