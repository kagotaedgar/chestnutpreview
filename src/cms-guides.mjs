// Published CMS guides are layered over the legacy guide catalogue at build time.
// Draft and archived records are intentionally excluded from public output.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { guides as legacyGuides } from './guides.mjs';

const moduleDir = path.dirname(fileURLToPath(import.meta.url));
const defaultContentDir = path.resolve(moduleDir, '../content/guides');

function markdownSections(markdown) {
  const sections = [];
  let current = { h: '', p: [], ul: [] };
  let paragraph = [];
  const flushParagraph = () => {
    if (paragraph.length) current.p.push(paragraph.join(' '));
    paragraph = [];
  };
  const flush = () => {
    flushParagraph();
    if (current.h || current.p.length || current.ul.length) sections.push(current);
    current = { h: '', p: [], ul: [] };
  };
  for (const line of String(markdown || '').split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed) { flushParagraph(); continue; }
    if (/^#{1,2}\s+/.test(trimmed)) {
      flush();
      current.h = trimmed.replace(/^#{1,2}\s+/, '');
    } else if (/^[-*]\s+/.test(trimmed)) {
      flushParagraph();
      current.ul.push(trimmed.replace(/^[-*]\s+/, ''));
    } else {
      if (current.ul.length) flush();
      paragraph.push(trimmed);
    }
  }
  flush();
  return sections;
}

export function loadCmsGuides(contentDir = defaultContentDir) {
  if (!fs.existsSync(contentDir)) return [];
  return fs.readdirSync(contentDir).filter((name) => name.endsWith('.json')).sort().map((name) => {
    const record = JSON.parse(fs.readFileSync(path.join(contentDir, name), 'utf8'));
    if (record.status !== 'published') return null;
    if (!record.slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(record.slug)) throw new Error(`Invalid CMS guide slug in ${name}`);
    return {
      path: `/insurance-guides/${record.slug}/`,
      parent: record.parent || '/insurance-guides/',
      category: record.category || 'Guides',
      title: record.title,
      h1: record.h1 || record.title,
      desc: record.description,
      answer: record.excerpt || '',
      sections: markdownSections(record.body),
      related: Array.isArray(record.related) ? record.related : [],
      cms: true,
      publishedAt: record.publishedAt || record.createdAt,
      updatedAt: record.updatedAt || record.publishedAt || record.createdAt
    };
  }).filter(Boolean);
}

const cmsGuides = loadCmsGuides();
const legacyPaths = new Set(legacyGuides.map((guide) => guide.path));
for (const guide of cmsGuides) {
  if (legacyPaths.has(guide.path)) throw new Error(`CMS guide duplicates existing guide path: ${guide.path}`);
}
export const guides = [...cmsGuides, ...legacyGuides];
