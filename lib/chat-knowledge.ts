import { repairServices } from '@/data/repairs';
import { gadgetRepairServices } from '@/data/gadgetRepairs';
import { winterRepairServices } from '@/data/winterRepairs';
import { projectServices } from '@/data/projectServices';
import { serviceLocations } from '@/data/locations';
import { products } from '@/data/products';
import { blogTopics } from '@/data/blogs';

/**
 * Everything the assistant may say about what the shop does, built from the same
 * data files the website pages use. Product PRICES and STOCK are never included.
 * Each page gets a path the assistant may point customers to; any other path in a
 * reply is removed on the server (see sanitizeReplyLinks).
 */
const clip = (text: string, max: number) => (text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text);

type Page = { path: string; about: string };

function pages(): Page[] {
  const list: Page[] = [
    { path: '/repair-price', about: 'repair price ranges and what changes the price' },
    { path: '/mobile-repair', about: 'all phone repairs' },
    { path: '/electronics-repair', about: 'repair of other electronics near Itahari' },
    { path: '/gadget-repair', about: 'consoles, speakers, power banks, toys and other gadget repair' },
    { path: '/winter-heating-repair', about: 'geyser, room heater and heating appliance repair' },
    { path: '/computer-robotics-services', about: 'laptop and computer repair, coding and robotics projects (confirm on WhatsApp first)' },
    { path: '/laptop-computer-accessories', about: 'laptop and computer accessories' },
    { path: '/robotics-parts', about: 'Arduino, sensors, motors and other robotics parts' },
    { path: '/robotics-projects', about: 'Arduino, ESP32, CNC, 3D printing and robotics project help' },
    { path: '/mobile-phones', about: 'smartphones' },
    { path: '/power-banks', about: 'power banks' },
    { path: '/gadgets-accessories', about: 'chargers, cables, earbuds, speakers, smartwatches' },
    { path: '/smart-home', about: 'smart bulbs, plugs, switches and cameras' },
    { path: '/warranty', about: 'product warranty and how to claim' },
    { path: '/repair-policy', about: 'free check, data and repair warranty' },
    { path: '/delivery-pickup', about: 'delivery, courier and pickup' },
    { path: '/store-location', about: 'map, directions and parking' },
    { path: '/service-areas', about: 'towns the shop serves' },
    { path: '/contact', about: 'phone, WhatsApp and directions' },
    { path: '/faq', about: 'repair price, warranty and time questions' },
    { path: '/customer-service', about: 'help centre' },
    { path: '/offers', about: 'current offers' },
    { path: '/blog', about: 'repair guides and buying guides' },
  ];
  for (const r of repairServices) list.push({ path: `/mobile-repair/${r.slug}`, about: r.title });
  for (const r of gadgetRepairServices) list.push({ path: `/gadget-repair/${r.slug}`, about: r.title });
  for (const r of winterRepairServices) list.push({ path: `/winter-heating-repair/${r.slug}`, about: r.title });
  for (const r of projectServices) list.push({ path: `/robotics-projects/${r.slug}`, about: r.title });
  for (const l of serviceLocations) list.push({ path: `/service-areas/${l.slug}`, about: `service area ${l.name}` });
  for (const b of blogTopics) list.push({ path: `/blog/${b.slug}`, about: b.title });
  return list;
}

const allPages = pages();
const allowedPaths = new Set(allPages.map((p) => p.path));

