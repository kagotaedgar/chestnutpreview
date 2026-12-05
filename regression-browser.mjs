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
  await page.addInitScript(() => { window.__chestnutEvents = []; window.gtag = function(){ window.__chestnutEvents.push(Array.from(arguments)); }; });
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
  if (mobileOverflow.length) {
    await page.setViewportSize({ width: 768, height: 850 });
    await page.goto(siteBase + '/', { waitUntil: 'domcontentloaded' });
    const offenders = await page.evaluate(() => Array.from(document.querySelectorAll('body *')).map(el => {
      const r = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      return { tag: el.tagName, cls: typeof el.className === 'string' ? el.className : '', id: el.id, left: Math.round(r.left), right: Math.round(r.right), width: Math.round(r.width), overflow: cs.overflowX };
    }).filter(x => x.right > 769 || x.left < -1).sort((a,b) => b.right-a.right).slice(0,25));
    console.log('HORIZONTAL_OVERFLOW_OFFENDERS', JSON.stringify(offenders));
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
  // Use the full site header for destination coverage (the calculator intentionally has a reduced menu).
  await page.goto(siteBase + '/', { waitUntil: 'domcontentloaded' });
  await page.setViewportSize({ width: 390, height: 844 });

  // Mobile navigation groups expose the complete registered route inventory as real links.
  const expectedMobileRoutes = ['/motor-insurance-kenya/', '/personal-insurance/', '/business-insurance-kenya/', '/financial-products/', '/insurance-advisory-services/', '/insurance-guides/', '/about/', '/contact-us/'];
  const navLinks = mobileMenu.locator('a');
  assert.ok(await navLinks.count() >= 50, 'mobile navigation should retain the registered page links');
  const renderedMobileHrefs = await mobileMenu.locator('a').evaluateAll(links => links.map(link => ({ href: link.getAttribute('href'), text: link.textContent.trim() })));
  console.log('MOBILE_NAV_RENDERED_LINKS', JSON.stringify({ page: page.url(), base: await page.locator('base').getAttribute('href'), links: renderedMobileHrefs }));
  for (const route of expectedMobileRoutes) {
    const linkIndex = await mobileMenu.locator('a').evaluateAll((links, expectedRoute) => {
      // The preview build intentionally emits relative hrefs under a <base> element.
      // Compare the authored route path directly; URL resolution here can vary with
      // the test server's base URL and is not needed to test link inventory.
      const normalize = (href) => {
        const path = String(href || '').split(/[?#]/, 1)[0];
        return '/' + path.replace(/^\/+/, '');
      };
      return links.findIndex(link => normalize(link.getAttribute('href')) === expectedRoute);
    }, route);
    assert.notEqual(linkIndex, -1, 'mobile navigation should include ' + route);
    const link = mobileMenu.locator('a').nth(linkIndex);
    await menuButton.click();
    await link.click();
    await page.waitForLoadState('domcontentloaded');
    assert.equal((new URL(page.url()).pathname.startsWith('/chestnutpreview/') ? new URL(page.url()).pathname.slice('/chestnutpreview'.length) : new URL(page.url()).pathname), route, 'mobile menu link should route correctly');
    assert.equal(await page.locator('#mobile-menu').isVisible(), false, 'menu should close after navigation');
    await page.goto(siteBase + '/contact-us/', { waitUntil: 'domcontentloaded' });
  }

  // Sticky mobile actions should be present, correctly linked and usable.
  const quoteAction = page.locator('.mobile-bar a').filter({ hasText: 'Get a quote' });
  const whatsappAction = page.locator('.mobile-bar a').filter({ hasText: 'WhatsApp' });
  const quotePath = new URL(await quoteAction.getAttribute('href'), page.url()).pathname.replace('/chestnutpreview', '');
  assert.equal(quotePath.endsWith('/') ? quotePath : quotePath + '/', '/contact-us/get-a-quote/', 'sticky quote action should link to quote page');
  assert.match(await whatsappAction.getAttribute('href'), /^https:\/\/wa\.me\/254721233951/, 'sticky WhatsApp action should use Chestnut contact');
  await quoteAction.click();
  assert.equal(new URL(page.url()).pathname.replace('/chestnutpreview', ''), '/get-a-quote/', 'sticky quote action should navigate to quote form');
  await page.goto(siteBase + '/get-a-quote/', { waitUntil: 'domcontentloaded' });

  // Form validation should provide accessible errors and not launch email with incomplete data.
  const quoteForm = page.locator('form[data-chestnut-form="quote"]');
  await quoteForm.locator('button[type="submit"]').click();
  assert.match(await quoteForm.locator('.form-status').innerText(), /check the highlighted fields/i, 'quote form should show validation feedback');
  assert.equal(await quoteForm.locator('#name').getAttribute('aria-invalid'), 'true', 'required fields should be marked invalid');
  const validationEvents = await page.evaluate(() => window.__chestnutEvents.filter(e => e[0] === 'event' && e[1] === 'form_validation_error'));
  assert.ok(validationEvents.some(e => e[2].form === 'quote' && e[2].field === 'name'), 'invalid form should track form and field without collecting field values');
  const submitAttempts = await page.evaluate(() => window.__chestnutEvents.filter(e => e[0] === 'event' && e[1] === 'form_submit_attempt'));
  assert.ok(submitAttempts.some(e => e[2].form === 'quote'), 'form submission attempt should be tracked');
  await quoteForm.locator('#name').fill('Test User');
  await quoteForm.locator('#phone').fill('0712345678');
  await quoteForm.locator('#email').fill('test@example.com');
  await quoteForm.locator('#cover').selectOption('/motor-insurance-kenya/private-car/');
  await quoteForm.locator('input[name="consent"]').check();
  await quoteForm.locator('button[type="submit"]').click();
  assert.match(await quoteForm.locator('.form-status').innerText(), /email app should now open|not connected/i, 'valid quote form should provide clear delivery status');
  const emailOpenEvents = await page.evaluate(() => window.__chestnutEvents.filter(e => e[0] === 'event' && e[1] === 'form_email_open'));
  assert.ok(emailOpenEvents.some(e => e[2].form === 'quote'), 'mailto fallback should be tracked as email-app opening, not as confirmed submission');

  // Conversion tracking should capture first form engagement and key CTA intent.
  await page.goto(siteBase + '/contact-us/', { waitUntil: 'domcontentloaded' });
  await page.locator('#name').focus();
  const formStartEvents = await page.evaluate(() => window.__chestnutEvents.filter(e => e[0] === 'event' && e[1] === 'form_start'));
  assert.equal(formStartEvents.length, 1, 'first enquiry-form interaction should track one form_start event');
  assert.equal(formStartEvents[0][2].form, 'contact', 'form_start should identify the contact form');
  await page.evaluate(() => {
    const testLink = document.createElement('a');
    testLink.href = '/insurance-portfolio-review/';
    testLink.textContent = 'Test insurance review CTA';
    document.body.appendChild(testLink);
  });
  await page.locator('a[href="/insurance-portfolio-review/"]').last().evaluate(link => link.addEventListener('click', event => event.preventDefault(), { once: true }));
  await page.locator('a[href="/insurance-portfolio-review/"]').last().click();
  const ctaEvents = await page.evaluate(() => window.__chestnutEvents.filter(e => e[0] === 'event' && e[1] === 'cta_click'));
  assert.ok(ctaEvents.some(e => e[2].cta_type === 'insurance_review'), 'insurance review CTA should track conversion intent');
  await page.goto(siteBase + '/contact-us/', { waitUntil: 'domcontentloaded' });

  // Contact form validation and successful prefilled-email feedback.
  await page.goto(siteBase + '/contact-us/', { waitUntil: 'domcontentloaded' });
  const contactForm = page.locator('form[data-chestnut-form="contact"]');
  await contactForm.locator('button[type="submit"]').click();
  assert.match(await contactForm.locator('.form-status').innerText(), /check the highlighted fields/i, 'contact form should show validation feedback');
  await contactForm.locator('#name').fill('Test User');
  await contactForm.locator('#email').fill('test@example.com');
  await contactForm.locator('#message').fill('Regression test enquiry');
  await contactForm.locator('input[name="consent"]').check();
  await contactForm.locator('button[type="submit"]').click();
  assert.match(await contactForm.locator('.form-status').innerText(), /email app should now open|not connected/i, 'valid contact form should explain email delivery');
  const contactEmailEvents = await page.evaluate(() => window.__chestnutEvents.filter(e => e[0] === 'event' && e[1] === 'form_email_open'));
  assert.ok(contactEmailEvents.some(e => e[2].form === 'contact'), 'contact mailto fallback should emit email_open event');

  await page.setViewportSize({ width: 1365, height: 900 });

  // Mobile motor calculator interaction at phone width.
  await page.goto(base, { waitUntil: 'networkidle' });
  await page.setViewportSize({ width: 390, height: 844 });
  assert.equal(await page.locator('#mc-form').count(), 1, 'calculator should load on mobile');
  const mobileCalcControls = await page.locator('#make, #year, #si, .mc-submit').evaluateAll(els => els.map(el => {
    const r = el.getBoundingClientRect();
    return { left: r.left, right: r.right, width: r.width, height: r.height };
  }));
  assert.ok(mobileCalcControls.every(r => r.left >= -1 && r.right <= 391 && r.height >= 32), 'calculator controls should fit within phone viewport and remain usable');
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

  // Required customer details must be supplied before calculating.
  await page.locator('#mc-customer-name').fill('Regression Test');
  await page.locator('#mc-customer-email').fill('regression@example.com');
  await page.locator('#mc-customer-mobile').fill('0712345678');

  // Comprehensive calculation must return insurer estimates.
  await page.locator('#si').fill('2500000');
  await page.locator('#mc-form button[type="submit"]').click({ force: true });
  await page.locator('.mc-results .mc-q').first().waitFor({ state: 'visible', timeout: 10000 });
  assert.ok(await page.locator('.mc-results .mc-q').count() > 0, 'calculation should produce insurer results');
  assert.match(await page.locator('#mc-results').innerText(), /KES/i, 'results should display KES premiums');

  // Cover switching must still hide/show the correct controls.
  await page.locator('label.mc-tile').filter({ hasText: 'Third Party' }).click();
  assert.equal(await page.locator('#value-field').isHidden(), true, 'value field should hide for Third Party');
  await page.locator('label.mc-tile').filter({ hasText: 'Comprehensive' }).click();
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
