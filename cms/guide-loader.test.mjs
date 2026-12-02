import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { loadCmsGuides } from '../src/cms-guides.mjs';

const record = (overrides = {}) => ({
  id: 'guide-1', slug: 'published-guide', status: 'published', title: 'Published guide',
  description: 'A description', body: '## First section\n\nFirst paragraph.\nContinued sentence.\n\nSecond paragraph.\n- Item one\n- Item two',
  related: [], ...overrides
});

 test('loads only published CMS guides and retains paragraph and list structure', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'chestnut-cms-'));
  try {
    fs.writeFileSync(path.join(dir, 'a.json'), JSON.stringify(record()));
    fs.writeFileSync(path.join(dir, 'b.json'), JSON.stringify(record({ id: 'draft', slug: 'draft-guide', status: 'draft' })));
    fs.writeFileSync(path.join(dir, 'c.json'), JSON.stringify(record({ id: 'archived', slug: 'archived-guide', status: 'archived' })));
    const guides = loadCmsGuides(dir);
    assert.equal(guides.length, 1);
    assert.equal(guides[0].path, '/insurance-guides/published-guide/');
    assert.deepEqual(guides[0].sections, [
      { h: 'First section', p: ['First paragraph. Continued sentence.', 'Second paragraph.'], ul: ['Item one', 'Item two'] }
    ]);
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});

test('rejects malformed published slugs', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'chestnut-cms-'));
  try {
    fs.writeFileSync(path.join(dir, 'bad.json'), JSON.stringify(record({ slug: 'Bad Slug' })));
    assert.throws(() => loadCmsGuides(dir), /Invalid CMS guide slug/);
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});


test('preserves CMS updatedAt for article modified-date metadata', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'chestnut-cms-'));
  try {
    const updatedAt = '2026-11-30T12:00:00.000Z';
    fs.writeFileSync(path.join(dir, 'a.json'), JSON.stringify(record({ updatedAt, publishedAt: '2026-11-01T12:00:00.000Z' })));
    const [loaded] = loadCmsGuides(dir);
    assert.equal(loaded.updatedAt, updatedAt);
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});
