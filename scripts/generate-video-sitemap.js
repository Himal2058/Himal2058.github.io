const fs = require('fs');
const path = require('path');

const siteUrl = 'https://himalelectronics.vercel.app';
const root = path.resolve(__dirname, '..');

// One entry per page/video pair. Google accepts the same video on several
// pages; each URL tells it where the video can be watched.
const videos = [
  {
    page: '/',
    file: 'himal-welcome-video.mp4',
    title: 'Welcome to Himal Electronics, Itahari',
    description: 'A short welcome from the Himal Electronics shop in Sundarharaincha, Morang, near Itahari. Phones, accessories and everyday electronics under one roof.',
    thumb: '/himal-electronics-store.webp',
    duration: 8
  },
  {
    page: '/mobile-repair',
    file: 'himal-technician-repairing-smartphone.mp4',
    title: 'Smartphone repair at the Himal Electronics bench',
    description: 'A technician inspects and repairs a smartphone with a microscope, multimeter and hand tools at our Sundarharaincha workshop.',
    thumb: '/himal-workshop-repair-bench.webp',
    duration: 8
  },
  {
    page: '/mobile-repair',
    file: 'himal-electronics-store-tour.mp4',
    title: 'Inside Himal Electronics, Sundarharaincha',
    description: 'Real footage of the Himal Electronics storefront, technicians at the repair bench and the phone and accessory display in Sundarharaincha, Morang.',
    thumb: '/images/himal-electronics-store-tour-poster.webp',
    duration: 5
  },
  {
    page: '/mobile-repair/screen-replacement',
    file: 'himal-technician-repairing-smartphone.mp4',
    title: 'Phone screen and board repair in Itahari',
    description: 'Bench work on a phone display and internal board at Himal Electronics, near Itahari in Morang, Nepal.',
    thumb: '/images/screen-replacement.jpg',
    duration: 8
  },
  {
    page: '/electronic-device-repair-itahari',
    file: 'himal-itahari-phone-repair-demo.mp4',
    title: 'Itahari phone repair demonstration',
    description: 'A short demonstration of phone diagnostics and repair from the Himal Electronics workshop serving Itahari, Morang and Sunsari.',
    thumb: '/himal-workshop-repair-bench.webp',
    duration: 8
  },
  {
    page: '/about-us',
    file: 'himal-itahari-workshop-tour.mp4',
    title: 'Inside the Himal Electronics workshop',
    description: 'A look at the repair bench, tools and workspace at our Sundarharaincha-4 shop on the Itahari highway.',
    thumb: '/himal-workshop-repair-bench.webp',
    duration: 8
  },
  {
    page: '/about-us',
    file: 'himal-shop-workbench.mp4',
    title: 'Technician at the Himal Electronics workbench',
    description: 'A technician uses a microscope, multimeter and precision tools on the repair bench at our Morang workshop.',
    thumb: '/himal-workshop-repair-bench.webp',
    duration: 10
  },
  {
    page: '/electronics-repair',
    file: 'himal-shop-workbench.mp4',
    title: 'Electronics diagnostics bench in Morang',
    description: 'Microscope, multimeter and tools on the bench where phones, speakers, gadgets and other electronics are assessed before a repair quote.',
    thumb: '/himal-workshop-repair-bench.webp',
    duration: 10
  },
  {
    page: '/products',
    file: 'himal-shop-display.mp4',
    title: 'Product display counter at Himal Electronics',
    description: 'Phones, a Bluetooth speaker and smartwatches on the display counter at our electronics shop near Itahari.',
    thumb: '/himal-electronics-store.webp',
    duration: 10
  },
  {
    page: '/store-location',
    file: 'himal-shop-display.mp4',
    title: 'Inside the Himal Electronics shop',
    description: 'The product display counter at Himal Electronics, Sundarharaincha-4, Morang, on the highway near Itahari.',
    thumb: '/himal-electronics-store.webp',
    duration: 10
  },
  {
    page: '/customer-service',
    file: 'himal-device-handover-counter.mp4',
    title: 'Device handover at the service counter',
    description: 'Illustrative video of a customer receiving a boxed device at a shop counter. Not footage filmed inside the Himal Electronics shop.',
    thumb: '/images/himal-device-handover-counter-poster.webp',
    duration: 10
  },
  {
    page: '/customer-service',
    file: 'himal-service-counter-handover.mp4',
    title: 'Product handover at the service counter',
    description: 'Illustrative video of a shop assistant explaining a product box to a customer at the counter. Not footage filmed inside our shop.',
    thumb: '/images/himal-service-counter-handover-poster.webp',
    duration: 8
  },
  {
    page: '/electronics-repair',
    file: 'himal-repair-bench-tools.mp4',
    title: 'Phone and tools on a repair bench',
    description: 'Illustrative video of a phone opened on a repair bench with hand tools. Not footage filmed at the Himal Electronics workshop.',
    thumb: '/images/himal-repair-bench-tools-poster.webp',
    duration: 8
  },
  {
    page: '/mobile-repair/screen-replacement',
    file: 'himal-cracked-screen-repair.mp4',
    title: 'Cracked phone screen being lifted for replacement',
    description: 'Illustrative video of a cracked display being lifted from a phone during screen repair. Not footage filmed at our workshop.',
    thumb: '/images/himal-cracked-screen-repair-poster.webp',
    duration: 8
  },
  {
    page: '/gadget-repair/xbox-repair',
    file: 'videos/console-board-repair-demo.mp4',
    title: 'Console motherboard repair demonstration',
    description: 'Illustrative clip of game console board work, the kind of HDMI, power and controller repair Himal Electronics does near Itahari.',
    thumb: '/images/posters/console-board-repair-demo.webp',
    duration: 8
  },
  {
    page: '/gadget-repair/playstation-repair',
    file: 'videos/console-board-repair-demo.mp4',
    title: 'PlayStation board repair demonstration',
    description: 'Illustrative clip of console motherboard work for PlayStation no-display, HDMI and power faults, repaired near Itahari.',
    thumb: '/images/posters/console-board-repair-demo.webp',
    duration: 8
  },
  {
    page: '/gadget-repair/power-bank-repair',
    file: 'videos/power-bank-charging-phone.mp4',
    title: 'Power bank charging a smartphone',
    description: 'Illustrative clip of a power bank charging a phone. Himal Electronics repairs power banks that stop charging or drain fast.',
    thumb: '/images/posters/power-bank-charging-phone.webp',
    duration: 10
  },
  {
    page: '/mobile-repair/water-damage',
    file: 'videos/phone-water-damage-repair.mp4',
    title: 'Avoiding phone water damage',
    description: 'Illustrative clip: a spill next to a phone is a common cause of water damage. Switch it off and bring it to Himal Electronics quickly.',
    thumb: '/images/posters/phone-water-damage-repair.webp',
    duration: 10
  }
];

