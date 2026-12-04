'use client';

import React, { useCallback, useId, useRef } from 'react';
import { Check } from 'lucide-react';
import { useContactForm } from '@/hooks/use-contact-form';
import { Turnstile } from '@/components/ui/turnstile';
import { BOOKING_URL, isWhatsappEnabled, whatsappUrl } from '@/lib/contact-config';
import { EVENTS, pushEvent } from '@/lib/analytics';

const AUDIT_BENEFITS = [
  'Free, no obligation',
  'Your data stays confidential',
  'Reply within 24 hours',
];

export function ContactSection() {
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

  return (
    <section
      id="contact"
      className="bg-bg-soft py-section-sm md:py-section-md lg:py-section-lg"
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-start gap-12 px-6 md:px-8 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <div>
          <h2 className="font-heading text-ink-900">Get a free store audit</h2>
          <p className="mt-4 max-w-[640px] text-[clamp(1.125rem,1.5vw,1.25rem)] leading-[1.6] text-ink-600">
            Tell us about your store. We&apos;ll send back a prioritised list of speed, checkout
            and SEO fixes within 24 hours.
          </p>

          <ul className="mt-8 space-y-3">
            {AUDIT_BENEFITS.map((benefit) => (
              <li key={benefit} className="flex items-start gap-3 text-ink-700">
                <Check
                  className="mt-1 h-5 w-5 shrink-0 text-brand-600"
                  aria-hidden="true"
                />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>

          <a
            href={callHref}
            target={callHref.startsWith('http') ? '_blank' : undefined}
            rel={callHref.startsWith('http') ? 'noopener noreferrer' : undefined}
            className="mt-8 inline-flex items-center gap-2 font-semibold text-brand-600 underline-offset-4 transition-colors hover:text-brand-700 hover:underline"
          >
            Prefer to talk? Book a 20-minute call <span aria-hidden="true">&rarr;</span>
          </a>
        </div>

        <div className="rounded-card border border-line bg-bg p-8 shadow-card lg:p-12">
          {isSuccess ? (
            <div role="status" aria-live="polite" className="space-y-4">
              <div className="rounded-control border border-success bg-bg p-4 text-sm font-medium text-ink-900">
                Thanks, we received your audit request. Expect a reply within 24 hours.
              </div>
              <button
                type="button"
                onClick={resetSubmission}
                className="inline-flex h-12 w-full items-center justify-center rounded-control bg-brand-600 px-6 text-base font-semibold text-white transition-colors hover:bg-brand-700"
              >
                Send another request
              </button>
            </div>
          ) : (
            <form
              onSubmit={onSubmit}
              onFocusCapture={handleFormFocus}
              noValidate
              className="space-y-6"
            >
              {/* Honeypot, form-open timestamp, and Turnstile token */}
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

              <div className="flex flex-col gap-2">
                <label
                  htmlFor={`${fieldId}-name`}
                  className="text-sm font-semibold text-ink-900"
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
                  className="h-12 w-full rounded-control border border-line bg-bg px-4 text-base text-ink-900 transition-colors focus:border-brand-600 aria-[invalid=true]:border-error"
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
                  className="text-sm font-semibold text-ink-900"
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
                  className="h-12 w-full rounded-control border border-line bg-bg px-4 text-base text-ink-900 transition-colors focus:border-brand-600 aria-[invalid=true]:border-error"
                />
                {errors.email && (
                  <p id={`${fieldId}-email-error`} className="text-sm text-error">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor={`${fieldId}-website`}
                  className="text-sm font-semibold text-ink-900"
                >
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
                  className="h-12 w-full rounded-control border border-line bg-bg px-4 text-base text-ink-900 placeholder:text-ink-500 transition-colors focus:border-brand-600 aria-[invalid=true]:border-error"
                />
                {errors.websiteUrl && (
                  <p id={`${fieldId}-website-error`} className="text-sm text-error">
                    {errors.websiteUrl.message}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor={`${fieldId}-service`}
                  className="text-sm font-semibold text-ink-900"
                >
                  I need help with
                </label>
                <select
                  {...register('serviceRequired')}
                  id={`${fieldId}-service`}
                  aria-invalid={Boolean(errors.serviceRequired)}
                  className="h-12 w-full rounded-control border border-line bg-bg px-4 text-base text-ink-900 transition-colors focus:border-brand-600 aria-[invalid=true]:border-error"
                >
                  <option value="shopify-development">Shopify development</option>
                  <option value="wordpress-development">WordPress</option>
                  <option value="seo-ranking">Technical SEO</option>
                  <option value="digital-marketing">Paid ads</option>
                  <option value="not-sure">Not sure</option>
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor={`${fieldId}-message`}
                  className="text-sm font-semibold text-ink-900"
                >
                  Message (optional)
                </label>
                <textarea
                  {...register('message')}
                  id={`${fieldId}-message`}
                  rows={4}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? `${fieldId}-message-error` : undefined
                  }
                  className="min-h-32 w-full resize-y rounded-control border border-line bg-bg px-4 py-3 text-base text-ink-900 transition-colors focus:border-brand-600 aria-[invalid=true]:border-error"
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
                  className="inline-flex h-12 w-full items-center justify-center rounded-control bg-brand-600 px-6 text-base font-semibold text-white transition-colors hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isLoading ? 'Sending...' : 'Get my free audit'}
                </button>
                <p className="text-center text-sm text-ink-500">
                  We reply within 24 hours. No spam.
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
    </section>
  );
}
