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

/** Default social share image (1920x1072 file in public/). */
export const shareImage = {
  url: '/himal-workshop-repair-bench.webp',
  width: 1920,
  height: 1072,
  alt: 'Himal Electronics repair workshop bench'
};

/** Open Graph tags for a page that sets its own title and description. */
export function socialMetadata(pathname: string, title: string, description: string) {
  const url = canonicalUrl(pathname);
  return {
    openGraph: { type: 'website' as const, url, title, description, images: [shareImage] },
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