function escapeXml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function exists(file) {
  return fs.existsSync(path.join(root, 'public', file.replace(/^\//, '')));
}

let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">\n';

let count = 0;
const missing = [];
for (const entry of videos) {
  if (!exists(entry.file) || !exists(entry.thumb)) {
    missing.push(`${entry.file} / ${entry.thumb}`);
    continue;
  }
  xml += '  <url>\n';
  xml += `    <loc>${escapeXml(siteUrl + entry.page)}</loc>\n`;
  xml += '    <video:video>\n';
  xml += `      <video:thumbnail_loc>${escapeXml(siteUrl + encodeURI(entry.thumb))}</video:thumbnail_loc>\n`;
  xml += `      <video:title>${escapeXml(entry.title)}</video:title>\n`;
  xml += `      <video:description>${escapeXml(entry.description)}</video:description>\n`;
  xml += `      <video:content_loc>${escapeXml(siteUrl + '/' + entry.file)}</video:content_loc>\n`;
  xml += `      <video:duration>${entry.duration}</video:duration>\n`;
  xml += '      <video:family_friendly>yes</video:family_friendly>\n';
  xml += '    </video:video>\n';
  xml += '  </url>\n';
  count++;
}

xml += '</urlset>\n';
fs.writeFileSync(path.join(root, 'public/sitemap-videos.xml'), xml, 'utf8');
console.log(`Generated sitemap-videos.xml with ${count} video entries`);
if (missing.length) {
  console.warn('Skipped missing files:');
  for (const item of missing) console.warn('  - ' + item);
}
