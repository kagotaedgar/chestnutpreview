// Business Insurance landing page body (classes prefixed bz-).
// Called from build.mjs. All wording is reused from the existing page; nothing new is claimed.
const IMG = '/images/website-generated/';

const COVER = [
  { title: 'Property and assets', tone: 'light', intro: 'Buildings, stock, equipment and the income your business relies on.', links: ['/business-property-insurance/', '/business-property-insurance/fire/', '/business-property-insurance/burglary/', '/business-property-insurance/business-interruption/'] },
  { title: 'People and employee benefits', tone: 'mint', intro: 'Cover for employees and benefits you provide to your team.', links: ['/wiba-insurance-kenya/', '/employers-liability-insurance-kenya/', '/medical-insurance-kenya/group/', '/group-life-insurance-kenya/'] },
  { title: 'Liability and professional risk', tone: 'blush', intro: 'Claims involving customers, third parties, professional services or management.', links: ['/public-liability-insurance-kenya/', '/professional-indemnity-insurance-kenya/', '/directors-officers-insurance-kenya/', '/cyber-insurance-kenya/'] },
  { title: 'Operations, transit and projects', tone: 'dark', intro: 'Goods in transit, vehicles, equipment and construction projects.', links: ['/marine-insurance-kenya/', '/goods-in-transit-insurance-kenya/', '/motor-insurance-kenya/commercial-fleet/', '/engineering-insurance-kenya/', '/contractors-all-risks-insurance-kenya/', '/contractors-plant-machinery-insurance-kenya/'] }
];

const SECTORS = [
  ['Retail, wholesale and distribution', 'Stock, premises, customer liability, money, deliveries and employee risks.', 'sme.webp', ''],
  ['Hospitality, restaurants and accommodation', 'Property, interruption, guest liability, staff and day-to-day operations.', 'biz-hotel.webp', '/insurance-for-hotels-kenya/'],
  ['Contractors and project businesses', 'Contract works, plant, third-party liability, WIBA and tender requirements.', 'for-projects-and-engineering.avif', '/insurance-for-contractors-kenya/'],
  ['Professional and service businesses', 'Professional indemnity, cyber, office assets, employee benefits and liability.', 'professional.webp', ''],
  ['Manufacturing, workshops and logistics', 'Machinery, property, interruption, transit, fleet and workforce risks.', 'biz-factory.webp', ''],
  ['Schools, clinics and organisations', 'Property, liability, employees, specialist equipment and service-related exposures.', 'for-your-employees.avif', '/insurance-for-schools-kenya/']
];

const STEPS = [
  ['Understand your business', 'We discuss your operations, assets, people, locations and insurance requirements.'],
  ['Compare suitable options', 'We seek terms where appropriate and explain differences in cover, limits, exclusions, excesses and price.'],
  ['Support beyond placement', 'We help with onboarding, policy changes, renewals and claims follow-up.']
];

const POINTS = [
  ['Values that have changed', 'Stock, equipment and buildings may be insured at values that no longer reflect replacement costs.'],
  ['Cover that doesn\u2019t connect', 'One policy may protect property while another addresses liability, leaving gaps between the two.'],
  ['Requirements you need to meet', 'Clients, tenders, landlords and lenders may require specific cover or limits.']
];

