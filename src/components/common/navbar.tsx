'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, MessageCircle, X } from 'lucide-react';
import { BrandLogo } from './brand-logo';
import { isWhatsappEnabled, whatsappUrl } from '@/lib/contact-config';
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
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header
      className={`sticky top-0 z-50 bg-bg transition-colors ${
        scrolled ? 'border-b border-line' : 'border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between gap-6 px-6 md:px-8">
        <Link href="/" aria-label="Zinviq home" className="shrink-0 rounded-control">
          <BrandLogo variant="light" />
        </Link>

        <nav className="hidden md:block" aria-label="Primary navigation">
          <ul className="flex items-center gap-6 lg:gap-8">
            {NAV_ITEMS.map((item) => {
              const isActive =
                pathname === item.match || pathname.startsWith(`${item.match}/`);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`rounded-control px-1 py-2 text-base font-medium transition-colors ${
                      isActive ? 'text-ink-900' : 'text-ink-700 hover:text-ink-900'
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {isWhatsappEnabled && (
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              data-cta="whatsapp"
              data-cta-location="navbar"
              onClick={() => pushEvent(EVENTS.whatsappClick, { cta_location: 'navbar' })}
              className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-control border border-line bg-bg text-ink-700 transition-colors hover:border-ink-500 hover:bg-bg-soft hover:text-ink-900"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
            </a>
          )}
          <Link
            href="/#contact"
            data-cta="get_free_audit"
            data-cta-location="navbar"
            className="inline-flex h-12 items-center justify-center whitespace-nowrap rounded-control bg-brand-600 px-6 text-base font-semibold text-white transition-colors hover:bg-brand-700"
          >
            Get a free audit
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((open) => !open)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          className="inline-flex h-12 w-12 items-center justify-center rounded-control border border-line bg-bg text-ink-900 md:hidden"
        >
          {mobileMenuOpen ? (
            <X className="h-6 w-6" aria-hidden="true" />
          ) : (
            <Menu className="h-6 w-6" aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-y border-line bg-bg px-6 py-4 md:hidden"
        >
          <ul className="flex flex-col divide-y divide-line">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-3 text-base font-medium text-ink-900"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
