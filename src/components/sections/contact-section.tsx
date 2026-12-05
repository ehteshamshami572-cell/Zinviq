'use client';

import React, { useCallback, useId, useRef } from 'react';
import { ArrowUpRight, Check, Mail, MessageCircle } from 'lucide-react';
import { useContactForm } from '@/hooks/use-contact-form';
import { Turnstile } from '@/components/ui/turnstile';
import {
  BOOKING_URL,
  CONTACT_EMAIL,
  isWhatsappEnabled,
  whatsappUrl,
} from '@/lib/contact-config';
import { EVENTS, pushEvent } from '@/lib/analytics';

const AUDIT_BENEFITS = [
  'A prioritised list of issues, not a sales deck',
  'No obligation to continue after the review',
  'Your details stay with the studio',
];

const fieldClass =
  'h-12 w-full rounded-control border border-line bg-bg px-4 text-base text-ink-900 transition-colors placeholder:text-ink-400 hover:border-ink-400 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-100 aria-[invalid=true]:border-error';

export function ContactSection({
  headingAs = 'h2',
}: {
  headingAs?: 'h1' | 'h2';
}) {
  const Heading = headingAs;
  const { form, onSubmit, isLoading, isSuccess, isError, error, resetSubmission } =
    useContactForm();
  const {
    register,
    setValue,
    formState: { errors },
  } = form;
  const fieldId = useId();
  const formStarted = useRef(false);

  const handleCaptchaVerify = useCallback(
    (token: string) => setValue('captchaToken', token, { shouldValidate: false }),
    [setValue]
  );
  const handleCaptchaExpire = useCallback(
    () => setValue('captchaToken', '', { shouldValidate: false }),
    [setValue]
  );

  const handleFormFocus = () => {
    if (formStarted.current) return;
    formStarted.current = true;
    pushEvent(EVENTS.formStart, { form_location: 'contact_section' });
  };

  const callHref = BOOKING_URL || (isWhatsappEnabled ? whatsappUrl() : '#contact');
  const callLabel = BOOKING_URL ? 'Book a 20-minute call' : 'Message us on WhatsApp';
  const isExternal = callHref.startsWith('http');

  return (
    <section id="contact" className="section bg-bg">
      <div className="container-page">
        <div className="overflow-hidden rounded-panel border border-line bg-bg-soft shadow-panel">
          <div className="grid lg:grid-cols-[0.92fr_1.08fr]">
            <div className="section-dark relative overflow-hidden p-8 md:p-12">
              <div
                aria-hidden="true"
                className="dot-grid pointer-events-none absolute inset-0 opacity-30"
              />
              <div
                aria-hidden="true"
                className="teal-glow pointer-events-none absolute -bottom-40 -left-24 h-[420px] w-[420px]"
              />
              <div className="relative">
                <p className="eyebrow">Start a project</p>
                <Heading
                  className={`mt-5 max-w-[16ch] text-on-dark-heading ${
                    headingAs === 'h1' ? 'text-[clamp(1.9rem,3.6vw,2.85rem)]' : ''
                  }`}
                >
                  Tell us what you are trying to fix.
                </Heading>
                <p className="mt-5 max-w-[44ch] text-on-dark-body">
                  Send the site and a short note about the problem. We will reply with
                  the questions that matter, or a clear audit scope if we are a fit.
                </p>

                <ul className="mt-8 space-y-3">
                  {AUDIT_BENEFITS.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-3 text-on-dark-body">
                      <Check
                        className="mt-1 h-4 w-4 shrink-0 text-brand-300"
                        aria-hidden="true"
                      />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-10 space-y-3 border-t border-white/10 pt-6">
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="flex items-center gap-3 text-sm font-medium text-on-dark-heading transition-colors hover:text-brand-300"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    {CONTACT_EMAIL}
                  </a>
                  {isWhatsappEnabled && (
                    <a
                      href={whatsappUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cta="whatsapp"
                      data-cta-location="contact_panel"
                      onClick={() =>
                        pushEvent(EVENTS.whatsappClick, { cta_location: 'contact_panel' })
                      }
                      className="flex items-center gap-3 text-sm font-medium text-on-dark-heading transition-colors hover:text-brand-300"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      WhatsApp
                    </a>
                  )}
                </div>

                <a
                  href={callHref}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-300 underline-offset-4 hover:underline"
                >
                  Prefer to talk? {callLabel}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="p-8 md:p-12">
              {isSuccess ? (
                <div role="status" aria-live="polite" className="space-y-5">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-brand-200 bg-brand-50 text-brand-700">
                    <Check className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-2xl">Request received.</h3>
                    <p className="mt-3 text-ink-600">
                      We have your details. A real reply usually follows within one
                      business day — not an automated sequence.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={resetSubmission}
                    className="inline-flex h-12 w-full items-center justify-center rounded-control border border-line bg-bg px-6 text-base font-semibold text-ink-900 transition-colors hover:border-ink-900"
                  >
                    Send another request
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={onSubmit}
                  onFocusCapture={handleFormFocus}
                  noValidate
                  className="space-y-5"
                >
                  <div
                    className="pointer-events-none absolute -left-[9999px] h-px w-px overflow-hidden"
                    aria-hidden="true"
                  >
                    <label htmlFor={`${fieldId}-company`}>Leave this field empty</label>
                    <input
                      {...register('company')}
                      id={`${fieldId}-company`}
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                    />
                    <input
                      {...register('formLoadedAt', { valueAsNumber: true })}
                      type="hidden"
                    />
                    <input {...register('captchaToken')} type="hidden" />
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="flex flex-col gap-2">
                      <label
                        htmlFor={`${fieldId}-name`}
                        className="field-label"
                      >
                        Full name <span className="text-error" aria-hidden="true">*</span>
                      </label>
                      <input
                        {...register('name')}
                        id={`${fieldId}-name`}
                        type="text"
                        required
                        autoComplete="name"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? `${fieldId}-name-error` : undefined}
                        className={fieldClass}
                      />
                      {errors.name && (
                        <p id={`${fieldId}-name-error`} className="text-sm text-error">
                          {errors.name.message}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col gap-2">
                      <label
                        htmlFor={`${fieldId}-email`}
                        className="field-label"
                      >
                        Email <span className="text-error" aria-hidden="true">*</span>
                      </label>
                      <input
                        {...register('email')}
                        id={`${fieldId}-email`}
                        type="email"
                        required
                        autoComplete="email"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? `${fieldId}-email-error` : undefined}
                        className={fieldClass}
                      />
                      {errors.email && (
                        <p id={`${fieldId}-email-error`} className="text-sm text-error">
                          {errors.email.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor={`${fieldId}-website`} className="field-label">
                      Website URL
                    </label>
                    <input
                      {...register('websiteUrl')}
                      id={`${fieldId}-website`}
                      type="url"
                      placeholder="https://yourstore.com"
                      autoComplete="url"
                      aria-invalid={Boolean(errors.websiteUrl)}
                      aria-describedby={
                        errors.websiteUrl ? `${fieldId}-website-error` : undefined
                      }
                      className={fieldClass}
                    />
                    {errors.websiteUrl && (
                      <p id={`${fieldId}-website-error`} className="text-sm text-error">
                        {errors.websiteUrl.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor={`${fieldId}-service`} className="field-label">
                      I need help with
                    </label>
                    <select
                      {...register('serviceRequired')}
                      id={`${fieldId}-service`}
                      aria-invalid={Boolean(errors.serviceRequired)}
                      className={fieldClass}
                    >
                      <option value="shopify-development">Shopify development</option>
                      <option value="wordpress-development">WordPress / WooCommerce</option>
                      <option value="seo-ranking">Technical SEO</option>
                      <option value="digital-marketing">Paid ads / email</option>
                      <option value="not-sure">Not sure yet</option>
                      <option value="full-growth-stack">Full build and growth</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor={`${fieldId}-message`} className="field-label">
                      What is the main problem?
                    </label>
                    <textarea
                      {...register('message')}
                      id={`${fieldId}-message`}
                      rows={4}
                      placeholder="Current platform, what is not working, and any deadline you have."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? `${fieldId}-message-error` : undefined
                      }
                      className="min-h-32 w-full resize-y rounded-control border border-line bg-bg px-4 py-3 text-base text-ink-900 transition-colors placeholder:text-ink-400 hover:border-ink-400 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-100 aria-[invalid=true]:border-error"
                    />
                    {errors.message && (
                      <p id={`${fieldId}-message-error`} className="text-sm text-error">
                        {errors.message.message}
                      </p>
                    )}
                  </div>

                  <Turnstile onVerify={handleCaptchaVerify} onExpire={handleCaptchaExpire} />

                  <div className="space-y-3">
                    <button
                      type="submit"
                      disabled={isLoading}
                      data-cta="get_my_free_audit"
                      data-cta-location="contact_form"
                      className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-control bg-brand-500 px-6 text-base font-semibold text-ink-900 transition-colors hover:bg-brand-400 disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      {isLoading ? 'Sending…' : 'Request my free audit'}
                      {!isLoading && <ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
                    </button>
                    <p className="text-center text-sm text-ink-500">
                      We usually reply within one business day. No spam, no list.
                    </p>
                  </div>

                  {isError && error && (
                    <div
                      role="status"
                      aria-live="polite"
                      className="rounded-control border border-error bg-bg p-4 text-sm font-medium text-error"
                    >
                      {error}
                    </div>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
