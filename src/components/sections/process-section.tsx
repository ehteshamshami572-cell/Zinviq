import React from 'react';
import { Check } from 'lucide-react';

const STEPS = [
  {
    number: '1',
    title: 'Audit',
    description: 'We review your store, analytics and goals.',
  },
  {
    number: '2',
    title: 'Plan',
    description: 'You get a written scope, timeline and fixed quote.',
  },
  {
    number: '3',
    title: 'Build',
    description: 'We build on a staging site with weekly updates.',
  },
  {
    number: '4',
    title: 'Launch',
    description: 'We go live, test, and report on results.',
  },
];

const GUARANTEES = [
  'Written scope before work',
  'Baseline before claims',
  'Weekly updates',
];

export function ProcessSection() {
  return (
    <section
      id="process"
      className="bg-ink-900 py-section-sm text-on-dark-body md:py-section-md lg:py-section-lg"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        <div className="mb-12">
          <h2 className="font-heading text-on-dark-heading">How a project works</h2>
        </div>

        <ol className="grid grid-cols-1 gap-x-6 gap-y-8 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step) => (
            <li key={step.number} className="border-t border-white/20 pt-6">
              <span
                className="mb-3 inline-block font-heading text-[1.375rem] font-bold leading-[1.3] text-brand-100"
                aria-hidden="true"
              >
                {step.number}
              </span>
              <h3 className="font-heading text-on-dark-heading">{step.title}</h3>
              <p className="mt-2 text-on-dark-body">{step.description}</p>
            </li>
          ))}
        </ol>

        <ul className="mt-12 grid grid-cols-1 gap-x-6 gap-y-4 border-t border-white/20 pt-8 md:grid-cols-3">
          {GUARANTEES.map((item) => (
            <li
              key={item}
              className="flex items-center gap-3 font-medium text-on-dark-heading"
            >
              <Check className="h-5 w-5 shrink-0 text-brand-100" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
