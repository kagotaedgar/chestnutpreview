import test from 'node:test';
import assert from 'node:assert/strict';
import worker, { validGuide, publishedSlugChangeError } from './src/index.js';

const guide = () => ({
  id: 'guide-one',
  slug: 'guide-one',
  status: 'draft',
  title: 'A valid guide title',
  h1: 'A valid heading',
  description: 'This description is comfortably longer than fifty characters for validation.',
  body: 'Guide body.',
  createdAt: '2026-12-02T10:00:00.000Z',
  updatedAt: '2026-12-02T10:00:00.000Z'
});

test('accepts a valid guide and supported optional metadata', () => {
  const value = guide();
  value.canonicalUrl = 'https://chestnut.co.ke/insurance-guides/guide-one/';
  value.ogImage = 'https://chestnut.co.ke/images/guide.png';
  value.publishedAt = '2026-12-02T10:00:00.000Z';
  assert.equal(validGuide(value), true);
});

test('rejects unknown fields, invalid URLs, and malformed dates', () => {
  assert.equal(validGuide({ ...guide(), unexpected: true }), false);
  assert.equal(validGuide({ ...guide(), canonicalUrl: 'javascript:alert(1)' }), false);
  assert.equal(validGuide({ ...guide(), publishedAt: 'not-a-date' }), false);
});

test('rejects invalid statuses, slugs, and overlong bodies', () => {
  assert.equal(validGuide({ ...guide(), status: 'live' }), false);
  assert.equal(validGuide({ ...guide(), slug: 'Bad Slug' }), false);
  assert.equal(validGuide({ ...guide(), body: 'x'.repeat(200001) }), false);
});

test('rejects requests from an unapproved browser origin before authentication', async () => {
  const request = new Request('https://cms.example/api/guides', {
    headers: { Origin: 'https://evil.example' }
  });
  const response = await worker.fetch(request, { CMS_ALLOWED_ORIGIN: 'https://chestnut.co.ke' });
  assert.equal(response.status, 403);
});

test('requires Cloudflare Access authentication for API requests', async () => {
  const request = new Request('https://cms.example/api/guides', {
    headers: { Origin: 'https://chestnut.co.ke' }
  });
  const response = await worker.fetch(request, { CMS_ALLOWED_ORIGIN: 'https://chestnut.co.ke' });
  assert.equal(response.status, 401);
});

test('rejects unauthenticated guide writes before attempting GitHub access', async () => {
  const request = new Request('https://cms.example/api/guides/guide-one', {
    method: 'PUT',
    headers: { Origin: 'https://chestnut.co.ke', 'content-type': 'application/json' },
    body: JSON.stringify(guide())
  });
  const response = await worker.fetch(request, {
    CMS_ALLOWED_ORIGIN: 'https://chestnut.co.ke',
    GITHUB_OWNER: 'kagotaedgar',
    GITHUB_REPO: 'chestnutpreview'
  });
  assert.equal(response.status, 401);
  assert.deepEqual(await response.json(), { error: 'Authentication required' });
});

test('allows CORS preflight only with the configured origin header', async () => {
  const request = new Request('https://cms.example/api/guides', {
    method: 'OPTIONS',
    headers: { Origin: 'https://chestnut.co.ke' }
  });
  const response = await worker.fetch(request, { CMS_ALLOWED_ORIGIN: 'https://chestnut.co.ke' });
  assert.equal(response.status, 204);
  assert.equal(response.headers.get('access-control-allow-origin'), 'https://chestnut.co.ke');
});


test('rejects protocol-relative and backslash paths in guide relationships', () => {
  assert.equal(validGuide({ ...guide(), parent: '//external.example/path' }), false);
  assert.equal(validGuide({ ...guide(), parent: '/\\\\external.example/path' }), false);
  assert.equal(validGuide({ ...guide(), related: ['//external.example/path'] }), false);
});


test('locks public slugs for published and archived guides, including publication history', () => {
  assert.equal(publishedSlugChangeError({ status: 'published', slug: 'old-url' }, { slug: 'new-url' }), true);
  assert.equal(publishedSlugChangeError({ status: 'archived', slug: 'old-url' }, { slug: 'new-url' }), true);
  assert.equal(publishedSlugChangeError({ status: 'draft', slug: 'old-url', publishedAt: '2026-12-02T10:00:00.000Z' }, { slug: 'new-url' }), true);
  assert.equal(publishedSlugChangeError({ status: 'draft', slug: 'old-url' }, { slug: 'new-url' }), false);
  assert.equal(publishedSlugChangeError({ status: 'published', slug: 'same-url' }, { slug: 'same-url' }), false);
  assert.equal(publishedSlugChangeError(null, { slug: 'new-url' }), false);
});
