import { MetadataRoute } from 'next';
import { siteConfig } from '@/data/siteConfig';
import { products } from '@/data/products';
import { getProductContent } from '@/data/productContent';
import { repairServices } from '@/data/repairs';
import { gadgetRepairServices } from '@/data/gadgetRepairs';
import { winterRepairServices } from '@/data/winterRepairs';
import { blogTopics } from '@/data/blogs';
import { serviceLocations } from '@/data/locations';
import { projectServices } from '@/data/projectServices';

export const dynamic = 'force-static';

// Real content revision date used for pages that are updated as a group. It is
// intentionally fixed rather than `new Date()` so the sitemap does not claim
// every URL changed on every deploy.
const CONTENT_UPDATED = new Date('2026-12-11');

// Service-area pages were revised (titles, FAQs, links) on this date. Bump a
// group's date only when its content really changes.
const LOCATIONS_UPDATED = new Date('2026-12-12');

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.siteUrl;

  // 1. Static Core Pages
  const staticRoutes = [
    '',
    '/mobile-repair',
    '/electronics-repair',
    '/faq',
    '/robotics-projects',
    '/robotics-parts',
    '/ne',
    '/ne/mobile-repair',
    '/ne/electronics-repair',
    '/gadget-repair',
    '/winter-heating-repair',
    '/computer-robotics-services',
    '/mobile-phone-comparison-nepal',
    '/mobile-phones',
    '/products',
    '/gadgets-accessories',
    '/smart-home',
    '/power-banks',
    '/repair-price',
    '/blog',
    '/offers',
    '/service-areas',
    '/about-us',
    '/contact',
    '/customer-service',
    '/feedback',
    '/store-location',
    '/warranty',
    '/repair-policy',
    '/delivery-pickup',
    '/privacy-policy',
    '/terms-and-conditions',
    '/sitemap'
  ].map(route => ({
    url: `${baseUrl}${route}`,
    lastModified: CONTENT_UPDATED,
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1.0 : route === '/electronics-repair' || route.startsWith('/mobile-') || route.startsWith('/gadgets') || route.startsWith('/smart-home') || route.startsWith('/power-banks') ? 0.9 : 0.7
  }));

  // 2. Repair Service Sub-Pages
  const repairRoutes = repairServices.map(service => ({
    url: `${baseUrl}/mobile-repair/${service.slug}`,
    lastModified: service.slug === 'screen-replacement' ? new Date('2026-12-12') : CONTENT_UPDATED,
    changeFrequency: 'weekly' as const,
    priority: 0.8
  }));

  // 2b. Gadget and console repair services
  const gadgetRoutes = gadgetRepairServices.map(service => ({
    url: `${baseUrl}/gadget-repair/${service.slug}`,
    lastModified: CONTENT_UPDATED,
    changeFrequency: 'weekly' as const,
    priority: 0.85
  }));

  // 2c. Winter heating repair services
  const winterRoutes = winterRepairServices.map(service => ({
    url: `${baseUrl}/winter-heating-repair/${service.slug}`,
    lastModified: CONTENT_UPDATED,
    changeFrequency: 'weekly' as const,
    priority: 0.85
  }));

  // 3. Subcategory Pages
  const subcategoryRoutes = [
    '/mobile-phones/android',
    '/mobile-phones/iphone',
    '/gadgets-accessories/chargers-cables',
    '/gadgets-accessories/earbuds-headphones',
    '/gadgets-accessories/smartwatches',
    '/gadgets-accessories/bluetooth-speakers',
    '/smart-home/smart-bulbs',
    '/smart-home/smart-plugs-switches',
    '/smart-home/smart-security'
  ].map(route => ({
    url: `${baseUrl}${route}`,
    lastModified: CONTENT_UPDATED,
    changeFrequency: 'weekly' as const,
    priority: 0.8
  }));

  // 4. Dynamic Products
  const productRoutes = products.map(product => ({
    url: `${baseUrl}/products/${product.slug}`,
    lastModified: new Date(getProductContent(product.slug)?.updatedDate ?? CONTENT_UPDATED),
    changeFrequency: 'weekly' as const,
    priority: 0.85
  }));

  // 5. Published blog articles
  // Keep in step with offTopicGuides in app/blog/[slug]/page.tsx: noindexed
  // pages should not be advertised in the sitemap.
  const noindexedSlugs = new Set([
    'led-vs-oled-vs-qled-tv-buying-guide-nepal',
    'laptop-buying-guide-ram-ssd-processor-nepal',
    'wifi-router-buying-guide-home-nepal'
  ]);
  const blogRoutes = blogTopics.filter(blog => !noindexedSlugs.has(blog.slug)).map(blog => ({
    url: `${baseUrl}/blog/${blog.slug}`,
    lastModified: new Date(blog.updatedDate ?? blog.publishedDate),
    changeFrequency: 'monthly' as const,
    priority: blog.isPillar ? 0.8 : 0.6
  }));

  // Project service pages
  const projectRoutes = projectServices.map(service => ({
    url: `${baseUrl}/robotics-projects/${service.slug}`,
    lastModified: CONTENT_UPDATED,
    changeFrequency: 'monthly' as const,
    priority: 0.75
  }));

  // 6. Local Service Areas
  const locationRoutes = serviceLocations.map(loc => ({
    url: `${baseUrl}/service-areas/${loc.slug}`,
    lastModified: LOCATIONS_UPDATED,
    changeFrequency: 'monthly' as const,
    priority: 0.75
  }));

  return [
    ...staticRoutes,
    ...repairRoutes,
    ...gadgetRoutes,
    ...winterRoutes,
    ...subcategoryRoutes,
    ...productRoutes,
    ...blogRoutes,
    ...locationRoutes,
    ...projectRoutes
  ];
}
