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

export function canonicalMetadata(pathname: string, customUrl?: string) {
  return {
    alternates: {
      canonical: canonicalUrl(pathname, customUrl)
    }
  };
}
