import { products } from '@/data/products';
import { repairServices } from '@/data/repairs';
import { gadgetRepairServices } from '@/data/gadgetRepairs';
import { blogTopics } from '@/data/blogs';
import type { SearchItem } from '@/data/search-index';

/**
 * Server-built, tiny search index shared by the header search and the
 * on-page search. Only short strings are sent to the browser.
 */
export function buildSearchIndex(): SearchItem[] {
  return [
    ...repairServices.map(service => ({
      type: 'repair' as const,
      title: service.title,
      href: `/mobile-repair/${service.slug}`,
      meta: service.turnaroundTime,
      keywords: `${service.title} ${service.slug} ${service.commonSymptoms.join(' ')}`.toLowerCase()
    })),
    ...gadgetRepairServices.map(service => ({
      type: 'repair' as const,
      title: service.title,
      href: `/gadget-repair/${service.slug}`,
      meta: service.turnaroundTime,
      keywords: `${service.title} ${service.slug} ${service.shortDescription} ${service.commonSymptoms.join(' ')}`.toLowerCase()
    })),
    ...products.map(product => ({
      type: 'product' as const,
      title: product.name,
      href: `/products/${product.slug}`,
      meta: `रू ${product.price.toLocaleString('en-IN')}`,
      keywords: `${product.name} ${product.brand} ${product.slug}`.toLowerCase()
    })),
    ...blogTopics.map(blog => ({
      type: 'blog' as const,
      title: blog.title,
      href: `/blog/${blog.slug}`,
      meta: blog.readTime,
      keywords: `${blog.title} ${blog.slug} ${blog.primaryQuery}`.toLowerCase()
    }))
  ];
}
