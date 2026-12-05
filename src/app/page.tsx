import React from 'react';
import type { Metadata } from 'next';
import { OG_IMAGE, SITE_URL } from '@/lib/site-config';
import { serializeJsonLd } from '@/lib/json-ld';
import { HeroSection } from '@/components/sections/hero-section';
import { SocialProof } from '@/components/sections/social-proof';
import { ServicesGrid } from '@/components/sections/services-grid';
import { ProjectShowcase } from '@/components/sections/project-showcase';
import { WhySection } from '@/components/sections/why-section';
import { ProcessSection } from '@/components/sections/process-section';
import { AboutSection } from '@/components/sections/about-section';
import { AlternativeSection } from '@/components/sections/alternative-section';
import { FaqSection } from '@/components/sections/faq-section';
import { ContactSection } from '@/components/sections/contact-section';
import { FAQS } from '@/constants/faqs-data';

const pageDescription =
  'Zinviq builds custom Shopify and WordPress storefronts, fixes technical SEO and runs paid acquisition with a written scope and measured launch.';

export const metadata: Metadata = {
  title: {
    absolute: 'Zinviq | Shopify & WordPress Development Studio',
  },
  description: pageDescription,
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: 'Zinviq | Shopify & WordPress Development Studio',
    description: pageDescription,
    url: SITE_URL,
    images: [OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Zinviq | Shopify & WordPress Development Studio',
    description: pageDescription,
    images: ['/brand/og-image.png'],
  },
};

export default function HomePage() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqJsonLd) }}
      />
      <HeroSection />
      <SocialProof />
      <ServicesGrid />
      <ProjectShowcase />
      <WhySection />
      <ProcessSection />
      <AboutSection />
      <AlternativeSection />
      <FaqSection />
      <ContactSection />
    </>
  );
}
