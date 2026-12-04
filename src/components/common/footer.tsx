import React from 'react';
import Link from 'next/link';
import { Linkedin, Facebook } from 'lucide-react';
import { BrandLogo } from './brand-logo';
import { CONTACT_EMAIL } from '@/lib/contact-config';
import { FACEBOOK_URL, LINKEDIN_URL } from '@/lib/site-config';
import { CookieSettingsButton } from '@/components/analytics/cookie-settings-button';

const SERVICE_LINKS = [
  { label: 'Shopify Development', href: '/services/shopify-development' },
  { label: 'WordPress & WooCommerce', href: '/services/wordpress-development' },
  { label: 'Technical SEO', href: '/services/seo' },
  { label: 'Paid Ads & Email', href: '/services/digital-marketing' },
];

const COMPANY_LINKS = [
  { label: 'About', href: '/about' },
  { label: 'Work', href: '/case-studies' },
  { label: 'Contact', href: '/contact' },
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms', href: '/terms' },
];

export function Footer() {
  return (
    <footer className="bg-ink-950 pb-32 pt-16 text-on-dark-body md:pb-16">
      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <Link href="/" aria-label="Zinviq home" className="inline-flex rounded-control">
              <BrandLogo variant="dark" />
            </Link>
            <p className="mt-4 max-w-[36ch] text-base leading-relaxed text-on-dark-body">
              Zinviq builds fast Shopify and WordPress sites, fixes technical SEO, and runs paid ads
              with clear reporting.
            </p>
            <p className="mt-4">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-medium text-on-dark-heading underline-offset-4 hover:underline"
              >
                {CONTACT_EMAIL}
              </a>
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Zinviq on LinkedIn"
                className="inline-flex h-12 w-12 items-center justify-center rounded-control border border-white/20 text-on-dark-body transition-colors hover:border-on-dark-heading hover:text-on-dark-heading"
              >
                <Linkedin className="h-5 w-5" aria-hidden="true" />
              </a>
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Zinviq on Facebook"
                className="inline-flex h-12 w-12 items-center justify-center rounded-control border border-white/20 text-on-dark-body transition-colors hover:border-on-dark-heading hover:text-on-dark-heading"
              >
                <Facebook className="h-5 w-5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <nav aria-labelledby="footer-services-heading">
            <h2
              id="footer-services-heading"
              className="mb-4 font-heading text-base font-semibold text-on-dark-heading"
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

          <nav aria-labelledby="footer-company-heading">
            <h2
              id="footer-company-heading"
              className="mb-4 font-heading text-base font-semibold text-on-dark-heading"
            >
              Company
            </h2>
            <ul className="space-y-3">
              {COMPANY_LINKS.map((item) => (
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

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-6 text-sm text-on-dark-body sm:flex-row sm:items-center">
          <p>&copy; 2026 Zinviq Digital Technologies.</p>
          <CookieSettingsButton />
        </div>
      </div>
    </footer>
  );
}
