const fs = require('fs');
const path = require('path');

const siteUrl = 'https://himalelectronics.vercel.app';
const root = path.resolve(__dirname, '..');

// Read slug/image pairs straight from the data files so the sitemaps never
// drift out of sync with the real image paths again.
function readEntries(file) {
  const src = fs.readFileSync(path.join(root, file), 'utf8');
  const matches = [...src.matchAll(/slug:\s*"([^"]+)"[\s\S]*?image:\s*"([^"]+)"/g)];
  return matches.map((m) => ({ slug: m[1], image: m[2] }));
}

const products = readEntries('data/products.ts');
const blogPosts = [...readEntries('data/blogs.ts'), ...readEntries('data/blogs-gadget-repair.ts')];

// Gadget/console repair pages and their workshop photo galleries. Each block
// is one service, with the primary image plus optional gallery images.
function readGadgetEntries(file) {
  const src = fs.readFileSync(path.join(root, file), 'utf8');
  const blocks = src.split(/\n  \{\n    id: 'gadget-/).slice(1);
  return blocks.map((block) => {
    const slug = (block.match(/slug: '([^']+)'/) || [])[1];
    const image = (block.match(/\n    image: '([^']+)'/) || [])[1];
    const galleryBlock = (block.match(/gallery: \[([\s\S]*?)\]/) || [])[1] || '';
    const gallery = [...galleryBlock.matchAll(/src: '([^']+)',\s*alt: '([^']+)'/g)]
      .map(m => ({ src: m[1], alt: m[2] }));
    return { slug, image, gallery: gallery.filter(p => p.src !== image) };
  }).filter(e => e.slug && e.image);
}

const gadgetServices = readGadgetEntries('data/gadgetRepairs.ts');

function escapeXml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function imageExists(imagePath) {
  return fs.existsSync(path.join(root, 'public', imagePath.replace(/^\//, '')));
}

function generateImageSitemap() {
  // Gallery alt text gives each photo a meaningful title instead of repeating
  // the page slug for every image.
  const photoTitles = new Map();
  for (const service of gadgetServices) {
    for (const photo of service.gallery) photoTitles.set(photo.src, photo.alt);
  }
  for (const [src, title] of [
    ['/images/phone-board-microscope.webp', 'Phone motherboard under a repair microscope'],
    ['/images/tv-power-board-repair.webp', 'TV power supply board being tested during repair'],
    ['/images/appliance-board-repair.webp', 'Household appliance control board being repaired'],
    ['/images/laptop-motherboard-repair.webp', 'Laptop motherboard being inspected at the workbench'],
    ['/images/himal-device-handover-counter-poster.webp', 'Illustrative device handover at a service counter'],
    ['/images/himal-service-counter-handover-poster.webp', 'Illustrative product handover at a service counter'],
    ['/images/himal-repair-bench-tools-poster.webp', 'Illustrative phone and tools on a repair bench'],
    ['/images/himal-cracked-screen-repair-poster.webp', 'Illustrative cracked phone screen repair'],
    ['/images/himal-electronics-store-tour-poster.webp', 'Himal Electronics storefront in Sundarharaincha, Morang'],
    ['/images/geyser-repair-service.webp', 'Technician inspecting an open electric geyser'],
    ['/images/geyser-repair-himal.webp', 'Electric water heater being repaired at a workshop'],
    ['/images/heater-repair-service.webp', 'Portable room heater with reflector and guard'],
    ['/images/room-heater-repair.webp', 'Compact quartz room heater'],
    ['/images/workshop/electronics-repair-bench-itahari.webp', 'Himal Electronics repair bench with circuit boards and soldering tools'],
    ['/images/workshop/laptop-motherboard-cooling-fan-repair.webp', 'Laptop motherboard and cooling fan during repair at Himal Electronics'],
    ['/images/workshop/iphone-screen-replacement-parts.webp', 'iPhone screen replacement at Himal Electronics'],
    ['/images/workshop/desktop-pc-motherboard-diagnosis.webp', 'Desktop PC motherboard power diagnosis at Himal Electronics'],
    ['/images/workshop/bluetooth-speaker-opened-for-repair.webp', 'Bluetooth speaker opened for repair at Himal Electronics'],
    ['/images/workshop/power-supply-board-burnt-track-repair.webp', 'Power supply board with a burnt track being repaired'],
    ['/images/workshop/phone-board-multimeter-testing.webp', 'Phone board tested with a multimeter at Himal Electronics'],
    ['/images/workshop/laptop-chassis-teardown-repair.webp', 'Laptop base opened for internal repair'],
    ['/images/workshop/crt-tv-repair-bench.webp', 'CRT television opened for repair'],
    ['/images/workshop/iphone-display-test-after-repair.webp', 'iPhone display tested after repair']
  ]) photoTitles.set(src, title);

  const allGadgetImages = gadgetServices.flatMap(g => [g.image, ...g.gallery.map(p => p.src)]);

  const entries = [
    {
      loc: '/',
      images: [
        '/images/workshop/electronics-repair-bench-itahari.webp',
        '/images/workshop/laptop-motherboard-cooling-fan-repair.webp',
        '/images/workshop/iphone-screen-replacement-parts.webp',
        '/images/workshop/desktop-pc-motherboard-diagnosis.webp',
        '/images/workshop/bluetooth-speaker-opened-for-repair.webp',
        '/images/workshop/power-supply-board-burnt-track-repair.webp',
        '/images/workshop/phone-board-multimeter-testing.webp',
        '/images/workshop/laptop-chassis-teardown-repair.webp',
        '/images/workshop/crt-tv-repair-bench.webp',
        '/images/workshop/iphone-display-test-after-repair.webp'
      ],
      title: 'Himal Electronics repair workshop'
    },
    ...products.map((p) => ({ loc: `/products/${p.slug}`, images: [p.image], title: p.slug.replace(/-/g, ' ') })),
    ...blogPosts.map((b) => ({ loc: `/blog/${b.slug}`, images: [b.image], title: b.slug.replace(/-/g, ' ') })),
    ...gadgetServices.map((g) => ({
      loc: `/gadget-repair/${g.slug}`,
      images: [g.image, ...g.gallery.map(p => p.src)],
      title: g.slug.replace(/-/g, ' ')
    })),
    { loc: '/gadget-repair', images: allGadgetImages, title: 'gadget and console repair' },
    {
      loc: '/electronics-repair',
      images: [
        '/images/shop-gadgets-display.webp',
        '/images/phone-board-microscope.webp',
        '/images/tv-power-board-repair.webp',
        '/images/appliance-board-repair.webp',
        '/images/himal-repair-bench-tools-poster.webp'
      ],
      title: 'electronics repair workshop'
    },
    {
      loc: '/computer-robotics-services',
      images: ['/images/laptop-motherboard-repair.webp'],
      title: 'laptop and computer repair'
    },
    {
      loc: '/mobile-repair',
      images: ['/images/himal-electronics-store-tour-poster.webp'],
      title: 'Himal Electronics shop and repair bench'
    },
    {
      loc: '/customer-service',
      images: [
        '/images/himal-device-handover-counter-poster.webp',
        '/images/himal-service-counter-handover-poster.webp'
      ],
      title: 'customer service counter handover'
    },
    {
      loc: '/mobile-repair/screen-replacement',
      images: ['/images/himal-cracked-screen-repair-poster.webp'],
      title: 'phone screen replacement'
    },
    {
      loc: '/winter-heating-repair',
      images: [
        '/images/geyser-repair-himal.webp',
        '/images/geyser-repair-service.webp',
        '/images/heater-repair-service.webp',
        '/images/room-heater-repair.webp'
      ],
      title: 'winter heating repair Itahari'
    },
    {
      loc: '/winter-heating-repair/geyser-repair',
      images: ['/images/geyser-repair-himal.webp', '/images/geyser-repair-service.webp'],
      title: 'geyser repair Itahari'
    },
    {
      loc: '/winter-heating-repair/room-heater-repair',
      images: ['/images/heater-repair-service.webp', '/images/room-heater-repair.webp'],
      title: 'room heater repair Itahari'
    },
    {
      loc: '/winter-heating-repair/other-heating-appliance-repair',
      images: ['/images/room-heater-repair.webp', '/images/geyser-repair-service.webp'],
      title: 'heating appliance repair Itahari'
    }
  ];

  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n`;
  let count = 0;
  const missing = [];

  for (const entry of entries) {
    const validImages = [...new Set(entry.images)].filter(imageExists);
    if (validImages.length === 0) {
      missing.push(...entry.images.filter((image) => !imageExists(image)));
      continue;
    }
    xml += `  <url>\n`;
    xml += `    <loc>${escapeXml(siteUrl + entry.loc)}</loc>\n`;
    for (const image of validImages) {
      xml += `    <image:image>\n`;
      xml += `      <image:loc>${escapeXml(siteUrl + encodeURI(image))}</image:loc>\n`;
      xml += `      <image:title>${escapeXml(photoTitles.get(image) || entry.title)}</image:title>\n`;
      xml += `    </image:image>\n`;
      count += 1;
    }
    xml += `  </url>\n`;
  }

  xml += `</urlset>\n`;
  fs.writeFileSync(path.join(root, 'public/sitemap-images.xml'), xml);
  console.log(`Generated sitemap-images.xml with ${count} images`);
  if (missing.length) {
    console.warn(`Skipped ${missing.length} missing image(s):`);
    for (const image of missing) console.warn(`  - ${image}`);
  }
}

// public/sitemap.xml is no longer generated here. The app/sitemap.ts route is
// the single source of truth for URL sitemaps; generating a second file in
// public/ would shadow it on some hosts.
generateImageSitemap();
