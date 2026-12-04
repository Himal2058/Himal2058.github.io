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
const blogPosts = readEntries('data/blogs.ts');

const staticPages = [
  { path: '/', changefreq: 'daily', priority: 1.0 },
  { path: '/about-us', changefreq: 'weekly', priority: 0.8 },
  { path: '/contact', changefreq: 'weekly', priority: 0.8 },
  { path: '/warranty', changefreq: 'monthly', priority: 0.6 },
  { path: '/repair-policy', changefreq: 'monthly', priority: 0.6 },
  { path: '/delivery-pickup', changefreq: 'monthly', priority: 0.6 },
  { path: '/terms-and-conditions', changefreq: 'monthly', priority: 0.5 },
  { path: '/privacy-policy', changefreq: 'monthly', priority: 0.5 },
  { path: '/offers', changefreq: 'weekly', priority: 0.7 },
  { path: '/store-location', changefreq: 'monthly', priority: 0.7 },
  { path: '/customer-service', changefreq: 'weekly', priority: 0.6 },
  { path: '/mobile-repair', changefreq: 'weekly', priority: 0.8 },
  { path: '/electronics-repair', changefreq: 'weekly', priority: 0.8 },
  { path: '/electronic-device-repair-itahari', changefreq: 'weekly', priority: 0.8 },
  { path: '/mobile-phones', changefreq: 'weekly', priority: 0.8 },
  { path: '/gadgets-accessories', changefreq: 'weekly', priority: 0.8 },
  { path: '/smart-home', changefreq: 'weekly', priority: 0.7 },
  { path: '/power-banks', changefreq: 'weekly', priority: 0.7 },
  { path: '/products', changefreq: 'weekly', priority: 0.8 },
  { path: '/blog', changefreq: 'weekly', priority: 0.8 },
  { path: '/service-areas', changefreq: 'weekly', priority: 0.7 },
  { path: '/repair-price', changefreq: 'weekly', priority: 0.7 },
];

const subcategoryPages = [
  '/mobile-phones/android',
  '/mobile-phones/iphone',
  '/mobile-repair/android-repair',
  '/mobile-repair/battery-replacement',
  '/mobile-repair/charging-port-repair',
  '/mobile-repair/iphone-repair',
  '/mobile-repair/screen-replacement',
  '/mobile-repair/software-repair',
  '/mobile-repair/water-damage',
  '/gadgets-accessories/bluetooth-speakers',
  '/gadgets-accessories/chargers-cables',
  '/gadgets-accessories/earbuds-headphones',
  '/gadgets-accessories/smartwatches',
  '/smart-home/smart-bulbs',
  '/smart-home/smart-plugs-switches',
  '/smart-home/smart-security',
  '/service-areas/itahari',
  '/service-areas/sundarharaincha-morang',
  '/service-areas/dharan',
  '/service-areas/biratnagar',
];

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

function generateSitemap() {
  const pages = [
    ...staticPages,
    ...subcategoryPages.map((p) => ({ path: p, changefreq: 'weekly', priority: 0.7 })),
    ...products.map((p) => ({ path: `/products/${p.slug}`, changefreq: 'weekly', priority: 0.8 })),
    ...blogPosts.map((b) => ({ path: `/blog/${b.slug}`, changefreq: 'monthly', priority: 0.7 })),
  ].filter((page, index, all) => all.findIndex((candidate) => candidate.path === page.path) === index);

  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;

  for (const page of pages) {
    xml += `  <url>\n`;
    xml += `    <loc>${escapeXml(siteUrl + page.path)}</loc>\n`;
    xml += `    <changefreq>${page.changefreq}</changefreq>\n`;
    xml += `    <priority>${page.priority}</priority>\n`;
    xml += `  </url>\n`;
  }

  xml += `</urlset>\n`;
  fs.writeFileSync(path.join(root, 'public/sitemap.xml'), xml);
  console.log(`Generated sitemap.xml with ${pages.length} pages`);
}

function generateImageSitemap() {
  const entries = [
    ...products.map((p) => ({ loc: `/products/${p.slug}`, image: p.image, title: p.slug.replace(/-/g, ' ') })),
    ...blogPosts.map((b) => ({ loc: `/blog/${b.slug}`, image: b.image, title: b.slug.replace(/-/g, ' ') })),
  ];

  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n`;
  let count = 0;
  const missing = [];

  for (const entry of entries) {
    if (!imageExists(entry.image)) {
      missing.push(entry.image);
      continue;
    }
    xml += `  <url>\n`;
    xml += `    <loc>${escapeXml(siteUrl + entry.loc)}</loc>\n`;
    xml += `    <image:image>\n`;
    xml += `      <image:loc>${escapeXml(siteUrl + encodeURI(entry.image))}</image:loc>\n`;
    xml += `      <image:title>${escapeXml(entry.title)}</image:title>\n`;
    xml += `    </image:image>\n`;
    xml += `  </url>\n`;
    count += 1;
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
