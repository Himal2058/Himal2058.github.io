import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { FloatingWhatsApp } from '@/components/FloatingWhatsApp';
import { JsonLd, getOrganizationSchema } from '@/components/JsonLd';
import { siteConfig, siteAsset } from '@/data/siteConfig';
import { products } from '@/data/products';
import { repairServices } from '@/data/repairs';
import { blogTopics } from '@/data/blogs';
import type { SearchItem } from '@/data/search-index';
import { canonicalUrl } from '@/lib/seo';
import { SpeedInsights } from '@vercel/speed-insights/next';

/**
 * Only these short strings are sent to the client. The full product and blog
 * records stay on the server, which keeps the header bundle small on mobile.
 */
const searchIndex: SearchItem[] = [
  ...repairServices.map(service => ({
    type: 'repair' as const,
    title: service.title,
    href: `/mobile-repair/${service.slug}`,
    meta: service.turnaroundTime,
    keywords: `${service.title} ${service.slug}`.toLowerCase()
  })),
  ...products.map(product => ({
    type: 'product' as const,
    title: product.name,
    href: `/products/${product.slug}`,
    meta: `रू ${product.price.toLocaleString('en-IN')}`,
    keywords: `${product.name} ${product.brand}`.toLowerCase()
  })),
  ...blogTopics.map(blog => ({
    type: 'blog' as const,
    title: blog.title,
    href: `/blog/${blog.slug}`,
    meta: blog.readTime,
    keywords: `${blog.title} ${blog.slug}`.toLowerCase()
  }))
];

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.name} | Mobile Repair & Electronics Store Itahari`,
    template: `%s | ${siteConfig.name}`
  },
  description: 'Electronics shop and mobile repair workshop in Itahari, Sunsari. Screen and battery repairs, smartphones, accessories, smart home devices and power banks.',
  alternates: { canonical: canonicalUrl('/') },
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
    locale: 'en_US',
    url: siteConfig.siteUrl,
    siteName: siteConfig.name,
    title: `${siteConfig.name} | Trusted Mobile Repair in Itahari`,
    description: 'Trusted phone repair, screen replacement and electronics products in Itahari, Sunsari. Get a quick quote on WhatsApp or visit our workshop.',
    images: [
      {
        url: `${siteConfig.siteUrl}/logo.jpg`,
        width: 800,
        height: 800,
        alt: `${siteConfig.name} Logo`
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.name} | Trusted Mobile Repair in Itahari`,
    description: 'Screen, battery and charging repairs plus genuine electronics products for Itahari, Sunsari and eastern Nepal.',
    images: [`${siteConfig.siteUrl}/logo.jpg`]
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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href={siteAsset("/logo.jpg")} />
      </head>
      <body className="flex min-h-screen flex-col bg-canvas text-ink antialiased">
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-TZ9NVH4P');`}
        </Script>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-GS3WL9VVFJ"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-GS3WL9VVFJ');`}
        </Script>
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
        <SpeedInsights />
      </body>
    </html>
  );
}
