import React from 'react';
import type { Metadata } from 'next';
import { OG_IMAGE, SITE_URL } from '@/lib/site-config';
import { ContactSection } from '@/components/sections/contact-section';

export const metadata: Metadata = {
  title: 'Contact & Free Audit',
  description:
    'Tell us about the site. We reply with the questions that matter, or a clear audit scope, usually within one business day.',
  alternates: {
    canonical: `${SITE_URL}/contact`,
  },
  openGraph: {
    title: 'Contact & Free Audit | Zinviq',
    description:
      'Request a free Shopify, WordPress or technical SEO audit from Zinviq.',
    url: `${SITE_URL}/contact`,
    images: [OG_IMAGE],
  },
};

export default function ContactPage() {
  return <ContactSection headingAs="h1" />;
}
