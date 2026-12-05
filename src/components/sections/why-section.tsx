import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Ruler, Users, FileCheck2 } from 'lucide-react';

const REASONS = [
  {
    icon: Users,
    title: 'One team, one thread',
    description:
      'Strategy, design, engineering and acquisition sit together. You are not passed between three agencies that each blame the other.',
  },
  {
    icon: Ruler,
    title: 'Scope before spend',
    description:
      'You receive a written scope, milestones and a fixed quote before work starts. Changes are discussed and priced, not discovered on an invoice.',
  },
  {
    icon: ShieldCheck,
    title: 'Measurement before claims',
    description:
      'We record a baseline first, then report against it. If a number cannot be verified, we do not put it on the site.',
  },
  {
    icon: FileCheck2,
    title: 'No borrowed proof',
    description:
      'No invented testimonials, client logos or award badges. Real references are shared during scoping, with permission.',
  },
];

export function WhySection() {
  return (
    <section className="section bg-bg">
      <div className="container-page">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="eyebrow">Why Zinviq</p>
            <h2 className="mt-5 max-w-[17ch]">A quieter way to buy web work.</h2>
          </div>
          <p className="max-w-[52ch] text-lead text-ink-600 lg:pb-2">
            You should not need a decoder to understand an agency. These are the four
            things we hold ourselves to on every engagement.
          </p>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden rounded-panel border border-line bg-line sm:grid-cols-2">
          {REASONS.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <article key={reason.title} className="bg-bg-soft p-7 md:p-9">
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-control border border-brand-200 bg-brand-50 text-brand-700">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-heading text-sm font-bold tracking-[0.1em] text-ink-400">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-5 text-xl">{reason.title}</h3>
                <p className="mt-2 text-[0.975rem] leading-relaxed text-ink-600">
                  {reason.description}
                </p>
              </article>
            );
          })}
        </div>

        <div className="mt-6 flex flex-col gap-4 rounded-card border border-line bg-bg-soft p-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-[62ch] text-ink-600">
            <span className="font-semibold text-ink-900">Fit check:</span> we are a good
            match for businesses that want a custom build and a measured launch. We are
            not the cheapest option, and we will say so early.
          </p>
          <Link href="/about" className="link-arrow shrink-0">
            More about the studio
          </Link>
        </div>
      </div>
    </section>
  );
}
