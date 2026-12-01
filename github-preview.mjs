// Preview-only post-build adjustment for GitHub Pages project sites.
// Place the base element inside <head> so browsers apply it to root-relative assets.
import fs from 'node:fs';
import path from 'node:path';
const root = path.resolve('dist');
const repo = (process.env.GITHUB_REPOSITORY || 'kagotaedgar/chestnutpreview').split('/').pop();
const base = `/${repo}/`;
function walk(dir) {
  for (const entry of fs.readdirSync(dir, {withFileTypes:true})) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith('.html')) {
      let html = fs.readFileSync(full, 'utf8');
      html = html.replace(/<base[^>]*>\\s*/gi, '');
      html = html.replace('</head>', `<base href="${base}"><meta name="robots" content="noindex,nofollow">\\n</head>`);
      fs.writeFileSync(full, html);
    }
  }
}
walk(root);
fs.writeFileSync(path.join(root, 'robots.txt'), 'User-agent: *\\nDisallow: /\\n');
console.log(`GitHub Pages preview base set to ${base}.`);
