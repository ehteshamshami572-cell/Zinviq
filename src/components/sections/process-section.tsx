import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Check } from 'lucide-react';

const STEPS = [
  {
    number: '01',
    title: 'Audit',
    description:
      'We review the storefront, analytics, tracking and current bottlenecks, then agree what success should look like.',
    output: 'A prioritised issue list and a recorded baseline.',
  },
  {
    number: '02',
    title: 'Plan',
    description:
      'Scope, milestones, dependencies and a fixed quote are written down before design or development starts.',
    output: 'A signed scope with dates and responsibilities.',
  },
  {
    number: '03',
    title: 'Build',
    description:
      'Work happens on a staging site with a progress update every week and a review link you can check at any time.',
    output: 'Staging access, weekly notes and a QA checklist.',
  },
  {
    number: '04',
    title: 'Launch',
    description:
      'We test, go live and compare the result against the baseline — including what still needs attention.',
    output: 'A launch report with before-and-after checks.',
  },
];

const GUARANTEES = [
  'Written scope before work',
  'Baseline recorded before claims',
  'Weekly progress updates',
];

export function ProcessSection() {
  return (
    <section id="process" className="section-dark section relative overflow-hidden">
      <div aria-hidden="true" className="dot-grid pointer-events-none absolute inset-0 opacity-30" />
      <div
        aria-hidden="true"
        className="teal-glow pointer-events-none absolute -left-40 top-1/3 h-[460px] w-[460px] opacity-60"
      />

      <div className="container-page relative">
        <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow">How we work</p>
            <h2 className="mt-5 max-w-[15ch] text-on-dark-heading">
              A written plan, a staging build, a weekly update.
            </h2>
            <p className="mt-6 max-w-[42ch] text-on-dark-body">
              No mystery sprints. You can see what is being built, what it costs and
              what has actually changed at every stage.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-control bg-brand-500 px-6 text-base font-semibold text-ink-900 transition-colors hover:bg-brand-400"
              data-cta="get_free_audit"
              data-cta-location="process"
            >
              Request a scoped proposal
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <ol className="relative">
            <span
              aria-hidden="true"
              className="absolute bottom-8 left-[1.4rem] top-8 w-px bg-white/15"
            />
            {STEPS.map((step, index) => (
              <li
                key={step.number}
                className={`relative grid grid-cols-[3rem_1fr] gap-5 ${
                  index === 0 ? 'pb-9' : 'border-t border-white/10 py-9'
                }`}
              >
                <span className="relative z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-ink-900 font-heading text-xs font-bold tracking-[0.08em] text-brand-300">
                  {step.number}
                </span>
                <div>
                  <h3 className="text-xl text-on-dark-heading">{step.title}</h3>
                  <p className="mt-2 max-w-[52ch] text-on-dark-body">{step.description}</p>
                  <p className="mt-3 flex items-start gap-2 text-sm text-brand-300">
                    <Check className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    {step.output}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <ul className="mt-12 grid gap-4 border-t border-white/10 pt-8 sm:grid-cols-3">
          {GUARANTEES.map((item) => (
            <li key={item} className="flex items-center gap-3 text-sm text-on-dark-heading">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-white/20 text-brand-300">
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
