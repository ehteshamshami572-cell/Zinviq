import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Facebook, Linkedin, Mail } from 'lucide-react';
import { BrandLogo } from './brand-logo';
import { CONTACT_EMAIL, isWhatsappEnabled, whatsappUrl } from '@/lib/contact-config';
import { FACEBOOK_URL, LINKEDIN_URL } from '@/lib/site-config';
import { CookieSettingsButton } from '@/components/analytics/cookie-settings-button';

const SERVICE_LINKS = [
  { label: 'Shopify development', href: '/services/shopify-development' },
  { label: 'WordPress & WooCommerce', href: '/services/wordpress-development' },
  { label: 'Technical SEO', href: '/services/seo' },
  { label: 'Paid ads & email', href: '/services/digital-marketing' },
];

const STUDIO_LINKS = [
  { label: 'About', href: '/about' },
  { label: 'Example engagements', href: '/case-studies' },
  { label: 'Contact', href: '/contact' },
];

const LEGAL_LINKS = [
  { label: 'Privacy policy', href: '/privacy-policy' },
  { label: 'Terms of engagement', href: '/terms' },
];

export function Footer() {
  return (
    <footer className="section-dark relative overflow-hidden bg-ink-950 pb-28 pt-16 md:pb-16">
      <div
        aria-hidden="true"
        className="dot-grid pointer-events-none absolute inset-0 opacity-40"
      />
      <div
        aria-hidden="true"
        className="teal-glow pointer-events-none absolute -right-32 -top-40 h-[420px] w-[420px] opacity-70"
      />

      <div className="container-page relative">
        <div className="flex flex-col gap-8 border-b border-white/10 pb-12 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="eyebrow text-on-dark-body">Have a project in mind?</p>
            <h2 className="mt-4 text-[clamp(2rem,4vw,3rem)] leading-[1.05] text-on-dark-heading">
              Let&apos;s build something that holds up.
            </h2>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link
              href="/contact"
              data-cta="get_free_audit"
              data-cta-location="footer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-control bg-brand-500 px-6 text-base font-semibold text-ink-900 transition-colors hover:bg-brand-400"
            >
              Start a project
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-control border border-white/20 px-6 text-base font-semibold text-on-dark-heading transition-colors hover:border-white/50"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Email us
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-12 py-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" aria-label="Zinviq home" className="inline-flex rounded-control">
              <BrandLogo variant="dark" />
            </Link>
            <p className="mt-5 max-w-[38ch] text-base leading-relaxed text-on-dark-body">
              A digital engineering and growth studio for Shopify and WordPress brands. We build
              the storefront, fix the foundations, and help the demand follow.
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-5 inline-block font-medium text-on-dark-heading underline decoration-white/25 underline-offset-4 transition-colors hover:decoration-white"
            >
              {CONTACT_EMAIL}
            </a>

            <div className="mt-6 flex items-center gap-3">
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Zinviq on LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-control border border-white/20 text-on-dark-body transition-colors hover:border-white/50 hover:text-on-dark-heading"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Zinviq on Facebook"
                className="inline-flex h-10 w-10 items-center justify-center rounded-control border border-white/20 text-on-dark-body transition-colors hover:border-white/50 hover:text-on-dark-heading"
              >
                <Facebook className="h-4 w-4" aria-hidden="true" />
              </a>
              {isWhatsappEnabled && (
                <a
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat with Zinviq on WhatsApp"
                  className="inline-flex h-10 items-center rounded-control border border-white/20 px-3 text-xs font-semibold text-on-dark-body transition-colors hover:border-white/50 hover:text-on-dark-heading"
                >
                  WhatsApp
                </a>
              )}
            </div>
          </div>

          <nav aria-labelledby="footer-services-heading">
            <h2
              id="footer-services-heading"
              className="mb-4 font-heading text-sm font-semibold uppercase tracking-[0.14em] text-on-dark-heading"
            >
              Services
            </h2>
            <ul className="space-y-3">
              {SERVICE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-on-dark-body underline-offset-4 transition-colors hover:text-on-dark-heading hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-studio-heading">
            <h2
              id="footer-studio-heading"
              className="mb-4 font-heading text-sm font-semibold uppercase tracking-[0.14em] text-on-dark-heading"
            >
              Studio
            </h2>
            <ul className="space-y-3">
              {STUDIO_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-on-dark-body underline-offset-4 transition-colors hover:text-on-dark-heading hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-legal-heading">
            <h2
              id="footer-legal-heading"
              className="mb-4 font-heading text-sm font-semibold uppercase tracking-[0.14em] text-on-dark-heading"
            >
              Legal
            </h2>
            <ul className="space-y-3">
              {LEGAL_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-on-dark-body underline-offset-4 transition-colors hover:text-on-dark-heading hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-on-dark-body sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; 2026 Zinviq Digital Technologies. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <CookieSettingsButton />
            <Link
              href="/privacy-policy"
              className="underline-offset-4 transition-colors hover:text-on-dark-heading hover:underline"
            >
              Privacy
            </Link>
            <Link
              href="/terms"
              className="underline-offset-4 transition-colors hover:text-on-dark-heading hover:underline"
            >
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
