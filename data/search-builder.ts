import { products } from '@/data/products';
import { repairServices } from '@/data/repairs';
import { gadgetRepairServices } from '@/data/gadgetRepairs';
import { winterRepairServices } from '@/data/winterRepairs';
import { blogTopics } from '@/data/blogs';
import type { SearchItem } from '@/data/search-index';

const sitePages: SearchItem[] = [
  { title: 'Electronics repair near Itahari', href: '/electronics-repair', meta: 'Repair enquiries', keywords: 'electronics repair shop near me Itahari Morang Sunsari Dharan Biratnagar phone speaker TV toy laptop online estimate' },
  { title: 'Mobile phone repair', href: '/mobile-repair', meta: 'Phone repair', keywords: 'mobile phone repair screen battery charging port water damage software Itahari Morang' },
  { title: 'Gadget and console repair', href: '/gadget-repair', meta: 'Consoles and gadgets', keywords: 'Xbox PlayStation PS4 PS5 speaker power bank kids toy repair gaming console Itahari Morang Sunsari' },
  { title: 'Winter heating repair', href: '/winter-heating-repair', meta: 'Geyser and heater repair', keywords: 'geyser repair water heater room heater heating appliance winter Nepal Itahari Morang Sunsari Dharan Biratnagar not heating leak thermostat element' },
  { title: 'All products', href: '/products', meta: 'Shop', keywords: 'products phones accessories power banks smart home earbuds chargers cables smartwatch shop Itahari' },
  { title: 'Smartphones', href: '/mobile-phones', meta: 'Phones', keywords: 'smartphone Samsung Redmi Apple iPhone Vivo Realme MDMS VAT bill' },
  { title: 'Chargers and cables', href: '/gadgets-accessories/chargers-cables', meta: 'Accessories', keywords: 'charger GaN 65W USB C cable fast charging braided' },
  { title: 'Earbuds and headphones', href: '/gadgets-accessories/earbuds-headphones', meta: 'Audio', keywords: 'earbuds TWS ANC headphones neckband call clarity sound' },
  { title: 'Smartwatches', href: '/gadgets-accessories/smartwatches', meta: 'Watches', keywords: 'smartwatch AMOLED calling watch fitness health' },
  { title: 'Bluetooth speakers', href: '/gadgets-accessories/bluetooth-speakers', meta: 'Speakers', keywords: 'JBL Marshall Bluetooth speaker waterproof bass portable audio' },
  { title: 'Smart home devices', href: '/smart-home', meta: 'Smart home', keywords: 'smart home Wi-Fi bulb plug switch camera automation' },
  { title: 'Power banks', href: '/power-banks', meta: 'Power', keywords: 'power bank 10000mAh 20000mAh 65W laptop fast charging' },
  { title: 'Repair prices', href: '/repair-price', meta: 'Estimates', keywords: 'repair price cost estimate screen battery charging port water damage' },
  { title: 'Store location', href: '/store-location', meta: 'Visit us', keywords: 'store location address directions map Sundarharaincha Itahari highway parking' },
  { title: 'Service areas', href: '/service-areas', meta: 'Coverage', keywords: 'service areas Itahari Sundarharaincha Dharan Biratnagar Morang Sunsari courier delivery' },
  { title: 'Computer and robotics services', href: '/computer-robotics-services', meta: 'PC support', keywords: 'laptop computer repair coding robotics project setup' },
  { title: 'Laptop and computer accessories', href: '/laptop-computer-accessories', meta: 'Accessories', keywords: 'laptop charger battery ssd ram keyboard mouse cable usb hub webcam headset bag cooling pad printer ink router lan' },
  { title: 'About us', href: '/about-us', meta: 'Our shop', keywords: 'about us shop workshop since 2022 MDMS VAT bill warranty trust' },
  { title: 'Contact', href: '/contact', meta: 'Get in touch', keywords: 'contact call WhatsApp email address message online estimate' },
  { title: 'Customer service', href: '/customer-service', meta: 'Help centre', keywords: 'customer service help support orders delivery payment handover counter video warranty returns' },
  { title: 'Warranty and returns', href: '/warranty', meta: 'Warranty', keywords: 'warranty returns MDMS VAT bill written slip replacement' },
  { title: 'Delivery and pickup', href: '/delivery-pickup', meta: 'Delivery', keywords: 'delivery pickup courier same day cash on delivery Itahari Dharan Biratnagar' },
  { title: 'Feedback', href: '/feedback', meta: 'Reviews', keywords: 'feedback review customer service rating comment Google reviews' },
  { title: 'All guides', href: '/blog', meta: 'Guides', keywords: 'blog guides articles repair buying tips battery screen charging smart home power bank' },
  { title: 'Site index', href: '/sitemap', meta: 'All pages', keywords: 'sitemap site index all pages products guides services' }
].map(item => ({ type: 'page' as const, ...item }));

/**
 * Server-built, tiny search index shared by the header search and the
 * on-page search. Only short strings are sent to the browser.
 */
export function buildSearchIndex(): SearchItem[] {
  return [
    ...sitePages,
    ...repairServices.map(service => ({
      type: 'repair' as const,
      title: service.title,
      href: `/mobile-repair/${service.slug}`,
      meta: service.turnaroundTime,
      keywords: [
        service.title,
        service.slug,
        service.shortDescription,
        service.fullDescription.slice(0, 220),
        service.commonSymptoms.join(' '),
        service.diagnosticProcess.join(' '),
        service.supportedBrands.join(' ')
      ].join(' ').toLowerCase()
    })),
    ...gadgetRepairServices.map(service => ({
      type: 'repair' as const,
      title: service.title,
      href: `/gadget-repair/${service.slug}`,
      meta: service.turnaroundTime,
      keywords: [
        service.title,
        service.slug,
        service.shortDescription,
        service.fullDescription.slice(0, 220),
        service.commonSymptoms.join(' '),
        service.supportedModels.join(' ')
      ].join(' ').toLowerCase()
    })),
    ...winterRepairServices.map(service => ({
      type: 'repair' as const,
      title: service.title,
      href: `/winter-heating-repair/${service.slug}`,
      meta: service.turnaroundTime,
      keywords: [
        service.title,
        service.slug,
        service.shortDescription,
        service.fullDescription.slice(0, 220),
        service.commonSymptoms.join(' '),
        service.supportedModels.join(' ')
      ].join(' ').toLowerCase()
    })),
    ...products.map(product => ({
      type: 'product' as const,
      title: product.name,
      href: `/products/${product.slug}`,
      meta: `रू ${product.price.toLocaleString('en-IN')}`,
      keywords: [
        product.name,
        product.brand,
        product.slug,
        product.subcategory,
        product.description,
        product.highlights.join(' '),
        Object.entries(product.specs).map(([key, value]) => `${key} ${value}`).join(' ')
      ].join(' ').toLowerCase()
    })),
    ...blogTopics.map(blog => ({
      type: 'blog' as const,
      title: blog.title,
      href: `/blog/${blog.slug}`,
      meta: blog.readTime,
      keywords: [
        blog.title,
        blog.slug,
        blog.primaryQuery,
        blog.secondaryQueries.join(' '),
        blog.excerpt,
        blog.problemSolved,
        blog.outline.slice(0, 5).join(' '),
        (blog.content || '').slice(0, 250)
      ].join(' ').toLowerCase()
    }))
  ];
}
