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
import { sitemapVideos } from '@/data/videos';
import { absoluteAsset } from '@/lib/seo';

export const dynamic = 'force-static';

// Real content revision date used for pages that are updated as a group. It is
// intentionally fixed rather than `new Date()` so the sitemap does not claim
// every URL changed on every deploy.
const CONTENT_UPDATED = new Date('2026-12-11');

// Service-area pages were revised (titles, FAQs, links) on this date. Bump a
// group's date only when its content really changes.
const LOCATIONS_UPDATED = new Date('2026-12-12');

// Pages whose title or meta description was lengthened on this date. Listing
// them here lets IndexNow and crawlers see the change.
const META_UPDATED = new Date('2026-12-22');
const META_UPDATED_PATHS = new Set([
  '/about-us',
  '/blog',
  '/blog/3d-printing-basics-for-student-projects-nepal',
  '/blog/4g-vs-5g-phone-do-you-need-5g-nepal',
  '/blog/amoled-vs-lcd-phone-screen-explained',
  '/blog/arduino-robotics-school-project-help-nepal',
  '/blog/arduino-sda-scl-pins-uno-nano-mega-esp32',
  '/blog/bluetooth-speaker-vs-soundbar-which-to-buy-nepal',
  '/blog/check-accessory-compatibility-before-buying',
  '/blog/check-phone-warranty-mdms-authenticity-nepal',
  '/blog/choose-phone-case-that-protects-device',
  '/blog/choose-phone-repair-shop-itahari-biratnagar-dharan',
  '/blog/choose-smartphone-everyday-use-nepal',
  '/blog/cnc-making-basics-for-projects-nepal',
  '/blog/electric-water-heater-safety-nepal',
  '/blog/esp8266-vs-esp32-which-board-nepal',
  '/blog/essential-smartphone-accessories-everyday-use',
  '/blog/fast-charging-protocols-power-bank-buyers',
  '/blog/fast-charging-watts-heat-battery-health-explained',
  '/blog/geyser-not-heating-water-nepal',
  '/blog/how-long-does-phone-repair-take-nepal',
  '/blog/how-many-hours-5000-6000-6500-mah-battery-last',
  '/blog/how-smart-devices-reduce-electricity-bills-nepal',
  '/blog/how-to-check-phone-battery-health-nepal',
  '/blog/how-to-choose-bluetooth-speaker-nepal',
  '/blog/how-to-choose-earbuds-everyday-use',
  '/blog/how-to-choose-laptop-bag-cooling-pad-keyboard-mouse-nepal',
  '/blog/how-to-choose-laptop-charger-adapter-nepal',
  '/blog/how-to-choose-motor-driver-nepal',
  '/blog/how-to-choose-power-bank-nepal',
  '/blog/how-to-compare-power-bank-output-ratings',
  '/blog/how-to-maintain-store-power-bank-safely',
  '/blog/how-to-select-right-charging-adapter',
  '/blog/imei-check-nepal-verify-phone',
  '/blog/important-safety-considerations-using-power-bank',
  '/blog/important-specifications-compare-buying-phone',
  '/blog/iphone-vs-android-which-to-buy-nepal',
  '/blog/iphone-warranty-check-nepal',
  '/blog/laptop-buying-guide-ram-ssd-processor-nepal',
  '/blog/laptop-slow-or-overheating-causes-fixes-nepal',
  '/blog/led-vs-oled-vs-qled-tv-buying-guide-nepal',
  '/blog/line-following-robot-parts-and-logic-nepal',
  '/blog/mobile-repair-cost-factors-nepal',
  '/blog/monsoon-electronics-care-eastern-nepal',
  '/blog/new-vs-used-phone-buyers-checklist-nepal',
  '/blog/phone-battery-drains-quickly-causes-fixes',
  '/blog/phone-battery-replacement-cost-nepal',
  '/blog/phone-camera-blurry-black-not-opening-fix-nepal',
  '/blog/phone-overheating-causes-solutions',
  '/blog/phone-processor-chipset-explained-nepal',
  '/blog/phone-refresh-rate-60-90-120hz-explained',
  '/blog/phone-speaker-problems-causes-solutions',
  '/blog/phone-stops-charging-reasons-fixes',
  '/blog/phone-storage-full-how-to-free-up-space-nepal',
  '/blog/plan-basic-smart-home-setup-budget',
  '/blog/power-bank-capacity-mah-real-world-use',
  '/blog/power-bank-compatibility-with-different-phones',
  '/blog/power-bank-price-nepal-10000-20000-50000mah-compared',
  '/blog/power-bank-vs-wall-charger-battery-health',
  '/blog/printer-ink-and-wifi-router-buying-basics-nepal',
  '/blog/protect-data-before-phone-repair',
  '/blog/questions-to-ask-before-buying-smartphone-nepal',
  '/blog/reasons-phone-accessories-fail-prematurely',
  '/blog/relay-home-automation-safety-basics-nepal',
  '/blog/repair-or-replace-electronics-not-worth-it-nepal',
  '/blog/repair-vs-replace-smartphone-guide',
  '/blog/room-heater-not-working-nepal',
  '/blog/samsung-warranty-check-nepal',
  '/blog/smart-bulbs-vs-regular-led-bulbs',
  '/blog/smart-cameras-features-compare-before-buying',
  '/blog/smart-home-compatibility-ecosystems-nepal',
  '/blog/smart-home-connectivity-problems-troubleshooting',
  '/blog/smart-home-guide-beginners-nepal',
  '/blog/smart-switches-vs-smart-bulbs-comparison',
  '/blog/smartphone-buying-guide-students-nepal',
  '/blog/smartphone-ram-storage-guide',
  '/blog/smartwatch-buying-guide-what-to-check-nepal',
  '/blog/smartwatch-not-charging-battery-repair-nepal',
  '/blog/ssd-vs-hdd-ram-upgrade-guide-nepal',
  '/blog/stepper-motor-driver-guide-a4988-drv8825-tb6600-nepal',
  '/blog/swollen-phone-battery-warning-signs-nepal',
  '/blog/tv-no-picture-backlight-fault-nepal',
  '/blog/tws-earbuds-vs-neckband-vs-headphones-nepal',
  '/blog/usbc-cable-types-fast-charging-compatibility',
  '/blog/usbc-power-banks-what-buyers-should-check',
  '/blog/what-is-mah-phone-battery-higher-mah-better',
  '/blog/what-to-check-before-buying-smart-plug',
  '/blog/what-to-check-before-giving-phone-for-repair',
  '/blog/what-to-check-buying-high-capacity-power-bank',
  '/blog/what-to-consider-budget-smartphone-nepal',
  '/blog/what-to-consider-buying-screen-protector',
  '/blog/wifi-requirements-smart-home-devices',
  '/blog/wifi-router-buying-guide-home-nepal',
  '/blog/winter-electronics-repair-checklist-itahari',
  '/blog/wired-vs-wireless-earphones-considerations',
  '/blog/wireless-charging-explained-is-it-worth-it-nepal',
  '/blog/xbox-wont-turn-on-fix-nepal',
  '/computer-robotics-services',
  '/contact',
  '/customer-service',
  '/delivery-pickup',
  '/electronics-repair',
  '/faq',
  '/feedback',
  '/gadget-repair',
  '/gadget-repair/almost-anything-electronic-repair',
  '/gadget-repair/playstation-repair',
  '/gadget-repair/power-bank-repair',
  '/gadget-repair/speaker-repair',
  '/gadget-repair/xbox-repair',
  '/gadgets-accessories',
  '/gadgets-accessories/bluetooth-speakers',
  '/gadgets-accessories/chargers-cables',
  '/gadgets-accessories/earbuds-headphones',
  '/gadgets-accessories/smartwatches',
  '/laptop-computer-accessories',
  '/mobile-phone-comparison-nepal',
  '/mobile-phones',
  '/mobile-phones/android',
  '/mobile-phones/iphone',
  '/mobile-repair/android-repair',
  '/mobile-repair/battery-replacement',
  '/mobile-repair/charging-port-repair',
  '/mobile-repair/iphone-repair',
  '/mobile-repair/screen-replacement',
  '/mobile-repair/software-repair',
  '/mobile-repair/water-damage',
  '/ne/electronics-repair',
  '/ne/mdms-check',
  '/ne/mobile-repair',
  '/ne/playstation-xbox-repair',
  '/ne/power-banks',
  '/ne/repair-price',
  '/ne/service-areas',
  '/offers',
  '/privacy-policy',
  '/products',
  '/products/10000mah-power-bank-built-in-cables',
  '/products/10000mah-ultra-slim-20w-power-bank',
  '/products/100w-braided-usbc-cable-2m',
  '/products/16a-smart-wifi-plug-energy-monitor',
  '/products/20000mah-22-5w-fast-charging-power-bank',
  '/products/3-port-15w-power-bank',
  '/products/360-2k-smart-security-camera',
  '/products/65w-gan-fast-wall-charger',
  '/products/65w-laptop-power-bank-20000mah',
  '/products/anc-wireless-earbuds-pro',
  '/products/apple-iphone-15-128gb',
  '/products/aukey-built-in-usbc-cable-power-bank',
  '/products/goboult-compact-power-bank',
  '/products/hoco-mini-10000mah-power-bank',
  '/products/my-power-m12-10000mah-22-5w-power-bank',
  '/products/my-power-m259fc-20000mah-22-5w-power-bank',
  '/products/my-power-m512-50000mah-22-5w-power-bank',
  '/products/outdoor-16w-waterproof-bluetooth-speaker',
  '/products/redmi-note-13-8gb-256gb',
  '/products/silicon-power-qs58-20000mah-power-bank',
  '/products/ugreen-magnetic-wireless-power-bank',
  '/repair-policy',
  '/robotics-projects',
  '/robotics-projects/3d-printing',
  '/robotics-projects/cnc-making',
  '/robotics-projects/esp32-esp8266-projects',
  '/robotics-projects/robotics',
  '/robotics-projects/smart-home-projects',
  '/service-areas',
  '/service-areas/biratnagar',
  '/service-areas/damak',
  '/service-areas/itahari',
  '/service-areas/janakpur',
  '/service-areas/kathmandu',
  '/service-areas/sundarharaincha-morang',
  '/service-areas/urlabari',
  '/sitemap',
  '/smart-home',
  '/smart-home/smart-bulbs',
  '/smart-home/smart-plugs-switches',
  '/smart-home/smart-security',
  '/store-location',
  '/terms-and-conditions',
  '/warranty',
  '/winter-heating-repair/inverter-ups-battery-repair',
  '/winter-heating-repair/other-heating-appliance-repair',
  '/winter-heating-repair/room-heater-repair'
]);

