import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

const PRINCIPLES = [
  'You talk to the people doing the work.',
  'Fewer projects, properly finished.',
  'Plain language over agency vocabulary.',
];

export function AboutSection() {
  return (
    <section className="section border-y border-line bg-bg-soft">
      <div className="container-page grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <p className="eyebrow">The studio</p>
          <h2 className="mt-5 max-w-[16ch]">Small on purpose.</h2>
          <p className="mt-6 max-w-[44ch] text-lead text-ink-600">
            Zinviq is a focused digital studio, not a pyramid of account managers. The
            person who scopes your project is close to the person who builds it.
          </p>
          <Link href="/about" className="link-arrow mt-7">
            Read about how we work
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="rounded-panel border border-line bg-bg p-7 shadow-card md:p-10">
          <p className="font-heading text-xl font-semibold leading-snug text-ink-900 md:text-2xl">
            “We would rather show you the process than borrow a testimonial we have not
            earned.”
          </p>
          <p className="mt-4 text-sm text-ink-500">Zinviq studio principle</p>

          <ul className="mt-8 space-y-4 border-t border-line pt-6">
            {PRINCIPLES.map((principle) => (
              <li key={principle} className="flex items-start gap-3 text-ink-700">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500"
                />
                {principle}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
