// Post-build QA: links, anchors, metadata, headings, sitemap, redirects, forms, em dashes.
import fs from 'node:fs';
import path from 'node:path';
const DIST = path.resolve('dist');
const files = [];
// CMS admin shell must be present and its root-relative assets must survive preview rewriting.
const adminHtml = path.join(DIST, 'blog', 'admin', 'index.html');
if (fs.existsSync(adminHtml)) {
  const html = fs.readFileSync(adminHtml, 'utf8');
  for (const asset of ['/blog/admin/admin.css', '/blog/admin/admin.js']) {
    const previewRelative = asset.slice(1);
    if (!html.includes(asset) && !html.includes(previewRelative)) {
      console.error(`CMS admin asset path missing or incorrect: ${asset}`);
      process.exit(1);
    }
  }
  if (!fs.existsSync(path.join(DIST, 'blog', 'admin', 'admin.css')) || !fs.existsSync(path.join(DIST, 'blog', 'admin', 'admin.js'))) {
    console.error('CMS admin asset files missing from generated output');
    process.exit(1);
  }
}
for (const name of ['index.html', 'admin.js', 'admin.css']) {
  if (!fs.existsSync(path.join(DIST, 'blog', 'admin', name))) {
    console.error(`CMS admin output missing: /blog/admin/${name}`);
    process.exit(1);
  }
}
(function walk(d) { for (const f of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, f.name); f.isDirectory() ? walk(p) : p.endsWith('.html') && files.push(p); } })(DIST);
const toUrl = (f) => '/' + path.relative(DIST, f).replace(/index\.html$/, '').replace(/\\/g, '/');
const basePrefix = '/chestnutpreview';
const exists = (u) => { let clean = u.split('#')[0].split('?')[0]; if (clean.startsWith(basePrefix + '/')) clean = clean.slice(basePrefix.length); if (!clean || clean === '/') return true;
  if (/\.[a-z0-9]+$/i.test(clean)) return fs.existsSync(path.join(DIST, clean));
  return fs.existsSync(path.join(DIST, clean, 'index.html')); };
