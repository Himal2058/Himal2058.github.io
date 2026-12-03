const fs = require('fs');
const path = require('path');

const siteUrl = 'https://himalelectronics.vercel.app';

// All static pages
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
  { path: '/mobile-phones', changefreq: 'weekly', priority: 0.8 },
  { path: '/gadgets-accessories', changefreq: 'weekly', priority: 0.8 },
  { path: '/smart-home', changefreq: 'weekly', priority: 0.7 },
  { path: '/power-banks', changefreq: 'weekly', priority: 0.7 },
  { path: '/products', changefreq: 'weekly', priority: 0.8 },
  { path: '/blog', changefreq: 'weekly', priority: 0.8 },
  { path: '/service-areas', changefreq: 'weekly', priority: 0.7 },
];

// Subcategory pages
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

// All products
const products = [
  { slug: 'redmi-note-13-8gb-256gb', image: '/images/phone-lineup.jpg' },
  { slug: 'samsung-galaxy-a15-5g', image: '/images/samsung-galaxy-a15.jpg' },
  { slug: 'apple-iphone-15-128gb', image: '/images/apple-iphone-15.jpg' },
  { slug: 'anc-wireless-earbuds-pro', image: '/images/neckband-product.webp' },
  { slug: '65w-gan-fast-wall-charger', image: '/images/products.jfif' },
  { slug: '100w-braided-usbc-cable-2m', image: '/images/images.jfif' },
  { slug: 'bluetooth-calling-amoled-smartwatch', image: '/images/smartwatch-product.webp' },
  { slug: 'outdoor-16w-waterproof-bluetooth-speaker', image: '/images/images.jfif' },
  { slug: 'smart-wifi-rgb-led-bulb-9w', image: '/images/smart-wifi-switch.jpg' },
  { slug: '16a-smart-wifi-plug-energy-monitor', image: '/images/smart-wifi-switch.jpg' },
  { slug: '360-2k-smart-security-camera', image: '/images/electronics-board-diagnostics.jpg' },
  { slug: '20000mah-22-5w-fast-charging-power-bank', image: '/images/my-power-20000mah.jpg' },
  { slug: '10000mah-ultra-slim-20w-power-bank', image: '/images/my-power-20000mah.jpg' },
  { slug: '65w-laptop-power-bank-20000mah', image: '/images/my-power-20000mah.jpg' },
];

