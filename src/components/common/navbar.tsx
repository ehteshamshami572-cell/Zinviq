'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Menu, MessageCircle, X } from 'lucide-react';
import { BrandLogo } from './brand-logo';
import { CONTACT_EMAIL, isWhatsappEnabled, whatsappUrl } from '@/lib/contact-config';
import { EVENTS, pushEvent } from '@/lib/analytics';

const NAV_ITEMS = [
  { label: 'Services', href: '/services', match: '/services' },
  { label: 'Work', href: '/case-studies', match: '/case-studies' },
  { label: 'About', href: '/about', match: '/about' },
  { label: 'Contact', href: '/contact', match: '/contact' },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 8);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur-md transition-colors ${
        scrolled || mobileMenuOpen
          ? 'border-line bg-bg'
          : 'border-transparent bg-bg'
      }`}
    >
      <div className="container-page flex h-20 items-center justify-between gap-6">
        <Link
          href="/"
          aria-label="Zinviq home"
          className="shrink-0 rounded-control"
          onClick={() => setMobileMenuOpen(false)}
        >
          <BrandLogo variant="light" />
        </Link>

        <nav className="hidden md:block" aria-label="Primary navigation">
          <ul className="flex items-center gap-1 lg:gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive =
                pathname === item.match || pathname.startsWith(`${item.match}/`);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative inline-flex rounded-control px-3 py-2 text-[0.95rem] font-medium transition-colors lg:px-4 ${
                      isActive
                        ? 'text-ink-900'
                        : 'text-ink-600 hover:text-ink-900'
                    }`}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-3 -bottom-1 h-px bg-brand-500 transition-opacity lg:inset-x-4 ${
                        isActive ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          {isWhatsappEnabled && (
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with Zinviq on WhatsApp"
              data-cta="whatsapp"
              data-cta-location="navbar"
              onClick={() => pushEvent(EVENTS.whatsappClick, { cta_location: 'navbar' })}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-control border border-line bg-bg-soft text-ink-700 transition-colors hover:border-ink-400 hover:text-ink-900"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
            </a>
          )}
          <Link
            href="/contact"
            data-cta="get_free_audit"
            data-cta-location="navbar"
            className="inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-control bg-brand-500 px-5 text-[0.95rem] font-semibold text-ink-900 transition-colors hover:bg-brand-400"
          >
            Start a project
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((open) => !open)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          className="inline-flex h-11 w-11 items-center justify-center rounded-control border border-line bg-bg-soft text-ink-900 md:hidden"
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-line bg-bg md:hidden"
        >
          <nav aria-label="Mobile navigation" className="container-page py-4">
            <ul className="divide-y divide-line">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  pathname === item.match || pathname.startsWith(`${item.match}/`);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`flex items-center justify-between py-4 font-heading text-xl font-semibold ${
                        isActive ? 'text-brand-700' : 'text-ink-900'
                      }`}
                    >
                      {item.label}
                      <ArrowUpRight className="h-5 w-5 text-ink-400" aria-hidden="true" />
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="mt-6 grid gap-3 pb-3">
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                data-cta="get_free_audit"
                data-cta-location="mobile_menu"
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-control bg-brand-500 px-6 text-base font-semibold text-ink-900"
              >
                Start a project
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex h-12 w-full items-center justify-center rounded-control border border-line bg-bg-soft text-base font-semibold text-ink-900"
              >
                {CONTACT_EMAIL}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
