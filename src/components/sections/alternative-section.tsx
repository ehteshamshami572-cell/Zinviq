import React from 'react';
import { Quote, ShieldX } from 'lucide-react';

export function AlternativeSection() {
  return (
    <section className="section bg-bg">
      <div className="container-page">
        <div className="overflow-hidden rounded-panel border border-line bg-bg-soft">
          <div className="grid lg:grid-cols-[0.85fr_1.15fr]">
            <div className="relative flex flex-col justify-between gap-8 bg-ink-900 p-8 md:p-10">
              <div>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-control border border-white/15 text-brand-300">
                  <ShieldX className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="mt-6 max-w-[12ch] text-[clamp(1.9rem,3vw,2.7rem)] leading-[1.06] text-on-dark-heading">
                  No invented praise.
                </h2>
              </div>
              <p className="text-sm text-on-dark-body">
                We have not published testimonials because we have not collected signed
                permission for the ones we could use yet.
              </p>
            </div>

            <div className="p-8 md:p-10">
              <p className="eyebrow">What we do instead</p>
              <div className="mt-5 flex items-start gap-4">
                <Quote className="mt-1 h-7 w-7 shrink-0 text-brand-600" aria-hidden="true" />
                <div>
                  <p className="font-heading text-xl font-semibold leading-snug text-ink-900 md:text-2xl">
                    We share named references during scoping, with the client’s consent,
                    and we show the work itself whenever confidentiality allows.
                  </p>
                  <p className="mt-4 text-ink-600">
                    If there is no proof for a claim, the claim does not go on this site.
                    That includes logos, awards, percentages and “trusted by” strips.
                  </p>
                </div>
              </div>

              <dl className="mt-8 grid gap-4 border-t border-line pt-6 sm:grid-cols-3">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-500">
                    References
                  </dt>
                  <dd className="mt-1 text-sm text-ink-700">On request, with consent</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-500">
                    Case studies
                  </dt>
                  <dd className="mt-1 text-sm text-ink-700">Labelled illustrative</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-500">
                    Metrics
                  </dt>
                  <dd className="mt-1 text-sm text-ink-700">Only when verified</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