// All blog posts
const blogPosts = [
  { slug: 'phone-stops-charging-reasons-fixes', image: '/images/repair.jfif' },
  { slug: 'phone-screen-damage-repair-guide', image: '/images/screen-replacement.jfif' },
  { slug: 'phone-battery-drains-quickly-causes-fixes', image: '/images/repair 2.jfif' },
  { slug: 'phone-overheating-causes-solutions', image: '/images/repair 3.jfif' },
  { slug: 'what-to-check-before-giving-phone-for-repair', image: '/images/repair 4.jfif' },
  { slug: 'protect-data-before-phone-repair', image: '/images/repair 5.jfif' },
  { slug: 'mobile-repair-cost-factors-nepal', image: '/images/repair 6.jfif' },
  { slug: 'signs-phone-charging-port-damaged', image: '/images/electronics-board-diagnostics.jpg' },
  { slug: 'phone-speaker-problems-causes-solutions', image: '/images/electronics-board-diagnostics.jpg' },
  { slug: 'repair-vs-replace-smartphone-guide', image: '/images/products.jfif' },
  { slug: 'smartphone-ram-storage-guide', image: '/images/phone-lineup.jpg' },
  { slug: 'choose-smartphone-everyday-use-nepal', image: '/images/phone-lineup.jpg' },
  { slug: 'what-to-consider-budget-smartphone-nepal', image: '/images/phone-lineup.jpg' },
  { slug: 'smartphone-buying-guide-students-nepal', image: '/images/phone-lineup.jpg' },
  { slug: 'important-specifications-compare-buying-phone', image: '/images/phone-lineup.jpg' },
  { slug: 'new-vs-used-phone-buyers-checklist-nepal', image: '/images/phone-lineup.jpg' },
  { slug: 'smartphone-battery-capacity-mah-explained', image: '/images/phone-lineup.jpg' },
  { slug: 'compare-smartphone-cameras-beyond-megapixels', image: '/images/phone-lineup.jpg' },
  { slug: 'questions-to-ask-before-buying-smartphone-nepal', image: '/images/phone-lineup.jpg' },
  { slug: 'check-phone-warranty-mdms-authenticity-nepal', image: '/images/phone-lineup.jpg' },
  { slug: 'usbc-cable-types-fast-charging-compatibility', image: '/images/images (1).jfif' },
  { slug: 'how-to-choose-earbuds-everyday-use', image: '/images/neckband-product.webp' },
  { slug: 'wired-vs-wireless-earphones-considerations', image: '/images/headphones-product.webp' },
  { slug: 'how-to-choose-bluetooth-speaker-nepal', image: '/images/images (2).jfif' },
  { slug: 'how-to-select-right-charging-adapter', image: '/images/images.jfif' },
  { slug: 'choose-phone-case-that-protects-device', image: '/images/images.jfif' },
  { slug: 'reasons-phone-accessories-fail-prematurely', image: '/images/products.jfif' },
  { slug: 'check-accessory-compatibility-before-buying', image: '/images/products.jfif' },
  { slug: 'what-to-consider-buying-screen-protector', image: '/images/images.jfif' },
  { slug: 'essential-smartphone-accessories-everyday-use', image: '/images/images.jfif' },
  { slug: 'smart-home-guide-beginners-nepal', image: '/images/smart-wifi-switch.jpg' },
  { slug: 'smart-bulbs-vs-regular-led-bulbs', image: '/images/smart-wifi-switch.jpg' },
  { slug: 'what-to-check-before-buying-smart-plug', image: '/images/smart-wifi-switch.jpg' },
  { slug: 'wifi-requirements-smart-home-devices', image: '/images/smart-wifi-switch.jpg' },
  { slug: 'smart-home-compatibility-ecosystems-nepal', image: '/images/smart-wifi-switch.jpg' },
  { slug: 'smart-switches-vs-smart-bulbs-comparison', image: '/images/smart-wifi-switch.jpg' },
  { slug: 'plan-basic-smart-home-setup-budget', image: '/images/arduino-learning-board.webp' },
  { slug: 'smart-cameras-features-compare-before-buying', image: '/images/electronics-board-diagnostics.jpg' },
  { slug: 'smart-home-connectivity-problems-troubleshooting', image: '/images/smart-wifi-switch.jpg' },
  { slug: 'how-smart-devices-reduce-electricity-bills-nepal', image: '/images/smart-wifi-switch.jpg' },
  { slug: 'how-to-choose-power-bank-nepal', image: '/images/my-power-20000mah.jpg' },
  { slug: 'power-bank-capacity-mah-real-world-use', image: '/images/my-power-20000mah.jpg' },
  { slug: 'usbc-power-banks-what-buyers-should-check', image: '/images/my-power-20000mah.jpg' },
  { slug: 'fast-charging-protocols-power-bank-buyers', image: '/images/my-power-20000mah.jpg' },
  { slug: 'how-to-compare-power-bank-output-ratings', image: '/images/my-power-20000mah.jpg' },
  { slug: 'power-bank-compatibility-with-different-phones', image: '/images/my-power-20000mah.jpg' },
  { slug: 'power-bank-vs-wall-charger-battery-health', image: '/images/my-power-20000mah.jpg' },
  { slug: 'important-safety-considerations-using-power-bank', image: '/images/my-power-20000mah.jpg' },
  { slug: 'what-to-check-buying-high-capacity-power-bank', image: '/images/my-power-20000mah.jpg' },
  { slug: 'how-to-maintain-store-power-bank-safely', image: '/images/my-power-20000mah.jpg' },
  { slug: 'imei-check-nepal-verify-phone', image: '/images/phone-lineup.jpg' },
  { slug: 'samsung-warranty-check-nepal', image: '/images/samsung-galaxy-a15.jpg' },
  { slug: 'iphone-warranty-check-nepal', image: '/images/apple-iphone-15.jpg' },
];

// Generate main sitemap.xml
function generateSitemap() {
  const pages = [...staticPages, ...subcategoryPages, ...products.map(p => ({ path: `/products/${p.slug}`, changefreq: 'weekly', priority: 0.8 })), ...blogPosts.map(b => ({ path: `/blog/${b.slug}`, changefreq: 'weekly', priority: 0.8 }))];

  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;

  pages.forEach(page => {
    xml += `  <url>\n`;
    xml += `    <loc>${siteUrl}${page.path}</loc>\n`;
    xml += `    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>\n`;
    xml += `    <changefreq>${page.changefreq}</changefreq>\n`;
    xml += `    <priority>${page.priority}</priority>\n`;
    xml += `  </url>\n`;
  });

  xml += `</urlset>\n`;

  fs.writeFileSync('public/sitemap.xml', xml);
  console.log(`Generated sitemap.xml with ${pages.length} pages`);
}

// Generate image sitemap
function generateImageSitemap() {
  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n`;

  // Add all product images
  products.forEach(product => {
    xml += `  <url>\n`;
    xml += `    <loc>${siteUrl}/products/${product.slug}</loc>\n`;
    xml += `    <image:image>\n`;
    xml += `      <image:loc>${siteUrl}${product.image}</image:loc>\n`;
    xml += `      <image:title>${product.slug.replace(/-/g, ' ')}</image:title>\n`;
    xml += `    </image:image>\n`;
    xml += `  </url>\n`;
  });

  xml += `</urlset>\n`;

  fs.writeFileSync('public/sitemap-images.xml', xml);
  console.log(`Generated sitemap-images.xml with ${products.length} images`);
}

// Generate both sitemaps
generateSitemap();
generateImageSitemap();

console.log('\nSitemap generation complete!');
console.log('Files created:');
console.log('  - public/sitemap.xml');
console.log('  - public/sitemap-images.xml');
