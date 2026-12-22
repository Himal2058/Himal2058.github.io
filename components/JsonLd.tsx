import React from 'react';
import { siteConfig } from '@/data/siteConfig';
import { absoluteAsset } from '@/lib/seo';

/** JSON-serializable schema.org data (objects, arrays, and primitives). */
export type JsonLdValue =
  | string
  | number
  | boolean
  | null
  | undefined // dropped by JSON.stringify, e.g. optional "category"
  | JsonLdValue[]
  | { [key: string]: JsonLdValue };

interface JsonLdProps {
  data: JsonLdValue;
}

export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "ElectronicsStore"],
    "@id": `${siteConfig.siteUrl}/#organization`,
    "name": siteConfig.name,
    "legalName": siteConfig.name,
    "alternateName": siteConfig.shortName,
    "description": siteConfig.tagline,
    "url": siteConfig.siteUrl,
    "logo": {
      "@type": "ImageObject",
      "@id": `${siteConfig.siteUrl}/#logo`,
      "url": `${siteConfig.siteUrl}/logo.jpg`,
      "contentUrl": `${siteConfig.siteUrl}/logo.jpg`,
      "caption": siteConfig.name
    },
    "image": `${siteConfig.siteUrl}/himal-workshop-repair-bench.webp`,
    "telephone": siteConfig.phone,
    "email": siteConfig.email,
    "priceRange": "रू 300 - रू 24000",
    "areaServed": [
      { "@type": "Country", "name": "Nepal" },
      { "@type": "City", "name": "Itahari" },
      { "@type": "City", "name": "Sundarharaincha" },
      { "@type": "City", "name": "Sundar Dulari" },
      { "@type": "City", "name": "Biratchowk" },
      { "@type": "City", "name": "Dharan" },
      { "@type": "City", "name": "Biratnagar" },
      { "@type": "AdministrativeArea", "name": "Morang" },
      { "@type": "AdministrativeArea", "name": "Sunsari" }
    ],
    "knowsAbout": [
      "electronics repair",
      "phone repair",
      "screen replacement",
      "battery replacement",
      "charging port repair",
      "water damage repair",
      "Xbox repair",
      "PlayStation repair",
      "speaker repair",
      "power bank repair",
      "kids toy repair",
      "smart home devices"
    ],
    "contactPoint": [{
      "@type": "ContactPoint",
      "telephone": siteConfig.phone,
      "contactType": "customer service",
      "url": `https://wa.me/${siteConfig.whatsappRaw}`,
      "availableLanguage": ["en", "ne"],
      "areaServed": [
        { "@type": "Country", "name": "Nepal" },
        { "@type": "City", "name": "Itahari" },
        { "@type": "City", "name": "Dharan" },
        { "@type": "City", "name": "Biratnagar" }
      ]
    }],
    "foundingDate": "2022-05-27",
    "paymentAccepted": "Cash, Credit card, Cheque, NFC mobile payment",
    "amenityFeature": [
      { "@type": "LocationFeatureSpecification", "name": "Free Wi-Fi", "value": true },
      { "@type": "LocationFeatureSpecification", "name": "On-site free parking", "value": true },
      { "@type": "LocationFeatureSpecification", "name": "Appointment not required", "value": true }
    ],
    "address": {
      "@type": "PostalAddress",
      "streetAddress": siteConfig.address.street,
      "addressLocality": siteConfig.address.city,
      "addressRegion": siteConfig.address.province,
      "postalCode": siteConfig.address.postalCode,
      "addressCountry": "NP"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": siteConfig.geo.latitude,
      "longitude": siteConfig.geo.longitude
    },
    "hasMap": siteConfig.googleMapsUrl,
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        "opens": "08:00",
        "closes": "19:00"
      }
    ],
    "sameAs": [
      siteConfig.social.facebook,
      siteConfig.social.hamrobazaar,
      siteConfig.social.youtube,
      siteConfig.social.reddit,
      siteConfig.social.instagram,
      siteConfig.social.googleBusinessProfile
    ],
    "currenciesAccepted": "NPR"
  };
}

