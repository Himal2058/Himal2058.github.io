import type { Metadata } from 'next';
import Script from 'next/script';
import localFont from 'next/font/local';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import '@/app/(site)/globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { FloatingWhatsApp } from '@/components/FloatingWhatsApp';
import { AnalyticsLoader } from '@/components/AnalyticsLoader';
import { JsonLd, getOrganizationSchema } from '@/components/JsonLd';
import { siteConfig, siteAsset } from '@/data/siteConfig';
import { buildSearchIndex } from '@/data/search-builder';
import { canonicalUrl, shareImage } from '@/lib/seo';

// Fonts are bundled with the site so a build never depends on Google Fonts.
const jakarta = localFont({ src: '../app/(site)/fonts/plus-jakarta-sans-latin.woff2', weight: '200 800', variable: '--font-jakarta', display: 'swap' });
const inter = localFont({ src: '../app/(site)/fonts/inter-latin.woff2', weight: '100 900', variable: '--font-inter', display: 'swap' });

// Shared tiny index so header search and on-page search stay in sync.
const searchIndex = buildSearchIndex();

export const siteMetadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.name} | Mobile Repair & Electronics Store Itahari`,
    template: `%s | Himal`
  },
  description: 'Electronics shop and mobile repair workshop in Sundarharaincha, Morang near Itahari. Screen and battery repairs, phones, accessories and smart home devices.',
  alternates: { canonical: canonicalUrl('/') },
  icons: { icon: [{ url: '/favicon.ico' }, { url: siteAsset('/logo.jpg'), type: 'image/jpeg' }] },
  keywords: [
    'mobile repair Itahari',
    'electronics shop Itahari',
    'phone screen replacement Sunsari',
    'mobile battery repair Nepal',
    'buy smartphone Itahari',
    'smart home devices Nepal',
    'power bank price Nepal',
    'Himal Product and Services'
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.siteUrl }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  formatDetection: {
    telephone: true,
    address: true,
    email: true
  },
  openGraph: {
    type: 'website',
    locale: 'en_NP',
    url: canonicalUrl('/'),
    siteName: siteConfig.name,
    title: `${siteConfig.name} | Trusted Mobile Repair in Itahari`,
    description: 'Trusted phone repair, screen replacement and electronics products in Sundarharaincha, Morang near Itahari. Get a quick quote on WhatsApp or visit our workshop.',
    images: [shareImage]
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.name} | Trusted Mobile Repair in Itahari`,
    description: 'Screen, battery and charging repairs plus genuine electronics products for Itahari, Morang, Sunsari and eastern Nepal.',
    images: [shareImage.url]
  },
  other: {
    'geo.region': 'NP-P1',
    'geo.placename': 'Sundarharaincha, Itahari, Morang, Nepal',
    'geo.position': `${siteConfig.geo.latitude};${siteConfig.geo.longitude}`,
    ICBM: `${siteConfig.geo.latitude}, ${siteConfig.geo.longitude}`
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1
    }
  }
};

/** The <html> document shared by the English and Nepali root layouts. */
export function RootDocument({
  lang,
  children,
}: {
  lang: 'en' | 'ne';
  children: React.ReactNode;
}) {
  return (
    <html lang={lang} className={`scroll-smooth ${jakarta.variable} ${inter.variable}`}>
      <head>
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="preconnect" href="https://www.clarity.ms" />
        <Script id="ga4-direct-events" strategy="beforeInteractive">{`
          window.dataLayer = window.dataLayer || [];
          window.gtag = function(){ window.dataLayer.push(arguments); };
          window.gtag('js', new Date());
          window.gtag('config', 'G-GS3WL9VVFJ', { send_page_view: false });
          var s = document.createElement('script');
          s.async = true;
          s.src = 'https://www.googletagmanager.com/gtag/js?id=G-GS3WL9VVFJ';
          document.head.appendChild(s);
        `}</Script>
      </head>
      <body className="flex min-h-screen flex-col bg-canvas text-ink antialiased pb-24 sm:pb-0">
        <Analytics />
        <SpeedInsights />
        <Script id="microsoft-clarity" strategy="afterInteractive">{`
          (function(c,l,a,r,i,t,y){
            c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
            t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window, document, "clarity", "script", "zp8nas2o8c");
        `}</Script>
        <AnalyticsLoader />
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <JsonLd data={getOrganizationSchema()} />
        <Header searchIndex={searchIndex} />
        <main id="main-content" className="flex-grow">
          {children}
        </main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
