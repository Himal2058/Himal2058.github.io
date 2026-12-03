module.exports = {
  siteUrl: 'https://himalelectronics.vercel.app',
  generateRobotsTxt: true,
  generateIndexSitemap: false,
  sitemapSize: 5000,
  changefreq: 'weekly',
  priority: 0.7,
  exclude: [
    '/api/*',
    '/_next/*',
    '/admin/*',
    '/blog/[slug]',
    '/products/[brand-model]',
    '/service-areas/[slug]',
    '/checkout/*',
  ],
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/wa.me/', '/maps/', '/google.com/', '/api/', '/_next/', '/admin/', '/checkout/'],
      },
    ],
    additionalSitemaps: [
      'https://himalelectronics.vercel.app/sitemap-images.xml',
    ],
  },
  transform: (config, url) => {
    if (!url || !url.pathname) {
      return url;
    }
    if (url.pathname === '/') {
      return {
        ...url,
        changefreq: 'daily',
        priority: 1.0,
        lastmod: new Date().toISOString(),
      };
    }
    if (url.pathname.startsWith('/blog/')) {
      return {
        ...url,
        changefreq: 'weekly',
        priority: 0.8,
        lastmod: new Date().toISOString(),
      };
    }
    if (url.pathname.startsWith('/products/')) {
      return {
        ...url,
        changefreq: 'weekly',
        priority: 0.8,
        lastmod: new Date().toISOString(),
      };
    }
    if (url.pathname.startsWith('/service-areas/')) {
      return {
        ...url,
        changefreq: 'monthly',
        priority: 0.6,
        lastmod: new Date().toISOString(),
      };
    }
    if (url.pathname.startsWith('/mobile-repair/') || url.pathname.startsWith('/mobile-phones/')) {
      return {
        ...url,
        changefreq: 'weekly',
        priority: 0.8,
        lastmod: new Date().toISOString(),
      };
    }
    if (url.pathname.match(/^(|\/about-us|\/contact|\/warranty|\/repair-policy|\/delivery-pickup|\/terms-and-conditions|\/privacy-policy|\/offers|\/store-location|\/customer-service|\/mobile-repair|\/mobile-phones|\/gadgets-accessories|\/smart-home|\/power-banks|\/products|\/service-areas|\/blog)$/)) {
      return {
        ...url,
        changefreq: 'weekly',
        priority: 0.7,
        lastmod: new Date().toISOString(),
      };
    }
    return {
      ...url,
      changefreq: 'monthly',
      priority: 0.5,
      lastmod: new Date().toISOString(),
    };
  },
};