export function businessBody({ p, trail, registry, esc, crumbsHtml, ctaBand }) {
  const quote = '/get-a-quote/?cover=%2Fbusiness-insurance-kenya%2F';
  const head = (eyebrow, title, text) => `<div class="bz-head"><div><p class="eyebrow">${eyebrow}</p><h2>${title}</h2></div><p>${text}</p></div>`;
  const pills = (links) => links.filter((x) => registry.has(x)).map((x) => `<li><a href="${x}">${esc(registry.get(x).label)}<span aria-hidden="true"> \u2197</span></a></li>`).join('');
  const checks = (p.info || []).map((t) => `<li><span class="bz-check" aria-hidden="true"><svg viewBox="0 0 16 16" focusable="false"><path d="M3.2 8.2 6.4 11l6.3-6.1"/></svg></span><span>${esc(t)}</span></li>`).join('');
  const faqs = (p.faqs || []).map(([q, a], i) => `<details${i === 0 ? ' open' : ''}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('');
  const related = (p.related || []).filter((x) => registry.has(x)).map((x) => `<a href="${x}">${esc(registry.get(x).label)} <span aria-hidden="true">\u2192</span></a>`).join('');
  const sector = ([t, d, img, url], i) => {
    const inner = `<img src="${IMG}${img}" alt="" width="720" height="540" loading="lazy" decoding="async"><span class="bz-sector-shade"></span><span class="bz-sector-text"><span class="bz-sector-no">0${i + 1}</span><h3>${esc(t)}${url ? ' <span aria-hidden="true">\u2197</span>' : ''}</h3><p>${esc(d)}</p></span>`;
    return url ? `<a class="bz-sector" href="${url}">${inner}</a>` : `<div class="bz-sector">${inner}</div>`;
  };
  return `<div class="bz">
<section class="bz-hero"><div class="wrap">
  ${crumbsHtml(trail)}
  <div class="bz-hero-grid">
    <div class="bz-hero-copy">
      <p class="eyebrow">Business insurance \u00B7 Kenya</p>
      <h1>${esc(p.h1)}</h1>
      <p class="bz-hero-lead">Your business has its own risks. We help you identify what needs protecting, compare suitable insurance options and understand the cover before you decide.</p>
      <div class="bz-hero-actions"><a class="btn btn-primary" href="${quote}">Request business insurance options</a><a class="bz-wa" href="https://wa.me/254721233951?text=Hello%20Chestnut%2C%20I%20would%20like%20to%20discuss%20business%20insurance." rel="noopener">Talk to us on WhatsApp <span aria-hidden="true">\u2197</span></a></div>
      <p class="bz-hero-note">For SMEs, employers, organisations and corporate businesses.</p>
    </div>
    <figure class="bz-hero-media"><img src="${IMG}biz-hero.webp" alt="A shop owner standing in his stocked store" width="900" height="533" loading="eager" fetchpriority="high"><figcaption class="bz-hero-card"><span>CHESTNUT</span>Insurance advice built around the business you run.</figcaption></figure>
  </div>
</div></section>
<nav class="bz-jump" aria-label="Business insurance sections"><div class="wrap"><span class="bz-jump-label">Jump to</span>${COVER.map((g, i) => `<a href="#bz-cover-${i + 1}">${esc(g.title)}</a>`).join('')}</div></nav>
<section class="section bz-cover"><div class="wrap">
  ${head('Explore business cover', 'What does your business need to protect?', 'Start with the assets, people, responsibilities and operations that matter to your business. These are the main areas we can help you review.')}
  <div class="bz-cover-grid">${COVER.map((g, i) => `<article id="bz-cover-${i + 1}" class="bz-card bz-${g.tone}"><div class="bz-card-top"><span class="bz-badge">${i + 1}</span><h3>${esc(g.title)}</h3></div><p>${esc(g.intro)}</p><ul class="bz-pills">${pills(g.links)}</ul></article>`).join('')}</div>
</div></section>
<section class="section bz-sectors"><div class="wrap">
  ${head('Industry and operations', 'Insurance for different types of businesses', 'Two businesses can own similar assets but face different risks. We consider how you work, who you serve and the contracts you need to meet.')}
  <div class="bz-sector-grid">${SECTORS.map(sector).join('')}</div>
  <p class="bz-more"><a class="btn btn-ghost" href="/insurance-by-industry/">Explore insurance by industry</a></p>
</div></section>
<section class="section bz-review"><div class="wrap bz-review-grid">
  <div><p class="eyebrow">Insurance review</p><h2>Small gaps can become expensive problems.</h2><p>Insurance is worth reviewing when your business changes, or when the values, terms and requirements in your existing policies may no longer match your operations.</p><a class="btn btn-primary" href="/insurance-portfolio-review/">Review your existing cover</a></div>
  <div class="bz-points">${POINTS.map(([a, b]) => `<article><h3>${esc(a)}</h3><p>${esc(b)}</p></article>`).join('')}</div>
</div></section>
<section class="section bz-process"><div class="wrap">
  ${head('How we work', 'From business details to clear options', 'You remain in control. We help you understand the risk, approach suitable insurers and make an informed decision.')}
  <ol class="bz-steps">${STEPS.map(([a, b], i) => `<li><span class="bz-step-no">0${i + 1}</span><h3>${esc(a)}</h3><p>${esc(b)}</p></li>`).join('')}</ol>
</div></section>
<section class="section bz-quote"><div class="wrap bz-quote-grid">
  <div><p class="eyebrow">Getting started</p><h2>What helps us prepare a quote?</h2><p>Share what you know. If anything is missing, we can guide you through the next steps.</p></div>
  <div class="bz-quote-card"><ul class="bz-checks">${checks}</ul><a class="btn btn-primary" href="${quote}">Start a business enquiry <span aria-hidden="true">\u2192</span></a></div>
</div></section>
<section class="section bz-faq"><div class="wrap bz-faq-grid">
  <div><p class="eyebrow">Common questions</p><h2>Business insurance FAQs</h2><p>Understand the basics before you decide what to arrange.</p></div>
  <div class="bz-faq-list">${faqs}</div>
</div></section>
<section class="section bz-related"><div class="wrap">
  ${head('Further help', 'Explore related cover and advice', 'Visit a specific cover page or speak to us if you need help identifying the right starting point.')}
  <div class="bz-related-pills">${related}</div>
  <p class="bz-related-cta"><a class="btn btn-primary" href="/get-a-quote/">Request business insurance options</a><a class="bz-text-link" href="/insurance-advisory-services/">Explore advisory services <span aria-hidden="true">\u2192</span></a></p>
</div></section>
</div>
${ctaBand('Let\u2019s review what your business needs to protect.', 'Tell us about your business and the cover you need. We will help you identify the next step and explain your options.')}`;
}
