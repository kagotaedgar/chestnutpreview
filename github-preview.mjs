// Preview-only post-build adjustment for GitHub Pages project sites.
// A <base> element is used so root-relative links, images, CSS assets and inline CSS
// resolve consistently under the repository project-site path. Production remains rooted.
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
      // Let the browser resolve all root-relative paths against the Pages project root.
      // This avoids double-prefixing, nested-page path errors and CSS URL rewriting drift.
      html = html.replace('</head>', `<base href="${base}"><meta name="robots" content="noindex,nofollow">\n</head>`);
      fs.writeFileSync(full, html);
    }
  }
}
walk(root);
fs.writeFileSync(path.join(root, 'robots.txt'), 'User-agent: *\nDisallow: /\n');
console.log(`GitHub Pages preview base set to ${base}.`);
