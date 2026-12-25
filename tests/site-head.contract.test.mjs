// Site <head> CONTRACT test (pure node, no browser). Written from the contract, not from the pages.
// For every root *.html (except 404.html): lang, title, meta description (<=160), canonical, Open Graph,
// twitter:card, JSON-LD, exactly one goatcounter loader; 404 is noindex; every page is in sitemap.xml + llms.txt.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ORIGIN = 'https://space.podlevskikh.com';
let checks = 0;
const problems = [];
const check = (cond, msg) => { checks++; if (!cond) problems.push(msg); };

const pages = fs.readdirSync(ROOT).filter((f) => f.endsWith('.html')).sort();
assert.ok(pages.length > 1, 'no root *.html pages found');
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');

// Tag helpers (attribute order / quote style independent).
const tags = (html, name) => [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, 'gi'))].map((m) => m[0]);
const attr = (tag, a) => {
  const m = tag.match(new RegExp(`\\b${a}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, 'i'));
  return m ? (m[1] ?? m[2]) : undefined;
};
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const meta = (html, key, val) => {
  const t = tags(html, 'meta').find((x) => (attr(x, key) || '').toLowerCase() === val);
  return t === undefined ? undefined : decode(attr(t, 'content') ?? '');
};

for (const f of pages) {
  const html = read(f);
  if (f === '404.html') {
    const robots = meta(html, 'name', 'robots');
    check(robots !== undefined && robots.toLowerCase().split(',').map((x) => x.trim()).includes('noindex'),
      `${f}: needs <meta name="robots"> containing noindex (got ${JSON.stringify(robots)})`);
    continue;
  }
  const url = f === 'index.html' ? `${ORIGIN}/` : `${ORIGIN}/${f}`;

  check(/<html\b[^>]*\blang\s*=\s*["'][^"']+["']/i.test(html), `${f}: <html lang="..."> missing`);

  const title = (html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1];
  check(title !== undefined && title.trim().length > 0, `${f}: <title> missing or empty`);

  const desc = meta(html, 'name', 'description');
  check(desc !== undefined && desc.trim().length > 0, `${f}: meta description missing or empty`);
  check(desc === undefined || desc.length <= 160, `${f}: meta description is ${desc && desc.length} chars (>160)`);

  const canon = tags(html, 'link').filter((t) => (attr(t, 'rel') || '').toLowerCase() === 'canonical');
  check(canon.length === 1, `${f}: expected exactly one rel=canonical, found ${canon.length}`);
  check(canon.length > 0 && attr(canon[0], 'href') === url,
    `${f}: canonical must be ${url} (got ${canon.length ? attr(canon[0], 'href') : 'none'})`);

  const ogt = meta(html, 'property', 'og:title');
  check(ogt !== undefined && ogt.trim() !== '', `${f}: og:title missing/empty`);
  const ogd = meta(html, 'property', 'og:description');
  check(ogd !== undefined && ogd.trim() !== '', `${f}: og:description missing/empty`);
  const ogi = meta(html, 'property', 'og:image');
  check(ogi !== undefined && /^https:\/\/[^\s]+$/.test(ogi), `${f}: og:image must be an absolute https URL (got ${JSON.stringify(ogi)})`);
  const ogu = meta(html, 'property', 'og:url');
  check(ogu === url, `${f}: og:url must equal canonical ${url} (got ${JSON.stringify(ogu)})`);
  const tw = meta(html, 'name', 'twitter:card');
  check(tw !== undefined && tw.trim() !== '', `${f}: twitter:card missing/empty`);

  const ld = [...html.matchAll(/<script\b[^>]*type\s*=\s*["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]);
  check(ld.length >= 1, `${f}: no <script type="application/ld+json">`);
  let goodLd = false;
  for (const raw of ld) {
    let j;
    try { j = JSON.parse(raw); } catch (e) { check(false, `${f}: JSON-LD is not valid JSON (${e.message})`); continue; }
    const nodes = Array.isArray(j) ? j : Array.isArray(j['@graph']) ? [j, ...j['@graph']] : [j];
    if (nodes.some((n) => n && n['@type'] && (n.url || n.name))) goodLd = true;
  }
  check(ld.length === 0 || goodLd, `${f}: no JSON-LD node has "@type" together with "url" or "name"`);

  const gc = (html.match(/stats\.podlevskikh\.com\/count\.js/g) || []).length;
  check(gc === 1, `${f}: goatcounter loader (stats.podlevskikh.com/count.js) must appear exactly once, found ${gc}`);
}

// sitemap.xml + llms.txt cover every indexable root page
const sitemap = read('sitemap.xml');
const locs = new Set([...sitemap.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1]));
const llms = fs.readFileSync(path.join(ROOT, 'llms.txt'), 'utf8');
for (const f of pages.filter((p) => p !== '404.html')) {
  const url = f === 'index.html' ? `${ORIGIN}/` : `${ORIGIN}/${f}`;
  check(locs.has(url), `sitemap.xml: ${url} missing`);
  check(f === 'index.html' ? llms.includes(`${ORIGIN}/`) : llms.includes(f), `llms.txt: ${f} not mentioned`);
}
check(!locs.has(`${ORIGIN}/404.html`), 'sitemap.xml must not list 404.html');

if (problems.length) {
  console.error(`site-head.contract: ${problems.length} violation(s) of ${checks} checks`);
  for (const p of problems) console.error('  - ' + p);
  throw new Error(`site-head.contract FAILED (${problems.length} violations)`);
}
console.log(`site-head.contract OK (${checks} checks)`);
