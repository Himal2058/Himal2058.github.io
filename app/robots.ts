import { MetadataRoute } from 'next';
import { siteConfig } from '@/data/siteConfig';

export const dynamic = 'force-static';

/**
 * Crawl policy: let every search engine and AI/LLM crawler read the public
 * site, keep private app routes out, and advertise both sitemaps.
 *
 * `/_next/` is deliberately NOT blocked. Googlebot needs the CSS and JS from
 * that path to render pages correctly; blocking it can hurt indexing.
 */
const crawlers = [
  '*',
  // Search engines
  'Googlebot',
  'Googlebot-Image',
  'Bingbot',
  'DuckDuckBot',
  'Applebot',
  'YandexBot',
  'Baiduspider',
  'SeznamBot',
  'NaverBot',
  'Yeti',
  'PetalBot',
  'Sogou web spider',
  'Qwantify',
  // AI assistants and LLM crawlers
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot-Extended',
  'CCBot',
  'meta-externalagent',
  'Amazonbot',
  'cohere-ai',
  'YouBot',
  'DuckAssistBot',
  'MistralAI-User',
  'Bytespider'
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: crawlers,
      allow: '/',
      disallow: ['/api/', '/admin/']
    },
    sitemap: [
      `${siteConfig.siteUrl}/sitemap.xml`,
      `${siteConfig.siteUrl}/sitemap-images.xml`,
      `${siteConfig.siteUrl}/sitemap-videos.xml`
    ]
  };
}
