// Preview-only post-build adjustment for GitHub Pages project sites.
// Use a base URL plus relative paths to avoid root-path asset failures.
import fs from 'node:fs';
import path from 'node:path';
const root = path.resolve('dist');
const repo = (process.env.GITHUB_REPOSITORY || 'kagotaedgar/chestnutpreview').split('/').pop();
const base = `/${repo}/`;
const toRelative = (url) => {
  if (!url || url.startsWith('//') || /^(https?:|mailto:|tel:|#)/i.test(url)) return url;
  if (url.startsWith(base)) return url.slice(base.length);
  return url.replace(/^\/+/, '');
};
function rewriteCss(css) {
  return css.replace(/url\(\s*(['\"]?)(\/[^'\")]+)(['\"]?\s*)\)/g, (m, q1, url, q2) => `url(${q1}${toRelative(url)}${q2})`);
}
function walk(dir) {
  for (const entry of fs.readdirSync(dir, {withFileTypes:true})) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith('.html')) {
      let html = fs.readFileSync(full, 'utf8');
      html = html.replace(/<base[^>]*>\s*/gi, '');
      html = html.replace(/(\b(?:href|src|action|poster)\s*=\s*['\"])(\/[^'\"]*)(['\"])/gi, (m, a, url, b) => a + toRelative(url) + b);
      html = html.replace(/(\bstyle\s*=\s*['\"])([\s\S]*?)(['\"])/gi, (m, a, css, b) => a + rewriteCss(css) + b);
      html = html.replace(/<head>/i, `<head><base href="${base}"><meta name="robots" content="noindex,nofollow">`);
      fs.writeFileSync(full, html);
    } else if (entry.name.endsWith('.css')) {
      fs.writeFileSync(full, rewriteCss(fs.readFileSync(full, 'utf8')));
    }
  }
}
walk(root);
// Fail the build if the key preview assets are missing, preventing another false-green deploy.
for (const asset of ['styles.css', 'mega-redesign.css', 'app.js', 'images/chestnut-logo-correct.png']) {
  if (!fs.existsSync(path.join(root, asset))) throw new Error(`Missing required preview asset: ${asset}`);
}
const home = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
if (!home.includes(`<base href="${base}">`) || !home.includes('href="styles.css')) throw new Error('Preview base/CSS link verification failed');
fs.writeFileSync(path.join(root, 'robots.txt'), 'User-agent: *\\nDisallow: /\\n');
console.log(`GitHub Pages preview paths normalized to ${base}; key assets verified.`);
