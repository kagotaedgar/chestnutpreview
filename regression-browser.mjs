/**
 * Phase 1 browser regression smoke tests for Chestnut's motor calculator.
 * Run after build.mjs and github-preview.mjs with Playwright/Chromium installed.
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { chromium } from 'playwright';

const DIST = path.resolve('dist');
const PORT = 0;
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
};

const server = http.createServer((req, res) => {
  try {
    let urlPath = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    urlPath = urlPath.replace(/^\/chestnutpreview(?=\/|$)/, '') || '/';
    let target = path.resolve(DIST, '.' + urlPath);
    if (!target.startsWith(DIST + path.sep) && target !== DIST) {
      res.writeHead(403).end('Forbidden');
      return;
    }
    if (fs.existsSync(target) && fs.statSync(target).isDirectory()) target = path.join(target, 'index.html');
    if (!fs.existsSync(target) || !fs.statSync(target).isFile()) {
      res.writeHead(404).end('Not found');
      return;
    }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(target)] || 'application/octet-stream' });
    fs.createReadStream(target).pipe(res);
  } catch {
    res.writeHead(400).end('Bad request');
  }
});

const browser = await chromium.launch({ headless: true });
let failed = false;
try {
  await new Promise(resolve => server.listen(PORT, '127.0.0.1', resolve));
  const address = server.address();
  const page = await browser.newPage({ viewport: { width: 1365, height: 900 } });
  page.on('pageerror', error => { failed = true; console.error('Browser page error:', error.message); });
  const base = `http://127.0.0.1:${address.port}/chestnutpreview/motor-insurance-calculator/`;

  const siteBase = `http://127.0.0.1:${address.port}/chestnutpreview`;
  // Audit visible form controls on key enquiry pages for programmatic labels.
  for (const route of ['/get-a-quote/', '/contact-us/']) {
    await page.goto(siteBase + route, { waitUntil: 'domcontentloaded' });
    const unlabeled = await page.locator('input:not([type="hidden"]), select, textarea').evaluateAll(els => els.filter(el => {
      if (el.closest('[hidden], [aria-hidden="true"], .hp')) return false;
      const style = getComputedStyle(el);
      if (style.display === 'none' || style.visibility === 'hidden') return false;
      return !(el.labels && el.labels.length) && !el.getAttribute('aria-label') && !el.getAttribute('aria-labelledby');
    }).map(el => el.id || el.name || el.tagName));
    assert.deepEqual(unlabeled, [], `visible form controls on ${route} should have accessible labels`);
  }

  // Mobile viewport overflow audit across every generated page.
  const htmlRoutes = [];
  function collectHtml(dir, rel = '') {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.isDirectory()) collectHtml(path.join(dir, entry.name), rel + entry.name + '/');
      else if (entry.name === 'index.html') htmlRoutes.push('/' + rel);
    }
  }
  collectHtml(DIST);
  const mobileOverflow = [];
  for (const width of [320, 390, 768]) {
    await page.setViewportSize({ width, height: 850 });
    for (const route of htmlRoutes) {
      await page.goto(siteBase + route, { waitUntil: 'domcontentloaded' });
      const metrics = await page.evaluate(() => ({
        viewport: document.documentElement.clientWidth,
        scroll: document.documentElement.scrollWidth,
        body: document.body.scrollWidth
      }));
      if (metrics.scroll > metrics.viewport + 1 || metrics.body > metrics.viewport + 1) {
        mobileOverflow.push({ width, route, ...metrics });
      }
    }
  }
  assert.deepEqual(mobileOverflow, [], 'pages should not have horizontal overflow at mobile/tablet widths');

  await page.goto(base, { waitUntil: 'networkidle' });
  assert.equal(await page.locator('.skip[href="#main"]').count(), 1, 'calculator should include a skip-to-content link');
  await page.keyboard.press('Tab');
  assert.equal(await page.evaluate(() => document.activeElement.classList.contains('skip')), true, 'skip link should be first keyboard focus target');

  // Mobile navigation must expose state and support Escape dismissal with focus return.
  await page.setViewportSize({ width: 390, height: 844 });
  const menuButton = page.locator('.menu-btn');
  const mobileMenu = page.locator('#mobile-menu');
  const menuButtonHeight = await menuButton.evaluate(el => el.getBoundingClientRect().height);
  assert.ok(menuButtonHeight >= 44, 'mobile menu button should meet minimum touch target height');
  const mobileBarTargets = await page.locator('.mobile-bar .btn').evaluateAll(els => els.map(el => el.getBoundingClientRect().height));
  assert.ok(mobileBarTargets.every(height => height >= 44), 'mobile sticky action buttons should meet minimum touch target height');
  await menuButton.click();
  assert.equal(await menuButton.getAttribute('aria-expanded'), 'true', 'mobile menu should expose expanded state');
  assert.equal(await mobileMenu.isVisible(), true, 'mobile menu should open');
  await mobileMenu.locator('a').first().focus();
  await page.keyboard.press('Escape');
  assert.equal(await mobileMenu.isVisible(), false, 'Escape should close mobile menu');
  assert.equal(await menuButton.getAttribute('aria-expanded'), 'false', 'mobile menu expanded state should reset');
  assert.equal(await page.evaluate(() => document.activeElement.classList.contains('menu-btn')), true, 'focus should return to menu button after Escape');
  await page.setViewportSize({ width: 1365, height: 900 });

  assert.equal(await page.locator('#mc-form').count(), 1, 'calculator form should load');
  assert.ok(await page.locator('#year option').count() > 40, 'year selector should be populated');
  assert.ok(await page.locator('#make').getAttribute('role') === 'combobox', 'make field should retain accessible combobox role');

  // Vehicle make search/selection: verifies the catalogue fetch and custom dropdown.
  await page.locator('#make').fill('Toyota');
  const makeOption = page.getByRole('option', { name: 'Toyota', exact: true });
  await makeOption.waitFor({ state: 'visible', timeout: 10000 });
  await page.locator('#make').press('ArrowDown');
  await page.locator('#make').press('Enter');
  assert.equal(await page.locator('#make').inputValue(), 'Toyota', 'make selection should populate input');

  // Year selector should remain usable and contain the selected value.
  await page.locator('#year').selectOption('2018');
  assert.equal(await page.locator('#year').inputValue(), '2018', 'year selector should accept a year');

  // Comprehensive calculation must return insurer estimates.
  await page.locator('#si').fill('2500000');
  await page.locator('.mc-submit').click({ force: true });
  await page.locator('.mc-results .mc-q').first().waitFor({ state: 'visible', timeout: 10000 });
  assert.ok(await page.locator('.mc-results .mc-q').count() > 0, 'calculation should produce insurer results');
  assert.match(await page.locator('#mc-results').innerText(), /KES/i, 'results should display KES premiums');

  // Cover switching must still hide/show the correct controls.
  await page.locator('input[name="cover"][value="tp"]').check({ force: true });
  assert.equal(await page.locator('#value-field').isHidden(), true, 'value field should hide for Third Party');
  await page.locator('input[name="cover"][value="comp"]').check({ force: true });
  assert.equal(await page.locator('#value-field').isVisible(), true, 'value field should return for Comprehensive');

  // Info explainers retain click interaction and accessible expanded state.
  const info = page.locator('.mc-info').first();
  await info.click({ force: true });
  assert.equal(await info.getAttribute('aria-expanded'), 'true', 'info button should expand its explainer');
  assert.equal(await info.locator('xpath=following-sibling::*[1]').isVisible(), true, 'explainer should be visible');

  assert.equal(failed, false, 'no uncaught browser errors should occur');
  console.log('PASS: calculator load, vehicle make search, year selection, comprehensive calculation, cover toggling, and info explainer.');
} catch (error) {
  failed = true;
  console.error(error);
} finally {
  await browser.close();
  await new Promise(resolve => server.close(resolve));
}
if (failed) process.exit(1);
