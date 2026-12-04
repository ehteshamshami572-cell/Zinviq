import type { Metadata } from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { OG_IMAGE, SITE_URL, SOCIAL_URLS } from '@/lib/site-config';
import { CONTACT_EMAIL } from '@/lib/contact-config';
import { serializeJsonLd } from '@/lib/json-ld';
import { Navbar } from '@/components/common/navbar';
import { Footer } from '@/components/common/footer';
import { MobileStickyBar } from '@/components/common/mobile-sticky-bar';
import { ToastProvider } from '@/components/ui/toast';
import { AnalyticsProvider } from '@/components/analytics/analytics-provider';
import { CookieConsent } from '@/components/analytics/cookie-consent';
import { GTM_CONTAINER_ID } from '@/lib/analytics';

/**
 * Consent Mode v2 defaults: no Google storage until the visitor opts in.
 * Returning visitors who already accepted analytics get GTM immediately here,
 * before React hydration, so the container is never blocked by a hydration issue.
 */
const consentDefaultScript = `
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('consent', 'default', {
    ad_storage: 'denied',
    analytics_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    wait_for_update: 500
  });
  try {
    if (localStorage.getItem('zinviq-cookie-consent') === 'all') {
      gtag('consent', 'update', {
        ad_storage: 'granted',
        analytics_storage: 'granted',
        ad_user_data: 'granted',
        ad_personalization: 'granted'
      });
      if (!document.querySelector('script[data-gtm="${GTM_CONTAINER_ID}"]')) {
        var s = document.createElement('script');
        s.async = true;
        s.src = 'https://www.googletagmanager.com/gtm.js?id=${GTM_CONTAINER_ID}';
        s.setAttribute('data-gtm', '${GTM_CONTAINER_ID}');
        document.head.appendChild(s);
      }
    }
  } catch (e) {}
`;

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['600', '700'],
  display: 'swap',
  variable: '--font-jakarta',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  display: 'swap',
  variable: '--font-inter',
});

const siteUrl = SITE_URL;
const metaDescription =
  'Custom Shopify and WordPress builds, technical SEO, and paid ads with fixed-scope quotes and weekly updates. Request a free store audit.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Zinviq | Shopify & WordPress Development Agency',
    template: '%s | Zinviq',
  },
  description: metaDescription,
  keywords: [
    'Zinviq',
    'Shopify development agency',
    'WordPress development agency',
    'Technical SEO services',
    'Paid acquisition agency',
  ],
  authors: [{ name: 'Zinviq Digital Technologies' }],
  creator: 'Zinviq Digital Technologies',
  applicationName: 'Zinviq',
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    shortcut: '/icon.svg',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    title: 'Zinviq | Shopify & WordPress Development Agency',
    description: metaDescription,
    siteName: 'Zinviq',
    images: [OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Zinviq | Shopify & WordPress Development Agency',
    description: metaDescription,
    images: ['/brand/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Zinviq Digital Technologies',
    alternateName: 'Zinviq',
    url: siteUrl,
    logo: `${siteUrl}/brand/og-image.png`,
    email: CONTACT_EMAIL,
    ...(SOCIAL_URLS.length > 0 ? { sameAs: SOCIAL_URLS } : {}),
  };

  return (
    <html lang="en" className={`${plusJakartaSans.variable} ${inter.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: consentDefaultScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(organizationJsonLd) }}
        />
        <meta name="msvalidate.01" content="4D614D444DCD06CD337A566141DB6B07" />
        <meta
          name="google-site-verification"
          content="I1eYWxiXP_atAIp1Wrpg4_ultLkQpugHgUw680FCwSI"
        />
      </head>
      <body className="min-h-screen bg-bg font-sans text-ink-600 antialiased selection:bg-brand-100 selection:text-ink-900">
        <AnalyticsProvider />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-control focus:bg-brand-600 focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        <ToastProvider>
          <Navbar />
          <main id="main-content">{children}</main>
          <Footer />
          <MobileStickyBar />
        </ToastProvider>
        <CookieConsent />
      </body>
    </html>
  );
}
