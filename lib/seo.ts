import { siteConfig } from '@/data/siteConfig';

/**
 * Returns one normalized, HTTPS canonical URL for a page on this website.
 *
 * Use `canonicalMetadata('/page-path')` for a self-referencing canonical.
 * If a page must intentionally use a different canonical, pass its site URL
 * as the second argument. Query strings and fragments are removed in either case.
 */
export function canonicalUrl(pathname: string, customUrl?: string): string {
  const siteOrigin = new URL(siteConfig.siteUrl);
  const target = new URL(customUrl ?? pathname, siteOrigin);

  if (target.hostname.toLowerCase() !== siteOrigin.hostname.toLowerCase()) {
    throw new Error('Canonical URLs must remain on the configured site domain.');
  }

  target.protocol = 'https:';
  target.hostname = target.hostname.toLowerCase();
  target.pathname = target.pathname.toLowerCase();
  target.search = '';
  target.hash = '';

  return target.toString();
}

/** Absolute, URL-safe address for a file in public/ (encodes spaces etc.). */
export function absoluteAsset(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  return new URL(encodeURI(path.startsWith('/') ? path : `/${path}`), siteConfig.siteUrl).toString();
}

/**
 * Keeps a meta description inside the 150-160 character range search tools
 * expect: long text is cut at a sentence or word boundary, short text gets a
 * short factual line added. Only facts true for every page are used (business
 * name and location), and the shortest line that reaches the minimum length
 * is chosen so text is never padded more than needed.
 */
const descriptionExtras = [
  ' By Himal.',
  ' Himal, Morang.',
  ' Ask Himal on WhatsApp.',
  ' Himal, Morang near Itahari.',
  ' Visit Himal near Itahari, Morang.',
  ' Himal Product and Services, Morang.',
  ' Ask Himal, Sundarharaincha-4 near Itahari.',
  ' Himal Product and Services, Sundarharaincha near Itahari.'
];

export function fitDescription(text: string, min = 150, max = 160): string {
  let out = text.replace(/\s+/g, ' ').trim();
  if (out.length > max) {
    const slice = out.slice(0, max);
    const sentence = Math.max(slice.lastIndexOf('. '), slice.lastIndexOf('? '), slice.lastIndexOf('! '));
    if (sentence >= min - 1) {
      out = slice.slice(0, sentence + 1);
    } else {
      const space = slice.lastIndexOf(' ');
      out = slice.slice(0, space > min ? space : max).replace(/[\s,;:–-]+$/, '');
      if (!/[.!?]$/.test(out)) out += '.';
    }
    return out;
  }
  if (out.length >= min) return out;
  const fits = (extra: string) => out.length + extra.length >= min && out.length + extra.length <= max;
  const single = descriptionExtras.find(fits);
  if (single) return out + single;
  // Two short lines together, for text that needs 60+ more characters.
  for (const first of descriptionExtras) {
    for (const second of descriptionExtras) {
      if (first !== second && fits(first + second)) return out + first + second;
    }
  }
  return out;
}

/** Default social share image (1200x630 file in public/). */
export const shareImage = {
  url: '/himal-share-image.jpg',
  width: 1200,
  height: 630,
  alt: 'Himal Product and Services shop with a technician repairing a phone and four service cards'
};

/**
 * Self-referencing canonical plus complete Open Graph and Twitter tags that
 * use the page's own title and description. og:url always equals the canonical.
 */
export function pageMetadata(pathname: string, title: string, description: string) {
  return {
    alternates: { canonical: canonicalUrl(pathname) },
    ...socialMetadata(pathname, title, description)
  };
}

/** Open Graph tags for a page that sets its own title and description. */
export function socialMetadata(pathname: string, title: string, description: string) {
  const url = canonicalUrl(pathname);
  return {
    openGraph: { type: 'website' as const, locale: 'en_NP', url, siteName: siteConfig.name, title, description, images: [shareImage] },
    twitter: { card: 'summary_large_image' as const, title, description, images: [shareImage.url] }
  };
}

/**
 * Self-referencing canonical plus complete, page-specific social tags. Without
 * this, pages that only set a canonical inherit one shared Open Graph/Twitter
 * title and description from the root layout, which social crawlers flag as
 * duplicates and gives every page the homepage og:url.
 */
export function canonicalMetadata(pathname: string, customUrl?: string) {
  const canonical = canonicalUrl(pathname, customUrl);
  const slug = pathname === '/' ? '' : pathname.split('/').filter(Boolean).pop() ?? '';
  const label = slug
    ? slug.replace(/-/g, ' ').replace(/\b\w/g, char => char.toUpperCase())
    : siteConfig.name;
  const socialTitle = `${label} | Himal`;
  const socialDescription = `${label} at Himal Product and Services, Sundarharaincha-4, Morang near Itahari, Nepal. Ask about availability, price and repair options.`;

  return {
    alternates: {
      canonical
    },
    openGraph: {
      locale: 'en_NP',
      url: canonical,
      title: socialTitle,
      description: socialDescription,
      images: [shareImage]
    },
    twitter: {
      card: 'summary_large_image' as const,
      title: socialTitle,
      description: socialDescription,
      images: [shareImage.url]
    }
  };
}