/**
 * The one sitemap for the site. Images and videos are listed inside each
 * entry, so no separate image or video sitemap file is needed (and no page
 * appears in more than one sitemap).
 */
// Next.js writes sitemap values into the XML as they are, so escape text here.
function escapeXml(value: string) {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function videosFor(url: string, baseUrl: string) {
  const videos = sitemapVideos
    .filter(video => url === `${baseUrl}${video.page === '/' ? '' : video.page}`)
    .map(video => ({
      title: escapeXml(video.title),
      thumbnail_loc: absoluteAsset(video.thumb),
      description: escapeXml(video.description),
      content_loc: absoluteAsset(video.file),
      duration: video.duration,
      family_friendly: 'yes' as const
    }));
  return videos.length ? { videos } : {};
}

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
    '/laptop-computer-accessories',
    '/ne',
    '/ne/mobile-repair',
    '/ne/electronics-repair',
    '/ne/power-banks',
    '/ne/repair-price',
    '/ne/playstation-xbox-repair',
    '/ne/mdms-check',
    '/ne/service-areas',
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
    images: [absoluteAsset(service.image)],
    lastModified: service.slug === 'screen-replacement' ? new Date('2026-12-12') : CONTENT_UPDATED,
    changeFrequency: 'weekly' as const,
    priority: 0.8
  }));

  // 2b. Gadget and console repair services
  const gadgetRoutes = gadgetRepairServices.map(service => ({
    url: `${baseUrl}/gadget-repair/${service.slug}`,
    images: [absoluteAsset(service.image)],
    lastModified: CONTENT_UPDATED,
    changeFrequency: 'weekly' as const,
    priority: 0.85
  }));

  // 2c. Winter heating repair services
  const winterRoutes = winterRepairServices.map(service => ({
    url: `${baseUrl}/winter-heating-repair/${service.slug}`,
    images: [absoluteAsset(service.image)],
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
    images: [absoluteAsset(product.image)],
    lastModified: new Date(getProductContent(product.slug)?.updatedDate ?? CONTENT_UPDATED),
    changeFrequency: 'weekly' as const,
    priority: 0.85
  }));

  // 5. Published blog articles
  const blogRoutes = blogTopics.map(blog => ({
    url: `${baseUrl}/blog/${blog.slug}`,
    images: [absoluteAsset(blog.image)],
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

  const entries: MetadataRoute.Sitemap = [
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

  return entries.map(entry => ({
    ...entry,
    ...(META_UPDATED_PATHS.has(entry.url.slice(baseUrl.length)) ? { lastModified: META_UPDATED } : {}),
    ...videosFor(entry.url, baseUrl)
  }));
}