/** Points at the site-wide business entity emitted by the root layout. */
export function getBusinessReference() {
  return {
    "@type": "ElectronicsStore",
    "@id": `${siteConfig.siteUrl}/#organization`,
    "name": siteConfig.name,
    "telephone": siteConfig.phone,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": siteConfig.address.street,
      "addressLocality": siteConfig.address.city,
      "addressRegion": siteConfig.address.province,
      "postalCode": siteConfig.address.postalCode,
      "addressCountry": "NP"
    }
  };
}

export function getBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": `${siteConfig.siteUrl}${item.url}`
    }))
  };
}

export function getFAQSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };
}

export function getServiceSchema(service: {
  title: string;
  description: string;
  url: string;
  providerName?: string;
  priceRange?: string;
}) {
  // Only publish an offer when the page shows a real rupee range.
  const amounts = service.priceRange?.includes('रू')
    ? (service.priceRange.match(/\d[\d,]*/g) ?? []).map(n => Number(n.replace(/,/g, '')))
    : [];

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": service.title,
    "description": service.description,
    "url": `${siteConfig.siteUrl}${service.url}`,
    "provider": getBusinessReference(),
    "areaServed": [
      { "@type": "Country", "name": "Nepal" },
      { "@type": "City", "name": "Itahari" },
      { "@type": "City", "name": "Sundarharaincha" },
      { "@type": "City", "name": "Dharan" },
      { "@type": "City", "name": "Biratnagar" },
      { "@type": "AdministrativeArea", "name": "Morang" },
      { "@type": "AdministrativeArea", "name": "Sunsari" }
    ],
    "offers": amounts.length >= 2
      ? {
          "@type": "Offer",
          "priceSpecification": {
            "@type": "PriceSpecification",
            "priceCurrency": "NPR",
            "minPrice": Math.min(...amounts),
            "maxPrice": Math.max(...amounts)
          }
        }
      : undefined
  };
}

export function getArticleSchema(article: {
  title: string;
  description: string;
  slug: string;
  publishedDate: string;
  updatedDate?: string;
  image: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": article.title,
    "description": article.description,
    "image": absoluteAsset(article.image),
    "datePublished": article.publishedDate,
    "dateModified": article.updatedDate ?? article.publishedDate,
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `${siteConfig.siteUrl}/blog/${article.slug}`
    },
    "author": {
      "@type": "Organization",
      "name": siteConfig.name,
      "url": siteConfig.siteUrl
    },
    "publisher": {
      "@type": "Organization",
      "name": siteConfig.name,
      "logo": {
        "@type": "ImageObject",
        "url": `${siteConfig.siteUrl}/logo.jpg`
      }
    }
  };
}

/** ItemList for category and listing pages. `url` values are site paths. */
export function getItemListSchema(name: string, items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": name,
    "numberOfItems": items.length,
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "url": `${siteConfig.siteUrl}${item.url}`
    }))
  };
}

export function getProductSchema(product: {
  name: string;
  description: string;
  image: string;
  slug: string;
  price: number;
  brand: string;
  inStock: boolean;
  warranty: string;
  category?: string;
  sku?: string;
}) {
  const url = `${siteConfig.siteUrl}/products/${product.slug}`;

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": product.name,
    "image": absoluteAsset(product.image),
    "description": product.description,
    "url": url,
    "sku": product.sku || product.slug,
    "category": product.category,
    "brand": {
      "@type": "Brand",
      "name": product.brand
    },
    "offers": {
      "@type": "Offer",
      "url": url,
      "priceCurrency": "NPR",
      "price": product.price,
      "availability": product.inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      "itemCondition": "https://schema.org/NewCondition",
      "priceValidUntil": "2027-12-31",
      "seller": {
        "@type": "Organization",
        "name": siteConfig.name
      }
    }
  };
}
