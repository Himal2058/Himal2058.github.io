// Submit the live sitemap URLs to IndexNow (Bing, Yandex, Seznam, Naver).
// Usage: npm run indexnow            -> all URLs in the live sitemap
//        npm run indexnow -- <url>…  -> only the given URLs
// Run it AFTER a deploy, so the URLs you submit are actually live.
// Note: IndexNow does not notify Google.
const HOST = 'himalelectronics.vercel.app';
const KEY = 'd0db2ba38d9cdb894b9eeaba5ecec2f3';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP = `https://${HOST}/sitemap.xml`;

async function sitemapUrls() {
  const res = await fetch(SITEMAP);
  if (!res.ok) throw new Error(`Sitemap fetch failed: ${res.status}`);
  const xml = await res.text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)]
    .map((m) => m[1].trim().replace(/&amp;/g, '&'))
    .filter((u) => new URL(u).host === HOST);
}

const args = process.argv.slice(2);
const urlList = args.length ? args : await sitemapUrls();

// Confirm the key file is live first, otherwise IndexNow rejects the request.
const keyRes = await fetch(KEY_LOCATION);
if (!keyRes.ok || (await keyRes.text()).trim() !== KEY) {
  console.error(`Key file not live at ${KEY_LOCATION}. Deploy first.`);
  process.exit(1);
}

for (let i = 0; i < urlList.length; i += 10000) {
  const batch = urlList.slice(i, i + 10000);
  const res = await fetch('https://api.indexnow.org/IndexNow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList: batch }),
  });
  console.log(`Submitted ${batch.length} URLs -> HTTP ${res.status} ${res.statusText}`);
  if (res.status >= 400) process.exit(1);
}
