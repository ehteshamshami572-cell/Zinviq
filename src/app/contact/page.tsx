import React from 'react';
import type { Metadata } from 'next';
import { OG_IMAGE, SITE_URL } from '@/lib/site-config';
import { ContactSection } from '@/components/sections/contact-section';

export const metadata: Metadata = {
  title: 'Get a Free Store Audit',
  description:
    'Tell us about your store. We send back a prioritised list of speed, checkout and SEO fixes within 24 hours.',
  alternates: {
    canonical: `${SITE_URL}/contact`,
  },
  openGraph: {
    title: 'Get a Free Store Audit | Zinviq',
    description:
      'Request a free Shopify, WordPress, or technical SEO audit with a 24-hour reply.',
    url: `${SITE_URL}/contact`,
    images: [OG_IMAGE],
  },
};

export default function ContactPage() {
  return <ContactSection />;
}
