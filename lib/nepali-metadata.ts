import type { Metadata } from 'next';
import { canonicalUrl, shareImage } from '@/lib/seo';

/**
 * Metadata for a Nepali page that has an English twin. The same pair of
 * hreflang links must also be set on the English page so the two point at
 * each other.
 */
export function nepaliMetadata(nePath: string, enPath: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl(nePath),
      languages: { 'ne-NP': canonicalUrl(nePath), 'en-NP': canonicalUrl(enPath), 'x-default': canonicalUrl(enPath) }
    },
    openGraph: { images: [shareImage], url: canonicalUrl(nePath), title, description, locale: 'ne_NP', type: 'website', siteName: 'Himal Electronics' }
  };
}

/** hreflang block for the English twin of a Nepali page. */
export function englishAlternates(enPath: string, nePath: string) {
  return {
    canonical: canonicalUrl(enPath),
    languages: { 'en-NP': canonicalUrl(enPath), 'ne-NP': canonicalUrl(nePath), 'x-default': canonicalUrl(enPath) }
  };
}