/** Removes any path-looking text in a reply that is not a real page of this site. */
export function sanitizeReplyLinks(text: string): string {
  return text.replace(/(^|[\s(])(\/[a-z0-9][a-z0-9\-/]*)/gi, (match, lead: string, path: string) => {
    const clean = path.replace(/\/+$/, '');
    return allowedPaths.has(clean) ? `${lead}${clean}` : lead;
  });
}

function repairLines(): string {
  const mobile = repairServices.map((r) => {
    const faqs = r.faqs.slice(0, 2).map((f) => `Q: ${f.question} A: ${clip(f.answer, 220)}`).join(' | ');
    return `- ${r.title} (/mobile-repair/${r.slug}): about ${r.estimatedPriceRange}; usually ${r.turnaroundTime}; warranty: ${clip(r.warrantyDetails, 160)}; brands: ${r.supportedBrands.slice(0, 8).join(', ')}; faults: ${r.commonSymptoms.slice(0, 4).join('; ')}. ${faqs}`;
  });
  const gadget = gadgetRepairServices.map(
    (r) => `- ${r.title} (/gadget-repair/${r.slug}): ${clip(r.shortDescription, 200)} Price: ${r.estimatedPriceRange}. Time: ${r.turnaroundTime}. Warranty: ${clip(r.warrantyDetails, 140)}.`,
  );
  const winter = winterRepairServices.map(
    (r) => `- ${r.title} (/winter-heating-repair/${r.slug}): ${clip(r.shortDescription, 200)} Price: ${r.estimatedPriceRange}. Time: ${r.turnaroundTime}.`,
  );
  return [
    'PHONE REPAIRS',
    ...mobile,
    '',
    'OTHER DEVICE REPAIRS (the shop assesses first and says honestly whether it can be repaired)',
    ...gadget,
    '',
    'HEATING AND POWER (seasonal)',
    ...winter,
    '- Inverter and UPS: the site lists only battery CHECKS. Do not promise inverter or UPS repair; say the shop must confirm by phone or WhatsApp before the customer brings it.',
    '- Laptops and computers: the site lists laptop and computer repair (/computer-robotics-services) with availability confirmed on WhatsApp first. Do not promise a specific laptop fault can be fixed.',
  ].join('\n');
}

function productLines(): string {
  const groups: Record<string, string[]> = {};
  for (const p of products) (groups[p.category] ||= []).push(p.name);
  const label: Record<string, string> = {
    'mobile-phones': 'Smartphones (/mobile-phones)',
    'power-banks': 'Power banks (/power-banks)',
    'gadgets-accessories': 'Chargers, cables, earbuds, speakers, smartwatches (/gadgets-accessories)',
    'smart-home': 'Smart home (/smart-home)',
  };
  const lines = Object.entries(groups).map(([cat, names]) => `- ${label[cat] ?? cat}: examples listed on the site: ${names.slice(0, 12).join('; ')}`);
  return [
    'PRODUCTS (names only. Never give a price or say a product is in stock: the shop confirms price and stock by phone or WhatsApp.)',
    ...lines,
    '- Robotics parts (/robotics-parts): Arduino boards, sensors, relays, servos and similar parts are sold; prices and stock by phone or WhatsApp.',
  ].join('\n');
}

function areaLines(): string {
  const lines = serviceLocations.map((l) => `- ${l.name} (/service-areas/${l.slug}): ${l.travelTime} from the workshop. ${clip(l.deliveryCoverage, 160)}`);
  return ['SERVICE AREAS (delivery and courier are always confirmed by the shop first)', ...lines].join('\n');
}

function projectLines(): string {
  return ['PROJECT HELP', ...projectServices.map((p) => `- ${p.title} (/robotics-projects/${p.slug}): ${clip(p.summary, 180)}`)].join('\n');
}

function guideLines(): string {
  const guides = [...blogTopics].sort((a, b) => Number(b.isPillar) - Number(a.isPillar));
  return ['GUIDES ON THE SITE (point to one when it fits the question)', ...guides.map((g) => `- /blog/${g.slug}: ${clip(g.title, 90)}`)].join('\n');
}

export function buildKnowledge(): string {
  const staticPages = allPages
    .filter((p) => p.path.split('/').length === 2)
    .map((p) => `- ${p.path}: ${p.about}`)
    .join('\n');
  return [repairLines(), productLines(), areaLines(), projectLines(), 'MAIN PAGES\n' + staticPages, guideLines()].join('\n\n');
}
