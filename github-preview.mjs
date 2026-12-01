// Preview-only post-build adjustment for GitHub Pages project sites.
// Root-relative paths do NOT honor <base>; prefix them with the project-site path.
import fs from 'node:fs';
import path from 'node:path';
const root = path.resolve('dist');
const repo = (process.env.GITHUB_REPOSITORY || 'kagotaedgar/chestnutpreview').split('/').pop();
const prefix = `/${repo}`;
function rewritePath(value) {
  if (!value || !value.startsWith('/') || value.startsWith('//') || value.startsWith(prefix + '/') || value === prefix) return value;
  return prefix + value;
}
function rewriteCss(css) {
  return css.replace(/url\\((\\s*['\"]?)(\\/[^'\")]+)(['\"]?\\s*)\\)/g, (m, a, p, b) => `url(${a}${rewritePath(p)}${b})`);
}
function walk(dir) {
  for (const entry of fs.readdirSync(dir, {withFileTypes:true})) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith('.html')) {
      let html = fs.readFileSync(full, 'utf8');
      html = html.replace(/<base[^>]*>\\s*/gi, '');
      html = html.replace(/(\\b(?:href|src|action|poster)\\s*=\\s*['\"])(\\/[^'\"]*)(['\"])/gi, (m, a, p, b) => a + rewritePath(p) + b);
      html = html.replace(/(\\bstyle\\s*=\\s*['\"])([\\s\\S]*?)(['\"])/gi, (m, a, css, b) => a + rewriteCss(css) + b);
      html = html.replace(/<head>/i, `<head><meta name="robots" content="noindex,nofollow">`);
      fs.writeFileSync(full, html);
    } else if (entry.name.endsWith('.css')) {
      fs.writeFileSync(full, rewriteCss(fs.readFileSync(full, 'utf8')));
    }
  }
}
walk(root);
fs.writeFileSync(path.join(root, 'robots.txt'), 'User-agent: *\\nDisallow: /\\n');
console.log(`GitHub Pages preview paths rewritten to ${prefix}.`);
