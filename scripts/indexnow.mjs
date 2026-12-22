// Submit sitemap URLs to IndexNow (Bing, Yandex, Seznam, Naver).
// IndexNow does not notify Google.
//
// Usage:
//   npm run indexnow                    -> every URL in the live sitemap (manual, full)
//   npm run indexnow -- <url> <url>     -> only the given URLs
//   node scripts/indexnow.mjs --state <file>   -> only new URLs or URLs whose sitemap
//                                       <lastmod> changed since the last successful run;
//                                       the state file is rewritten after HTTP 200/202.
//                                       With no state file yet, everything is sent.
//   --dry-run                           -> print what would be sent; send and save nothing
//   --sitemap <url-or-file>             -> read a different sitemap (for tests)
//
// Limit: changes are detected through <lastmod>. Editing a page without bumping
// its lastmod in app/sitemap.ts is not detected; run the full command by hand.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const HOST = 'himalelectronics.vercel.app';
const KEY = 'd0db2ba38d9cdb894b9eeaba5ecec2f3';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const DEFAULT_SITEMAP = `https://${HOST}/sitemap.xml`;

const argv = process.argv.slice(2);
function option(name) {
  const i = argv.indexOf(name);
  if (i === -1) return null;
  const value = argv[i + 1];
  argv.splice(i, value && !value.startsWith('--') ? 2 : 1);
  return value && !value.startsWith('--') ? value : true;
}
const dryRun = option('--dry-run') === true;
const stateFile = option('--state');
const sitemapSource = option('--sitemap') || DEFAULT_SITEMAP;
const explicitUrls = argv.filter((a) => !a.startsWith('--'));

async function readSitemap() {
  let xml;
  if (/^https?:\/\//.test(sitemapSource)) {
    const res = await fetch(sitemapSource);
    if (!res.ok) throw new Error(`Sitemap fetch failed: ${res.status}`);
    xml = await res.text();
  } else {
    xml = readFileSync(sitemapSource, 'utf8');
  }
  const entries = {};
  for (const block of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const loc = block[1].match(/<loc>([^<]+)<\/loc>/);
    if (!loc) continue;
    const url = loc[1].trim().replace(/&amp;/g, '&');
    if (new URL(url).host !== HOST) continue;
    entries[url] = (block[1].match(/<lastmod>([^<]+)<\/lastmod>/) || [])[1] || '';
  }
  return entries;
}

function fail(message) {
  console.error(message);
  process.exit(1);
}

let sitemap = null;
let urlList;
if (explicitUrls.length) {
  urlList = explicitUrls;
} else {
  sitemap = await readSitemap();
  urlList = Object.keys(sitemap);
  if (stateFile) {
    if (existsSync(stateFile)) {
      const previous = JSON.parse(readFileSync(stateFile, 'utf8'));
      urlList = urlList.filter((u) => !(u in previous) || previous[u] !== sitemap[u]);
      console.log(`Changed or new since last run: ${urlList.length} of ${Object.keys(sitemap).length}`);
    } else {
      console.log('No saved state: sending every URL.');
    }
  }
}

if (urlList.length === 0) {
  console.log('Nothing new or changed. Nothing submitted.');
  process.exit(0);
}

if (dryRun) {
  console.log(`Dry run: would submit ${urlList.length} URLs:`);
  for (const u of urlList) console.log(`  ${u}`);
  process.exit(0);
}

// Confirm the key file is live first, otherwise IndexNow rejects the request.
const keyRes = await fetch(KEY_LOCATION);
if (!keyRes.ok || (await keyRes.text()).trim() !== KEY) {
  fail(`Key file not live at ${KEY_LOCATION}. Deploy first.`);
}

for (let i = 0; i < urlList.length; i += 10000) {
  const batch = urlList.slice(i, i + 10000);
  const res = await fetch('https://api.indexnow.org/IndexNow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList: batch }),
  });
  console.log(`Submitted ${batch.length} URLs -> HTTP ${res.status} ${res.statusText}`);
  if (res.status !== 200 && res.status !== 202) {
    const body = (await res.text()).slice(0, 1000);
    fail(`IndexNow rejected the request. Response body: ${body || '(empty)'}`);
  }
}

if (stateFile && sitemap) {
  writeFileSync(stateFile, JSON.stringify(sitemap));
  console.log(`Saved state to ${stateFile}`);
}