const errs = [], titles = new Map(), descs = new Map(), seoWarnings = [], sitemapPaths = new Set();
// Performance guardrails: avoid duplicate external font loading and blocking scripts.
const cssFile = path.join(DIST, 'styles.css');
const appFile = path.join(DIST, 'app.js');
if (fs.existsSync(cssFile) && /@import\s+url\(['"]https:\/\/fonts\.googleapis\.com/i.test(fs.readFileSync(cssFile, 'utf8'))) {
  errs.push('styles.css: external Google Fonts @import duplicates the HTML font stylesheet and delays CSS processing');
}
const appScriptDeferred = files.some(f =>
  (fs.readFileSync(f, 'utf8').match(/<script\b[^>]*>/g) || [])
    .some(tag => tag.includes('app.js') && /\bdefer\b/.test(tag))
);
if (fs.existsSync(appFile) && !appScriptDeferred) {
  errs.push('app.js should be loaded with defer');
}
const imageAudit = { total: 0, missingDimensions: 0, missingLoading: 0, missingAltAttribute: 0, emptyAlt: 0, informativeAlt: 0 };
for (const f of files) {
  const html = fs.readFileSync(f, 'utf8'), url = toUrl(f);
  const m = (re) => (html.match(re) || [])[1];
  const title = m(/<title>(.*?)<\/title>/), desc = m(/<meta name="description" content="(.*?)">/);
  const noindex = /content="noindex/.test(html);
  if (!noindex) {
    if (!title) errs.push(`${url}: missing title`); else { if (titles.has(title)) errs.push(`${url}: duplicate title with ${titles.get(title)}`); titles.set(title, url); if (title.length > 70) errs.push(`${url}: title ${title.length} chars`); if (title.length < 30 || title.length > 60) seoWarnings.push(`${url}: title length ${title.length} (recommended 30-60)`); }
    if (!desc) errs.push(`${url}: missing description`); else { if (descs.has(desc)) errs.push(`${url}: duplicate description with ${descs.get(desc)}`); descs.set(desc, url); if (desc.length > 175) errs.push(`${url}: description ${desc.length} chars`); if (desc.length < 100 || desc.length > 160) seoWarnings.push(`${url}: description length ${desc.length} (recommended 100-160)`); }
    const canonical = m(/<link rel="canonical" href="([^"]+)">/);
    if (!canonical) errs.push(`${url}: no canonical`);
    else if (canonical !== `https://www.chestnut.co.ke${url}`) errs.push(`${url}: canonical mismatch ${canonical}`);
    const ogTitle = m(/<meta property="og:title" content="(.*?)">/), ogDesc = m(/<meta property="og:description" content="(.*?)">/), ogUrl = m(/<meta property="og:url" content="(.*?)">/);
    if (ogTitle !== title) errs.push(`${url}: Open Graph title does not match page title`);
    if (ogDesc !== desc) errs.push(`${url}: Open Graph description does not match meta description`);
    if (ogUrl !== canonical) errs.push(`${url}: Open Graph URL does not match canonical`);
    if (!/name="robots" content="index, follow/.test(html)) errs.push(`${url}: indexable page has missing/incorrect robots directive`);
  }
  const h1 = (html.match(/<h1[ >]/g) || []).length; if (h1 !== 1) errs.push(`${url}: ${h1} h1 tags`);
  for (const [, href] of html.matchAll(/href="([^"]+)"/g)) {
    if (/^(https?:|mailto:|tel:|#)/.test(href)) continue;
    if (href.startsWith('/') && !exists(href)) errs.push(`${url}: broken link ${href}`);
  }
  for (const [, id] of html.matchAll(/aria-controls="([^"]+)"/g)) if (!html.includes(`id="${id}"`)) errs.push(`${url}: aria-controls target missing ${id}`);
  for (const [tag] of html.matchAll(/<img\b[^>]*>/g)) {
    imageAudit.total++;
    if (!/\bwidth=/.test(tag) || !/\bheight=/.test(tag)) { imageAudit.missingDimensions++; errs.push(`${url}: img missing width/height dimensions`); }
    if (!/\bloading=/.test(tag)) imageAudit.missingLoading++; // performance optimization audit only
    const altMatch = tag.match(/\balt="([^"]*)"/);
    if (!altMatch) { imageAudit.missingAltAttribute++; errs.push(`${url}: img missing alt attribute`); }
    else if (altMatch[1] === '') imageAudit.emptyAlt++;
    else imageAudit.informativeAlt++;
  }
  if (!noindex && /[\u2014\u2013]/.test(html.replace(/<script[\s\S]*?<\/script>/g, ''))) errs.push(`${url}: contains a long dash`);
  for (const [, j] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) { try { JSON.parse(j); } catch { errs.push(`${url}: invalid JSON-LD`); } }
}
const sm = fs.readFileSync(path.join(DIST, 'sitemap.xml'), 'utf8');
for (const [, loc] of sm.matchAll(/<loc>(.*?)<\/loc>/g)) { const p = loc.replace(/^https?:\/\/[^/]+/, ''); sitemapPaths.add(p); if (!exists(p)) errs.push(`sitemap: ${p} not built`); }
for (const f of files) { const html = fs.readFileSync(f, 'utf8'); const url = toUrl(f); if (!/content="noindex/.test(html) && !sitemapPaths.has(url)) errs.push(`sitemap: indexable page missing ${url}`); }
for (const line of fs.readFileSync(path.join(DIST, '_redirects'), 'utf8').split('\n').filter(Boolean)) { const [, to] = line.split(' '); if (!exists(to)) errs.push(`redirect target missing: ${line}`); if (to === '/') errs.push(`redirect to homepage: ${line}`); }
// every indexable page should be linked from somewhere. Noindex utility surfaces
// such as the CMS admin are intentionally excluded from the public content graph.
const linked = new Set(); for (const f of files) for (const [, h] of fs.readFileSync(f, 'utf8').matchAll(/href="(\/[^"#?]*)"/g)) linked.add(h.startsWith(basePrefix + '/') ? h.slice(basePrefix.length) : h);
for (const f of files) {
  const u = toUrl(f), html = fs.readFileSync(f, 'utf8');
  if (/content="noindex/i.test(html)) continue;
  if (u !== '/' && !u.endsWith('404.html') && !linked.has(u)) errs.push(`orphan page (no internal links): ${u}`);
}
// The CMS admin must remain explicitly non-indexable.
const adminFile = path.join(DIST, 'blog', 'admin', 'index.html');
if (fs.existsSync(adminFile) && !/<meta name="robots" content="noindex, nofollow">/i.test(fs.readFileSync(adminFile, 'utf8'))) {
  errs.push('CMS admin must declare robots noindex, nofollow');
}
// SEO topic-cluster link coverage: key product pages should point to their supporting guides.
const topicGuideCoverage = {
  '/wiba-insurance-kenya/': ['/wiba-insurance-kenya/guide/'],
  '/employers-liability-insurance-kenya/': ['/wiba-insurance-kenya/guide/'],
  '/group-life-insurance-kenya/': ['/employee-benefits/group-life-vs-wiba/'],
  '/medical-insurance-kenya/group/': ['/medical-insurance-kenya/guides/'],
  '/business-property-insurance/business-interruption/': ['/business-insurance-kenya/renewal-checklist/'],
  '/business-property-insurance/burglary/': ['/business-insurance-kenya/renewal-checklist/'],
  '/personal-accident-insurance-kenya/': ['/wiba-insurance-kenya/guide/']
};
for (const [page, guidePaths] of Object.entries(topicGuideCoverage)) {
  const file = path.join(DIST, page, 'index.html');
  if (!fs.existsSync(file)) { errs.push(`topic-cluster page missing: ${page}`); continue; }
  const html = fs.readFileSync(file, 'utf8');
  for (const guide of guidePaths) { const relative = guide.startsWith('/') ? guide.slice(1) : guide; if (!html.includes(`href="${guide}"`) && !html.includes(`href="${relative}"`)) errs.push(`topic-cluster guide link missing from ${page}: ${guide}`); }
}
console.log(`Checked ${files.length} pages.`);
console.log(`Image audit: ${imageAudit.total} images; ${imageAudit.missingDimensions} missing width/height; ${imageAudit.missingLoading} missing loading attribute (optimization review); ${imageAudit.missingAltAttribute} missing alt attribute; ${imageAudit.emptyAlt} decorative empty alt; ${imageAudit.informativeAlt} informative alt.`);
if (seoWarnings.length) { console.log(`SEO recommendations: ${seoWarnings.length}`); console.log(seoWarnings.slice(0, 40).join('\n')); if (seoWarnings.length > 40) console.log(`... ${seoWarnings.length - 40} more warnings`); }
if (errs.length) { console.log(errs.join('\n')); process.exit(1); } else console.log('All checks passed.');
