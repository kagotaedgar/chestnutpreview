// Chestnut static site build. Zero dependencies. Run: node build.mjs  ->  ./dist
import fs from 'node:fs';
import path from 'node:path';
import { site, hasContact } from './src/config.mjs';
import { business } from './src/products-business.mjs';
import { personal, financial } from './src/products-personal.mjs';
import { guides } from './src/cms-guides.mjs';
import { industries } from './src/industries.mjs';
import { specialBusiness } from './src/special-business.mjs';
import { legacy } from './src/redirects.mjs';
import { businessBody } from './src/business-page.mjs';
import {
  esc, abs, registry, layout, crumbTrail, crumbsHtml, crumbsSchema, faqHtml, faqSchema, ul, indexList,
  ctaBand, field, formShell, contactButtons, waLink, telLink, mailLink, consultationLink
} from './src/render.mjs';

const DIST = path.resolve('dist');
const pages = []; // { path, html, noindex }
const warnings = [];
const todo = (t) => `<span class="todo">[${esc(t)}]</span>`;

// ---------------------------------------------------------------- registry
const blurbOf = (lead) => {
  const first = lead.split('. ')[0].replace(/\.$/, '') + '.';
  return first.length > 150 ? first.slice(0, 147).replace(/\s+\S*$/, '') + '...' : first;
};
const add = (path, label, parent, blurb = '') => registry.set(path, { label, parent, blurb });

add('/insurance-solutions/', 'Insurance Solutions', null);
add('/personal-insurance/', 'Personal Insurance', '/insurance-solutions/');
add('/financial-products/', 'Financial Products', null);
add('/insurance-advisory-services/', 'Advisory Services', null);
add('/insurance-guides/', 'Resources', null);
add('/about/', 'About Chestnut', null);
add('/contact-us/', 'Contact', null);
add('/get-a-quote/', 'Get a Quote', null);
add('/privacy/', 'Privacy Notice', null);

const services = [
  {
    path: '/insurance-portfolio-review/', label: 'Insurance Portfolio Review', kind: 'review',
    title: 'Insurance Portfolio Review for Businesses | Chestnut',
    h1: 'Insurance Portfolio Review for Businesses',
    desc: 'Find gaps, overlaps and out-of-date values in your business insurance. Request a portfolio review from Chestnut ahead of renewal.',
    lead: 'A portfolio review compares the insurance you hold with the risks you actually carry. It is most useful 6 to 8 weeks before renewal, when there is still time to change course.',
    does: ['Read your policy schedules and key wording', 'Compare sums insured with realistic replacement values', 'Spot gaps, such as an activity with no liability cover', 'Spot overlaps that add cost without adding protection', 'Check contract and tender insurance requirements against what you hold', 'Prepare a renewal strategy and approach insurers for terms where you ask us to'],
    need: ['Current policy schedules (and wording where available)', 'Renewal dates and premiums paid', 'Asset, stock and payroll summaries', 'Claims record for recent years', 'Contracts that specify insurance'],
    steps: [['Share your documents', 'Send what you have. We tell you what is missing.'], ['We review', 'We map your risks to your covers and list gaps and questions.'], ['We explain', 'You get a clear summary in plain language with recommendations.'], ['You decide', 'We act only on what you instruct, including approaching insurers.']],
    limits: ['A review is advice on information you provide. It does not guarantee lower premiums or claim outcomes.', 'Insurers decide whether to offer terms and on what basis.'],
    faqs: [['Do I need to change my broker or agent to get a review?', 'No. You can ask for a review of your existing programme. If changes are worthwhile, we explain them and you decide.'], ['What does it cost?', 'Please ask us. Any fees or remuneration arrangements will be explained to you before you proceed.']]
  },
  {
    path: '/claims-assistance/', label: 'Claims Assistance', kind: 'claims',
    title: 'Insurance Claims Assistance Kenya | Chestnut',
    h1: 'Insurance Claims Assistance',
    desc: 'Practical help preparing and following up an insurance claim. What to do first, what to document and how Chestnut can support you.',
    lead: 'A claim goes better when the first steps are right. Chestnut helps clients understand their policy, prepare documents and follow up with the insurer. We cannot promise a settlement, which depends on the policy terms and the facts of the loss.',
    does: ['Help you understand what your policy says about your loss', 'Tell you what documents the insurer is likely to ask for', 'Help you prepare and submit a clear claim', 'Follow up with the insurer and keep you informed', 'Explain assessor, repair and settlement steps as they arise'],
    need: ['Policy number and insurer', 'Date, place and description of the incident', 'Photos, police abstract or other evidence where relevant', 'Quotations or invoices for repair or replacement'],
    steps: [['Report to your insurer', 'Notify the insurer as your policy requires, as soon as reasonably possible. Do not wait to contact us first if a deadline applies.'], ['Protect the evidence', 'Take photos, keep damaged items where safe to do so and do not admit liability to others.'], ['Contact Chestnut', 'Tell us what happened. We guide you on documents and next steps.'], ['Submit and follow up', 'We help you file and chase, and explain the insurer\u2019s response.']],
    limits: ['Settlement depends on the policy, its exclusions and conditions, and the insurer\u2019s assessment.', 'We do not guarantee any claim outcome or timeline.', 'In an emergency, contact the relevant emergency services first.'],
    faqs: [['How soon should I report a claim?', 'As soon as reasonably possible. Many policies set time limits for notification. Check your policy and notify the insurer.'], ['Can you help with a claim on a policy I did not buy through Chestnut?', 'Please contact us and tell us what happened. We will explain what help we can offer.']]
  },
  {
    path: '/business-risk-assessment/', label: 'Business Risk Assessment', kind: 'risk',
    title: 'Business Insurance Risk Assessment Kenya | Chestnut',
    h1: 'Business Risk Assessment',
    desc: 'A structured review of your business risks and how insurance and risk controls can address them. Request a business risk assessment.',
    lead: 'Insurance works best when it follows a clear view of your risks. A business risk assessment walks through your operations, assets, people and contracts to identify what can go wrong, how badly, and what to do about it.',
    does: ['Map your operations, premises, people and contracts', 'Identify exposures to property, liability, people, transit and cyber risks', 'Suggest practical risk controls alongside insurance options', 'Prioritise what to insure, what to retain and what to fix', 'Prepare a clear summary you can share with partners or lenders'],
    need: ['A short description of your business and locations', 'Asset and stock summary', 'Employee numbers and roles', 'Existing policies, if any'],
    steps: [['Intake', 'You complete a short form and send basic documents.'], ['Conversation', 'We talk through how the business really runs.'], ['Findings', 'We summarise risks, gaps and options in plain language.'], ['Action plan', 'You choose what to act on, with our help if you want it.']],
    limits: ['A risk assessment is advisory. It is not an engineering survey or a legal opinion.', 'Insurer terms and availability apply to any cover that follows.'],
    faqs: [['Is this only for large companies?', 'No. Small businesses often benefit most because a single loss can hurt more.']]
  },
  {
    path: '/insurance-tender-support/', label: 'Tender and RFQ Support', kind: 'tender',
    title: 'Insurance Tender and RFQ Support Kenya | Chestnut',
    h1: 'Insurance Tender and RFQ Support',
    desc: 'Help meeting insurance requirements in tenders, contracts and RFQs: the right covers, limits and documents. Request tender support.',
    lead: 'Tenders and contracts often set minimum insurance requirements. Missing a certificate or a limit can disqualify a bid. Chestnut helps you work out what is required, arrange suitable cover and prepare the documents.',
    does: ['Read the insurance clauses in the tender or contract', 'Identify the covers, limits and endorsements required', 'Arrange or adjust cover where you instruct us to', 'Help you obtain the certificates and letters you need', 'Flag requirements that need clarification from the procuring entity'],
    need: ['The tender or contract insurance clause', 'Submission deadline', 'Your existing policies, if any'],
    steps: [['Share the requirement', 'Send the insurance section and your deadline.'], ['We interpret', 'We list what is required and what you already hold.'], ['We arrange', 'We obtain quotations and arrange cover as you instruct.'], ['Documents', 'We help you obtain the certificates and evidence for submission.']],
    limits: ['Winning a tender depends on many factors outside insurance.', 'Timelines depend on insurers and on the information provided, so contact us early.'],
    faqs: [['How early should I contact you?', 'As soon as you see the requirement. Some covers take time to arrange.']]
  }
];
services.push(
  {
    path: '/insurance-policy-contract-review/', label: 'Policy and Contract Review', kind: 'generic',
    title: 'Insurance Policy and Contract Review | Chestnut',
    h1: 'Insurance Policy and Contract Review',
    desc: 'Review policy wording, schedules and contractual insurance requirements to identify gaps, conditions and questions before you commit.',
    lead: 'Insurance documents and contract clauses can be difficult to interpret. We help you review what a policy says, what a contract requires and what questions should be resolved before you sign, renew or rely on the cover.',
    does: ['Review policy schedules and key wording against your stated needs', 'Identify limits, exclusions, conditions, warranties and reporting obligations to pay attention to', 'Compare contract or tender insurance clauses with existing cover', 'Prepare a clear list of issues and questions for insurers or the contracting party', 'Explain the practical implications in plain language'],
    need: ['Policy schedule and wording, if available', 'Relevant contract, tender or lease clauses', 'Your business activity and the reason for the review'],
    steps: [['Share documents','Send the policy, contract clause or documents you want reviewed.'],['Review','We identify key terms, gaps, obligations and points needing clarification.'],['Discussion','We explain the findings and possible next steps.'],['Action','If you instruct us, we can help seek clarification or explore alternative cover.']],
    limits: ['This is an insurance review, not a legal opinion. Legal interpretation of a contract should be confirmed with your lawyer.', 'Insurer decisions and cover are subject to underwriting and policy terms.'],
    faqs: [['Can you review a policy I did not arrange?','Yes. Share the documents and tell us what you want to understand. We will confirm the scope of assistance.']]
  },
  {
    path: '/insurance-renewal-management/', label: 'Insurance Renewal Management', kind: 'generic',
    title: 'Insurance Renewal Management Kenya | Chestnut',
    h1: 'Insurance Renewal Management',
    desc: 'Prepare for insurance renewal early, review values and exposures, seek terms and compare options before expiry.',
    lead: 'Renewal should be a review of the business as it is today, not a repeat of last year’s policy. We help organise the process, update information, identify changes and seek renewal terms in good time.',
    does: ['Create a renewal timeline and list the information insurers need', 'Review sums insured, payroll, turnover, activities and locations', 'Identify changes in risk, claims or contractual requirements', 'Seek renewal terms and alternatives where you instruct us', 'Compare premiums, limits, exclusions and conditions', 'Help track outstanding documents and decisions'],
    need: ['Current policy schedules and renewal dates', 'Updated asset, stock, payroll or turnover information as relevant', 'Claims and incident history', 'Changes to business activities, locations or contracts'],
    steps: [['Plan','Start before expiry and identify the covers due.'],['Update','Refresh the information and confirm changes.'],['Market','We seek terms from insurers where instructed and available.'],['Compare and decide','Review options and choose what to renew or change.']],
    limits: ['Renewal terms and availability depend on insurers and the information provided.', 'We cannot guarantee lower premiums or uninterrupted cover if instructions or information arrive late.'],
    faqs: [['When should I start?','Ideally begin several weeks before expiry. Complex risks or tender requirements may need more time.']]
  },
  {
    path: '/insurance-procurement-support/', label: 'Insurance Procurement Support', kind: 'generic',
    title: 'Insurance Procurement Support Kenya | Chestnut',
    h1: 'Insurance Procurement Support',
    desc: 'Support for organisations procuring insurance: prepare requirements, compare insurer quotations and review cover and terms.',
    lead: 'Insurance procurement is more than collecting prices. We help organisations define the requirement, gather quotations, compare the coverage and conditions, and document the decision-making process.',
    does: ['Help develop an insurance schedule or request for quotation', 'Clarify the required covers, limits, extensions and information', 'Coordinate quotation requests with insurers, subject to your instruction', 'Compare responses on coverage, limits, exclusions, excesses and price', 'Highlight differences and questions for the procurement team', 'Support the organisation through selection and placement instructions'],
    need: ['Current programme or draft requirements', 'Procurement timeline and evaluation criteria', 'Asset, payroll, turnover or exposure information relevant to the covers'],
    steps: [['Define','Clarify the organisation’s risk and insurance requirements.'],['Request','Seek quotations from suitable insurers where instructed.'],['Compare','Prepare a structured comparison of terms and pricing.'],['Decide','Support your team with questions and next steps.']],
    limits: ['Insurer participation and quotation availability are not guaranteed.', 'Procurement rules and the organisation’s internal approvals remain the client’s responsibility.'],
    faqs: [['Can you help us compare quotations we already have?','Yes. We can review the quotations and compare the coverage, terms, exclusions, limits and excesses, not just price.']]
  },
  {
    path: '/insurance-programme-management/', label: 'Insurance Programme Management', kind: 'generic',
    title: 'Insurance Programme Management | Chestnut',
    h1: 'Insurance Programme Management',
    desc: 'Help organisations coordinate insurance policies, renewals, documents, changes, reporting and claims support across their programme.',
    lead: 'For organisations with several policies, locations, assets or departments, insurance administration can become fragmented. We help create a clearer view of the programme and coordinate key insurance tasks.',
    does: ['Maintain a consolidated view of policies, insurers, limits and expiry dates', 'Coordinate renewal planning and information collection', 'Help track certificates, endorsements and policy documents', 'Support policy changes as operations or assets change', 'Coordinate claims follow-up and outstanding information', 'Provide periodic programme review and issue tracking'],
    need: ['Policy list and schedules', 'Locations, assets and operating departments', 'Renewal calendar and key contacts', 'Known claims, incidents or outstanding issues'],
    steps: [['Map','Compile the existing policies and key information.'],['Organise','Create a renewal and document-tracking approach.'],['Coordinate','Help manage information, changes and follow-ups.'],['Review','Identify programme issues and actions for the next cycle.']],
    limits: ['Scope and frequency of programme-management support will be agreed with the client.', 'Insurers retain responsibility for issuing policies, endorsements and claim decisions.'],
    faqs: [['Is this only for large organisations?','It can help any organisation with multiple policies or renewals, although the scope should be proportionate to the programme.']]
  },
  {
    path: '/employee-insurance-education/', label: 'Employee Insurance Education', kind: 'generic',
    title: 'Employee Insurance Education and Benefits Awareness | Chestnut',
    h1: 'Employee Insurance Education',
    desc: 'Help employees understand workplace insurance and benefits, what cover provides, how to access it and how claims or notifications work.',
    lead: 'Employee benefits are more useful when people understand them. We can help organisations provide practical education on the insurance benefits they offer, including what is covered, key limits, exclusions, contacts and how to access support.',
    does: ['Explain employee insurance benefits in plain language', 'Provide education on WIBA, group medical, group life and other benefits in scope', 'Clarify how to access care, report an incident or notify a claim', 'Prepare FAQs and practical guidance for staff', 'Deliver briefings or sessions for employees and HR teams'],
    need: ['Current benefit and policy summaries', 'Employee audience and preferred format', 'Questions or recurring issues from staff'],
    steps: [['Agree the scope','Confirm which benefits and employee groups are covered.'],['Prepare','Develop a practical briefing based on the actual policies.'],['Deliver','Conduct the agreed session or provide materials.'],['Follow up','Answer agreed questions and identify recurring issues.']],
    limits: ['Education is based on the actual policy documents provided. It does not amend policy terms or replace the insurer’s formal wording.', 'Availability, format and fees, if any, will be agreed before delivery.'],
    faqs: [['Can this be tailored to our employees?','Yes. The content can be tailored to your workforce, benefit structure and common questions.']]
  }
);
services.forEach((s) => add(s.path, s.label, '/insurance-advisory-services/', blurbOf(s.lead)));

const personalHub = new Set(personal.filter((p) => p.parent === '/personal-insurance/' || p.path.startsWith('/motor') || p.path.startsWith('/medical') || p.path.startsWith('/travel')).map((p) => p.path));
const allProducts = [...business, ...personal, ...financial, ...specialBusiness];
allProducts.forEach((p) => add(p.path, p.label, p.parent, blurbOf(p.lead)));
add('/employers-and-employee-benefits/', 'Employers and Employee Benefits', '/insurance-solutions/');
add('/professional-indemnity-and-specialty-risks/', 'Professional and Specialty Risks', '/insurance-solutions/');
add('/projects-and-engineering-insurance/', 'Projects and Engineering', '/insurance-solutions/');
industries.forEach((p) => add(p.path, p.label, p.parent, blurbOf(p.lead)));
guides.forEach((g) => add(g.path, g.h1.replace(/^./, (c) => c.toUpperCase()), g.parent));

// ---------------------------------------------------------------- helpers
const emit = (p, html, noindex = false) => pages.push({ path: p, html, noindex });
const quoteLink = (p) => `/get-a-quote/?cover=${encodeURIComponent(p)}`;
const heroCtas = (p, who = 'a quote') => `<div class="btn-row"><a class="btn btn-primary" href="${quoteLink(p)}">Request ${who}</a><a class="btn btn-ghost" href="${esc(consultationLink())}">Speak to an advisor</a></div>`;
const disclaimer = '<p class="callout callout-teal"><strong>General information only.</strong> What is covered, the terms and the premium depend on the insurer\u2019s policy wording, your circumstances and the information you disclose. Nothing here is a promise of cover.</p>';

// ---------------------------------------------------------------- product pages
// ---------------------------------------------------------------- industry-specific pages
function industryPages() {
  for (const p of industries) {
    const trail = crumbTrail(p.path, p.label);
    const indexPage = Boolean(p.cards);
    const body = indexPage ? `
<section class="page-hero"><div class="wrap">${crumbsHtml(trail)}<p class="eyebrow">Business insurance · Kenya</p><h1>${esc(p.h1)}</h1><p class="lead">${esc(p.lead)}</p></div></section>
<section class="section"><div class="wrap"><div class="solution-featured industry-cards">${p.cards.map(([h,t,url])=>`<a class="solution-feature" href="${url}"><div class="solution-feature-content"><div><h3>${esc(h)}</h3><p>${esc(t)}</p><span class="solution-link">Explore sector <span aria-hidden="true">→</span></span></div></div></a>`).join('')}</div>${ctaBand()}</div></section>` : `
<section class="page-hero"><div class="wrap">${crumbsHtml(trail)}<p class="eyebrow">Industry insurance · Kenya</p><h1>${esc(p.h1)}</h1><p class="lead">${esc(p.lead)}</p><div class="btn-row"><a class="btn btn-primary" href="/get-a-quote/?cover=${encodeURIComponent(p.path)}">Request a quote</a><a class="btn btn-ghost" href="${esc(consultationLink())}">Speak to an advisor</a></div></div></section>
<section class="section"><div class="wrap"><div class="product-grid"><article class="prose">
<h2>Risks to consider</h2>${p.risks.map(([h,t])=>`<div class="risk"><h3>${esc(h)}</h3><p>${esc(t)}</p></div>`).join('')}
<h2>Insurance covers to discuss</h2>${ul(p.covers)}
<h2>What to have ready</h2>${ul(p.info)}
<h2>How Chestnut can help</h2><p>We can review your activities, property, people, contracts and existing insurance, then help you request and compare suitable options. The appropriate cover depends on the details of your risk and insurer underwriting.</p>${p.faqs?.length ? `<h2>Frequently asked questions</h2>${faqHtml(p.faqs)}` : ""}
<p class="callout callout-teal"><strong>Important:</strong> The appropriate cover depends on your activities, policy terms, insurer underwriting and availability. This page is general information, not a guarantee that any particular risk is covered.</p>
</article><aside class="aside"><div class="aside-box"><h2>Related insurance</h2>${indexList(p.related)}</div><div class="aside-box"><h2>Start a conversation</h2><p>Tell us about your operations and what you need to protect.</p><a class="btn btn-primary" href="/get-a-quote/?cover=${encodeURIComponent(p.path)}">Request a quote</a></div></aside></div></div></section>
${ctaBand('Let us review your business risks.', 'Share your business details and we will help you identify the insurance options to discuss.')}`;
    emit(p.path, layout({ path:p.path, title:p.title, desc:p.desc, body, schema:[{ '@type':indexPage?'CollectionPage':'WebPage', '@id':abs(p.path)+'#page', url:abs(p.path), name:p.title, description:p.desc, isPartOf:{'@id':abs('/#website')} }, crumbsSchema(trail), faqSchema(p.faqs)] }));
  }
}
industryPages();

function businessLandingPage(p) {
  const trail = crumbTrail(p.path, p.label);
  const coverGroups = [
    { title: 'Property and assets', intro: 'Buildings, stock, equipment and the income your business relies on.', links: ['/business-property-insurance/', '/business-property-insurance/fire/', '/business-property-insurance/burglary/', '/business-property-insurance/business-interruption/'], art: 'property', tone: 'light' },
    { title: 'People and employee benefits', intro: 'Cover for employees and benefits you provide to your team.', links: ['/wiba-insurance-kenya/', '/employers-liability-insurance-kenya/', '/medical-insurance-kenya/group/', '/group-life-insurance-kenya/'], art: 'people', tone: 'mint' },
    { title: 'Liability and professional risk', intro: 'Claims involving customers, third parties, professional services or management.', links: [ '/professional-indemnity-insurance-kenya/', '/directors-officers-insurance-kenya/', '/cyber-insurance-kenya/'], art: 'shield', tone: 'blush' },
    { title: 'Operations, transit and projects', intro: 'Goods in transit, vehicles, equipment and construction projects.', links: ['/marine-insurance-kenya/', '/goods-in-transit-insurance-kenya/', '/motor-insurance-kenya/commercial-fleet/', '/engineering-insurance-kenya/', '/contractors-all-risks-insurance-kenya/', '/contractors-plant-machinery-insurance-kenya/'], art: 'operations', tone: 'dark' }
  ];
  const businessTypes = [
    ['Retail, wholesale and distribution', 'Stock, premises, customer liability, money, deliveries and employee risks.', '/images/website-generated/sme.jpg', 'retail'],
    ['Hospitality, restaurants and accommodation', 'Property, interruption, guest liability, staff and day-to-day operations.', '/images/website-generated/for-your-business.avif', 'hospitality', '/insurance-for-hotels-kenya/'],
    ['Contractors and project businesses', 'Contract works, plant, third-party liability, WIBA and tender requirements.', '/images/website-generated/for-projects-and-engineering.avif', 'contractors', '/insurance-for-contractors-kenya/'],
    ['Professional and service businesses', 'Professional indemnity, cyber, office assets, employee benefits and liability.', '/images/website-generated/for-your-profession.avif', 'professional'],
    ['Manufacturing, workshops and logistics', 'Machinery, property, interruption, transit, fleet and workforce risks.', '/images/website-generated/cargo.jpg', 'logistics'],
    ['Schools, clinics and organisations', 'Property, liability, employees, specialist equipment and service-related exposures.', '/images/website-generated/for-your-employees.avif', 'organisations', '/insurance-for-schools-kenya/']
  ];
  const coverLinks = (links) => links.filter(x => registry.has(x)).map(x => `<li><a href="${x}">${esc(registry.get(x).label)} <span aria-hidden="true">↗</span></a></li>`).join('');
  const jumpLinks = coverGroups.map((g,i) => `<a href="#biz-cover-${i+1}">${esc(g.title)}</a>`).join('');
  const quoteChecklist = (p.info || []).map(item => `<li><span class="biz-check-icon" aria-hidden="true"><svg viewBox="0 0 16 16" focusable="false"><path d="M3.2 8.2 6.4 11l6.3-6.1"/></svg></span><span>${esc(item)}</span></li>`).join('');
  const relatedPills = (p.related || []).filter(x => registry.has(x)).map(x => `<a href="${x}">${esc(registry.get(x).label)} <span aria-hidden="true">→</span></a>`).join('');
  const body = `
<section class="biz-hero"><div class="wrap">
  ${crumbsHtml(trail)}
  <div class="biz-hero-grid">
    <div class="biz-hero-copy">
      <p class="eyebrow">Business insurance · Kenya</p>
      <h1>${esc(p.h1)}</h1>
      <p class="biz-hero-lead">Your business has its own risks. We help you identify what needs protecting, compare suitable insurance options and understand the cover before you decide.</p>
      <div class="biz-hero-actions"><a class="btn btn-primary" href="/get-a-quote/?cover=%2Fbusiness-insurance-kenya%2F">Request business insurance options</a><a class="biz-hero-secondary" href="https://wa.me/254721233951?text=Hello%20Chestnut%2C%20I%20would%20like%20to%20discuss%20business%20insurance." rel="noopener">Talk to us on WhatsApp <span aria-hidden="true">↗</span></a></div>
      <p class="biz-hero-note">For SMEs, employers, organisations and corporate businesses.</p>
    </div>
    <div class="biz-hero-image">
      <img src="/images/website-generated/business-hub.jpg" alt="Business owners and teams at work in Kenya" width="900" height="700" loading="eager" fetchpriority="high">
      <div class="biz-image-caption"><span>CHESTNUT</span><strong>Insurance advice built around the business you run.</strong></div>
    </div>
  </div>
</div></section>
<nav class="biz-jump-strip" aria-label="Business insurance sections"><div class="wrap"><span class="biz-jump-label">JUMP TO</span>${jumpLinks}</div></nav>
<section class="section biz-cover-section"><div class="wrap">
  <div class="biz-section-heading"><div><p class="eyebrow">Explore business cover</p><h2>What does your business need to protect?</h2></div><p>Start with the assets, people, responsibilities and operations that matter to your business. These are the main areas we can help you review.</p></div>
  <div class="biz-cover-groups">
    ${coverGroups.map((g,i)=>`<article id="biz-cover-${i+1}" class="biz-cover-group biz-cover-${g.tone}"><span class="biz-cover-number">0${i+1}</span><div class="biz-cover-content"><h3>${esc(g.title)}</h3><p>${esc(g.intro)}</p><ul>${coverLinks(g.links)}</ul></div></article>`).join('')}
  </div>
</div></section>
<section class="section section-warm biz-sectors"><div class="wrap">
  <div class="biz-section-heading"><div><p class="eyebrow">Industry and operations</p><h2>Insurance for different types of businesses</h2></div><p>Two businesses can own similar assets but face different risks. We consider how you work, who you serve and the contracts you need to meet.</p></div>
  <div class="biz-sector-list">${businessTypes.map(([h,t,img,slug,url],i)=>`<article class="biz-sector-tile biz-sector-${slug}"><img src="${img}" alt="" width="1200" height="800" loading="lazy" decoding="async"><div class="biz-sector-overlay"><span class="biz-sector-number">0${i+1}</span><h3>${url ? `<a class="biz-sector-link" href="${url}">${esc(h)} <span aria-hidden="true">↗</span></a>` : esc(h)}</h3><p>${esc(t)}</p></div></article>`).join('')}</div><p class="biz-industry-more"><a class="btn btn-ghost" href="/insurance-by-industry/">Explore insurance by industry</a></p>
</div></section>
<section class="section biz-review"><div class="wrap">
  <div class="biz-review-grid"><div><p class="eyebrow">Insurance review</p><h2>Small gaps can become expensive problems.</h2><p>Insurance is worth reviewing when your business changes, or when the values, terms and requirements in your existing policies may no longer match your operations.</p><a class="btn btn-primary" href="/insurance-portfolio-review/">Review your existing cover</a></div>
    <div class="biz-review-points"><article><h3>Values that have changed</h3><p>Stock, equipment and buildings may be insured at values that no longer reflect replacement costs.</p></article><article><h3>Cover that doesn't connect</h3><p>One policy may protect property while another addresses liability, leaving gaps between the two.</p></article><article><h3>Requirements you need to meet</h3><p>Clients, tenders, landlords and lenders may require specific cover or limits.</p></article></div>
  </div>
</div></section>
<section class="section biz-process"><div class="wrap">
  <div class="biz-section-heading"><div><p class="eyebrow">How we work</p><h2>From business details to clear options</h2></div><p>You remain in control. We help you understand the risk, approach suitable insurers and make an informed decision.</p></div>
  <div class="biz-process-steps"><article><span>01</span><h3>Understand your business</h3><p>We discuss your operations, assets, people, locations and insurance requirements.</p></article><article><span>02</span><h3>Compare suitable options</h3><p>We seek terms where appropriate and explain differences in cover, limits, exclusions, excesses and price.</p></article><article><span>03</span><h3>Support beyond placement</h3><p>We help with onboarding, policy changes, renewals and claims follow-up.</p></article></div>
</div></section>
<section class="section section-warm biz-quote-info"><div class="wrap">
  <div class="biz-quote-grid"><div><p class="eyebrow">Getting started</p><h2>What helps us prepare a quote?</h2><p>Share what you know. If anything is missing, we can guide you through the next steps.</p></div><div class="biz-quote-list"><ul class="biz-quote-checklist">${quoteChecklist}</ul><a href="/get-a-quote/?cover=%2Fbusiness-insurance-kenya%2F" class="btn btn-primary">Start a business enquiry <span aria-hidden="true">→</span></a></div></div>
</div></section>
<section class="section biz-faq"><div class="wrap"><div class="biz-section-heading"><div><p class="eyebrow">Common questions</p><h2>Business insurance FAQs</h2></div><p>Understand the basics before you decide what to arrange.</p></div><div class="biz-faq-content">${faqHtml(p.faqs).replace('<details>', '<details open>')}</div></div></section>
<section class="section biz-related"><div class="wrap"><div class="biz-section-heading"><div><p class="eyebrow">Further help</p><h2>Explore related cover and advice</h2></div><p>Visit a specific cover page or speak to us if you need help identifying the right starting point.</p></div><div class="biz-related-pills">${relatedPills}</div><div class="biz-related-cta"><a class="btn btn-primary" href="/get-a-quote/">Request business insurance options</a><a class="biz-text-link" href="/insurance-advisory-services/">Explore advisory services <span aria-hidden="true">→</span></a></div></div></section>
${ctaBand('Let’s review what your business needs to protect.', 'Tell us about your business and the cover you need. We will help you identify the next step and explain your options.')}`;
  emit(p.path, layout({ path:p.path, title:p.title, desc:p.desc, body, schema:[{ '@type':'WebPage', '@id':abs(p.path)+'#page', url:abs(p.path), name:p.title, description:p.desc, isPartOf:{'@id':abs('/#website')} }, crumbsSchema(trail), faqSchema(p.faqs)] }));
}

function productPage(p) {
if (p.path === '/business-insurance-kenya/') { const trail = crumbTrail(p.path, p.label); emit(p.path, layout({ path:p.path, title:p.title, desc:p.desc, body: businessBody({ p, trail, registry, esc, crumbsHtml, ctaBand }), schema:[{ '@type':'WebPage', '@id':abs(p.path)+'#page', url:abs(p.path), name:p.title, description:p.desc, isPartOf:{'@id':abs('/#website')} }, crumbsSchema(trail), faqSchema(p.faqs)] })); return; }
  const isFin = Boolean(p.financial);
  const trail = crumbTrail(p.path, p.label);
  const group = isFin ? 'Financial products (not insurance)' : personalHub.has(p.path) || p.path.startsWith('/home') || p.path.startsWith('/personal-acc') || p.path.startsWith('/group-life') ? 'Insurance' : 'Business insurance';
  const rel = (p.related || []).filter((x) => registry.has(x));
  const gds = (p.guides || []).filter((x) => registry.has(x));
  const finBox = isFin
    ? (p.path === '/money-market-funds-kenya/' ? '' : `<div class="callout"><strong>This is not insurance.</strong> Chestnut does not manufacture, manage or guarantee this product. It is provided by a licensed provider under that provider\u2019s terms, and returns or benefits are not guaranteed. ${todo('CONFIRM before launch: Chestnut\u2019s authority and provider arrangements for this product, and add the provider disclosures')}</div>`)
    : disclaimer;
  const body = `<div class="product-page-v3">
<section class="product-hero-v3"><div class="wrap product-hero-grid-v3">
<div class="product-hero-copy-v3">
${crumbsHtml(trail)}
<p class="product-kicker-v3"><span class="pill${isFin ? ' pill-fin' : ''}">${group}</span></p>
<h1>${esc(p.h1)}</h1><p class="lead">${esc(p.lead)}</p>
<div class="product-hero-actions-v3">${isFin ? '<a class="btn btn-primary" href="' + esc(consultationLink()) + '">Speak to an advisor</a>' : heroCtas(p.path)}</div>
<p class="product-hero-note-v3">Cover, limits, exclusions and acceptance are subject to the insurer's policy wording and underwriting terms.</p>
</div>
<aside class="product-hero-aside-v3"><p class="eyebrow">Start here</p><h2>${isFin ? 'Discuss your financial goals' : 'Explore your cover options'}</h2>
<p>${isFin ? 'Tell us what you are looking to achieve and we can explain what information is available.' : 'A useful first step is to share what you need to protect and how the asset, person or business is used.'}</p>
<a class="btn btn-primary" href="${isFin ? consultationLink() : quoteLink(p.path)}">${isFin ? 'Speak to an advisor' : 'Request a quote'}</a>
${site.whatsapp ? '<a class="product-contact-link-v3" href="' + esc(waLink('Hello Chestnut, I would like to ask about ' + p.label + '.')) + '" rel="noopener">Chat on WhatsApp ↗</a>' : ''}
${site.phone ? '<a class="product-contact-link-v3" href="' + esc(telLink()) + '">Call ' + esc(site.phoneDisplay || site.phone) + '</a>' : ''}
</aside></div></section>
<nav class="product-jump-v3" aria-label="On this page"><div class="wrap"><span>On this page</span><a href="#product-cover">Cover</a><a href="#product-fit">Who it is for</a><a href="#product-risks">Risks and exclusions</a><a href="#product-cost">Pricing factors</a><a href="#product-quote">Quotation details</a><a href="#product-faq">FAQs</a></div></nav>
<div class="wrap product-layout-v3"><article class="prose product-content-v3">
${finBox}
<section id="product-cover" class="product-section-v3"><p class="eyebrow">The essentials</p><h2>${isFin ? 'What to know' : 'What it covers'}</h2>${ul(p.covers)}</section>
<section id="product-fit" class="product-section-v3"><p class="eyebrow">Suitability</p><h2>Who needs it</h2>${ul(p.who)}</section>
<section id="product-risks" class="product-section-v3"><p class="eyebrow">Read before choosing</p><h2>Common risks</h2>${p.risks.map(([t, x]) => '<div class="risk"><h3>' + esc(t) + '</h3><p>' + esc(x) + '</p></div>').join('')}<h2>Important considerations and exclusions</h2>${ul(p.limits)}</section>
<section id="product-cost" class="product-section-v3"><p class="eyebrow">What shapes the terms</p><h2>${isFin ? 'What affects the outcome' : 'What affects the premium'}</h2>${ul(p.factors)}${isFin ? '' : '<p>Premiums are set by insurers. Tell us about your situation and we will explain the factors influencing the quotation.</p>'}</section>
<section id="product-quote" class="product-section-v3"><p class="eyebrow">Prepare to enquire</p><h2>${isFin ? 'What to prepare' : 'What we need for a quotation'}</h2>${ul(p.info)}<h2>How Chestnut can help</h2><p>${isFin ? 'We can explain the options in plain language and tell you what Chestnut can and cannot assist with.' : 'We explain the cover in plain language, collect the information insurers need, approach suitable insurers for terms, and help with renewals and claims. Policies are issued by insurers, and you decide what to buy.'}</p></section>
<section id="product-faq" class="product-section-v3"><p class="eyebrow">Your questions</p><h2>Frequently asked questions</h2>${faqHtml(p.faqs)}</section>
</article><aside class="product-sidebar-v3">
${rel.length ? '<div class="product-sidebar-block-v3"><h2>Related cover</h2><ul>' + rel.map((x) => '<li><a href="' + x + '">' + esc(registry.get(x).label) + '</a></li>').join('') + '</ul></div>' : ''}
${gds.length ? '<div class="product-sidebar-block-v3"><h2>Helpful guides</h2><ul>' + gds.map((x) => '<li><a href="' + x + '">' + esc(registry.get(x).label) + '</a></li>').join('') + '</ul></div>' : ''}
<div class="product-sidebar-block-v3"><h2>Need help beyond this page?</h2><ul><li><a href="/insurance-portfolio-review/">Insurance portfolio review</a></li><li><a href="/claims-assistance/">Claims assistance</a></li></ul></div>
</aside></div>
<section class="product-endcap-v3"><div class="wrap"><div><p class="eyebrow">Next step</p><h2>Understand the cover before you commit.</h2><p>Share your requirements and Chestnut will help you identify the information needed to discuss suitable options.</p></div><a class="btn btn-primary" href="${isFin ? consultationLink() : quoteLink(p.path)}">${isFin ? 'Speak to an advisor' : 'Request a quote'}</a></div></section>
<section class="section homepage-closing-cta"><div class="wrap homepage-closing-cta-inner">
  <div class="homepage-closing-copy"><p class="eyebrow">Your next step</p><h2>Make your next insurance decision with clarity.</h2><p>Tell us what you need to protect, what you are planning or where you need guidance. We will help you explore the next steps and the options available.</p></div>
  <div class="homepage-closing-actions"><a class="btn btn-primary" href="/get-a-quote/">Request a quote <span aria-hidden="true">→</span></a><a class="btn btn-light" href="/contact-us/">Speak to our team</a></div>
</div></section>
</div>`;

  emit(p.path, layout({
    path: p.path, title: p.title, desc: p.desc, body,
    schema: [{ '@type': 'WebPage', '@id': abs(p.path) + '#page', url: abs(p.path), name: p.title, description: p.desc, isPartOf: { '@id': abs('/#website') } }, crumbsSchema(trail), faqSchema(p.faqs)]
  }));
}
allProducts.forEach(productPage);

// ---------------------------------------------------------------- guides
function guidePage(g) {
  const label = registry.get(g.path).label;
  const trail = crumbTrail(g.path, label);
  const rel = g.related.filter((x) => registry.has(x));
  const guideDate = g.publishedAt || site.published;
  const body = `
<section class="article-hero"><div class="wrap">
  ${crumbsHtml(trail)}
  <p style="margin-top:var(--s5)"><span class="pill">${esc(g.category)} guide</span></p>
  <h1>${esc(g.h1)}</h1>
  <p class="byline">${esc(site.name)} editorial team &middot; Published ${new Date(guideDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
</div></section>
<article class="article">
  <p class="answer">${esc(g.answer)}</p>
  ${g.sections.map((s) => `<h2>${esc(s.h)}</h2>${(s.p || []).map((x) => `<p>${esc(x)}</p>`).join('')}${s.ul ? ul(s.ul) : ''}`).join('')}
  <p class="callout callout-teal">This guide is general education about insurance in Kenya. It is not legal or financial advice and does not describe any specific policy. Policy wording, exclusions and the law that applies at the time govern. <a href="${esc(consultationLink())}">Speak to an advisor</a> about your situation.</p>
  <div class="btn-row"><a class="btn btn-primary" href="/get-a-quote/">Get a quote</a><a class="btn btn-ghost" href="/insurance-portfolio-review/">Request a review</a></div>
  <div class="read-next"><h2 style="font-size:1.3rem">Related</h2>${indexList(rel, (p, r) => r.blurb)}</div>
</article>`;
  emit(g.path, layout({
    path: g.path, title: g.title, desc: g.desc, body, ogType: 'article',
    schema: [{ '@type': 'Article', headline: g.h1, description: g.desc, datePublished: guideDate, dateModified: g.updatedAt || guideDate, mainEntityOfPage: abs(g.path), author: { '@id': abs('/#org') }, publisher: { '@id': abs('/#org') } }, crumbsSchema(trail)]
  }));
}
guides.forEach(guidePage);

// ---------------------------------------------------------------- hubs
function hubPage({ path: p, title, desc, h1, lead, label, body, pill, schemaExtra = [] }) {
  const trail = crumbTrail(p, label);
  const html = `
<section class="page-hero hub-hero"><div class="wrap">
  ${crumbsHtml(trail)}
  ${pill ? `<p style="margin-top:var(--s5)"><span class="pill${pill.fin ? ' pill-fin' : ''}">${esc(pill.text)}</span></p>` : '<div style="height:var(--s5)"></div>'}
  <h1>${esc(h1)}</h1><p class="lead">${esc(lead)}</p>
</div></section>
${body}
${ctaBand()}`;
  emit(p, layout({ path: p, title, desc, body: html, schema: [{ '@type': 'CollectionPage', url: abs(p), name: title, description: desc }, crumbsSchema(trail), ...schemaExtra] }));
}

const sect = (h, intro, list) => `<section class="section"><div class="wrap"><div class="split"><div><h2>${esc(h)}</h2><p style="color:var(--ink-soft)">${esc(intro)}</p></div><div>${list}</div></div></div></section>`;

function audienceBody({ eyebrow, intro, image, groups }) {
 const cards = groups.map(g => { const products=g.paths.map(path => { const item=registry.get(path); return item ? '<a class="audience-product-card" href="'+path+'"><span>'+esc(item.label)+'</span><small>'+esc(item.blurb || 'Explore this cover and the details to consider.')+'</small><b>Explore cover →</b></a>' : ''; }).join(''); return '<section class="audience-group"><div class="audience-group-copy"><h2>'+esc(g.title)+'</h2><p>'+esc(g.text)+'</p></div><div class="audience-product-grid">'+products+'</div></section>'; }).join('');
 return '<section class="audience-hero"><div class="wrap audience-hero-grid"><div><p class="eyebrow">'+esc(eyebrow)+'</p><h2>'+esc(intro)+'</h2><p>Explore the options below. Each cover page explains the purpose of the insurance and the information needed to discuss terms with an insurer.</p><div class="btn-row"><a class="btn btn-primary" href="/get-a-quote/">Discuss your insurance needs</a><a class="btn btn-ghost" href="/contact-us/">Speak to Chestnut</a></div></div><img src="'+image+'" alt="" width="900" height="650" loading="eager" decoding="async"></div></section><div class="audience-groups">'+cards+'</div><section class="section audience-next"><div class="wrap"><p class="eyebrow">Need help choosing?</p><h2>Start with the risk, not just the policy name.</h2><p>Tell us what you need to protect, how you operate and any requirements you need to meet. We can help you identify the next questions to ask and the information insurers may need.</p><a class="btn btn-primary" href="/get-a-quote/">Start an enquiry</a></div></section>';
}

// Audience-led Insurance Solutions page redesign
const solutionCard = (path) => {
  const r = registry.get(path);
  if (!r) return '';
  return `<article class="solution-product-card"><a href="${path}"><h3>${esc(r.label)}</h3><p>${esc(r.blurb || '')}</p><span class="solution-card-link">View <span aria-hidden="true">→</span></span></a></article>`;
};
const solutionAudience = ({id,title,eyebrow,desc,image,paths,featurePosition='left',href}) => {
  const feature = `<a class="solution-audience-feature" href="${href || `#solution-${id}`}" style="--feature-image:url('${image}')"><div class="solution-feature-overlay"><span class="solution-feature-count">${paths.length} covers</span><h3>${title}</h3><p>${desc}</p></div></a>`;
  const cards = paths.map(solutionCard).join('');
  return `<section class="solution-audience-section" id="solution-${id}"><div class="wrap"><div class="solution-audience-heading"><div><p class="eyebrow">${eyebrow}</p><h2>${title}</h2></div><p>${desc}</p></div><div class="solution-audience-layout solution-feature-${featurePosition}">${feature}<div class="solution-products-grid">${cards}</div></div></div></section>`;
};
const solutionTrail = crumbTrail('/insurance-solutions/', 'Insurance Solutions');
const solutionBody = `
<section class="solutions-hero"><div class="wrap solutions-hero-inner">
  ${crumbsHtml(solutionTrail)}
  <div class="solutions-hero-copy"><p class="eyebrow">Insurance solutions</p><h1>Insurance solutions, organised around you</h1><p class="lead">Start with who you are and what you need to protect. Each page explains the cover in plain language, what to watch for, and what we need to quote.</p>
  <nav class="solutions-audience-nav" aria-label="Jump to insurance audience"><a href="#solution-business">Your business</a><a href="#solution-profession">Your profession</a><a href="#solution-engineering">Projects and engineering</a><a href="#solution-employees">Your employees</a><a href="#solution-family">You and your family</a></nav></div>
  <div class="solutions-hero-visual" aria-hidden="true"></div>
</div></section>
${solutionAudience({id:'business',eyebrow:'Business protection',title:'For your business',desc:'Property, people, liability and operations.',image:'/images/website-generated/for-your-business.avif',href:'/business-insurance-kenya/',paths:['/business-insurance-kenya/','/sme-insurance-kenya/','/business-property-insurance/','/wiba-insurance-kenya/','/marine-insurance-kenya/','/goods-in-transit-insurance-kenya/','/motor-insurance-kenya/commercial-fleet/']})}
${solutionAudience({id:'profession',eyebrow:'Professional and specialist cover',title:'For your profession',desc:'Cover for advice, governance and digital risk.',image:'/images/website-generated/for-your-profession.avif',href:'/professional-indemnity-and-specialty-risks/',paths:['/professional-indemnity-insurance-kenya/','/directors-officers-insurance-kenya/','/cyber-insurance-kenya/','/public-liability-insurance-kenya/'],featurePosition:'right'})}
${solutionAudience({id:'engineering',eyebrow:'Projects and assets',title:'For projects and engineering',desc:'Construction, plant and machinery.',image:'/images/website-generated/for-projects-and-engineering.avif',href:'/projects-and-engineering-insurance/',paths:['/engineering-insurance-kenya/','/contractors-all-risks-insurance-kenya/','/contractors-plant-machinery-insurance-kenya/']})}
${solutionAudience({id:'employees',eyebrow:'Employee benefits and obligations',title:'For your employees',desc:'Benefits, health and workplace obligations.',image:'/images/website-generated/for-your-employees.avif',href:'/employers-and-employee-benefits/',paths:['/wiba-insurance-kenya/','/employers-liability-insurance-kenya/','/medical-insurance-kenya/group/','/group-life-insurance-kenya/','/travel-insurance-kenya/corporate/'],featurePosition:'right'})}
${solutionAudience({id:'family',eyebrow:'Personal protection',title:'For you and your family',desc:'Protection for your health, home, travels and everyday life.',image:'/images/website-generated/for-you-and-your-family.avif',href:'/personal-insurance/',paths:['/motor-insurance-kenya/','/medical-insurance-kenya/','/travel-insurance-kenya/','/home-insurance-kenya/',]})}
<section class="section section-warm solutions-financial-note"><div class="wrap"><p>Looking for savings, pensions or money market funds? Those are not insurance, so they sit separately under <a href="/financial-products/">Financial Products</a>.</p></div></section>
${ctaBand('Not sure what you need? Start with a conversation.', 'Tell us about your business, your family or your project. An advisor will point you to the right cover.')}
`;
emit('/insurance-solutions/', layout({path:'/insurance-solutions/',title:'Insurance Solutions in Kenya | Business and Personal | Chestnut',desc:'Find the insurance that fits your business, profession or family. Chestnut explains each cover and helps you request a quotation.',body:solutionBody,schema:[{'@type':'CollectionPage',url:abs('/insurance-solutions/'),name:'Insurance Solutions in Kenya',description:'Insurance solutions organised around audiences and needs.'},crumbsSchema(solutionTrail)]}));

hubPage({
  path: '/personal-insurance/', label: 'Personal Insurance',
  title: 'Personal Insurance in Kenya | Motor, Medical, Travel, Home | Chestnut',
  desc: 'Personal insurance in Kenya: motor, medical, travel and home. Understand your options and request a quote from Chestnut.',
  h1: 'Personal insurance for you and your family', lead: 'Cars, health, travel, home and personal accident. We explain what each cover does and does not do so you can decide with confidence.',
  body: audienceBody({ eyebrow: 'Personal protection', intro: 'Choose cover around the things you rely on: your vehicle, health, home and travel.', image: '/images/website-generated/for-you-and-your-family.avif', groups: [ { title: 'Your health', text: 'Medical protection for individuals and families.', paths: ['/medical-insurance-kenya/', '/medical-insurance-kenya/individual-family/'] }, { title: 'Your vehicle', text: 'Cover for private vehicles and the risks that come with using them.', paths: ['/motor-insurance-kenya/', '/motor-insurance-kenya/private-car/'] }, { title: 'Your home and belongings', text: 'Explore cover for your home and household contents.', paths: ['/home-insurance-kenya/'] }, { title: 'Your travels', text: 'Travel protection for trips abroad, including Schengen visa journeys.', paths: ['/travel-insurance-kenya/', '/travel-insurance-kenya/schengen/'] } ] })
});

hubPage({ path: '/employers-and-employee-benefits/', label: 'Employers and Employee Benefits', title: 'Employee Benefits and Employer Insurance Kenya | Chestnut', desc: 'Explore workplace insurance and employee benefits including WIBA, employer liability, group medical and group life.', h1: 'Insurance and benefits for your people', lead: 'Support your people and understand the insurance responsibilities that come with employing a team.', body: audienceBody({ eyebrow: 'For employers and HR teams', intro: 'A considered employee insurance programme helps employers organise workplace protection and benefits around the people they employ.', image: '/images/website-generated/for-your-employees.avif', groups: [ { title: 'Workplace injury and employer responsibilities', text: 'Explore cover connected with workplace injury and employer liability exposures.', paths: ['/wiba-insurance-kenya/', '/employers-liability-insurance-kenya/', '/employment-practices-liability-insurance-kenya/'] }, { title: 'Employee health and life benefits', text: 'Review medical and life protection provided as part of your employee benefits programme.', paths: ['/medical-insurance-kenya/group/', '/group-life-insurance-kenya/', '/employee-benefits-insurance/'] }, { title: 'Specialist employee protection', text: 'Consider additional protection relevant to key roles and business continuity.', paths: ['/key-person-insurance-kenya/', '/travel-insurance-kenya/corporate/'] } ] }) });
hubPage({ path: '/professional-indemnity-and-specialty-risks/', label: 'Professional and Specialty Risks', title: 'Professional Indemnity and Specialty Business Insurance Kenya | Chestnut', desc: 'Explore professional indemnity, directors and officers, cyber and specialist insurance for professional and service organisations.', h1: 'Protection for professional advice, decisions and digital operations', lead: 'Professional and specialist risks can arise from the services you provide, the decisions you make and the information or systems you rely on.', body: audienceBody({ eyebrow: 'For professionals and organisations', intro: 'Understand specialist covers that may respond to allegations, management exposures and certain digital risks, subject to policy terms.', image: '/images/website-generated/for-your-profession.avif', groups: [ { title: 'Professional services and advice', text: 'Explore cover for claims alleging errors, omissions or negligence in professional services.', paths: ['/professional-indemnity-insurance-kenya/'] }, { title: 'Governance and management decisions', text: 'Consider protection for directors, officers and certain management liabilities.', paths: ['/directors-officers-insurance-kenya/', '/corporate-liability-insurance/'] }, { title: 'Cyber and specialist exposures', text: 'Explore insurance relating to cyber incidents and selected specialist business risks.', paths: ['/cyber-insurance-kenya/', '/event-liability-insurance-kenya/'] } ] }) });
hubPage({ path: '/projects-and-engineering-insurance/', label: 'Projects and Engineering', title: 'Construction and Engineering Insurance Kenya | Chestnut', desc: 'Explore contractors all risks, engineering, plant and machinery and project bonds insurance for construction and engineering projects.', h1: 'Insurance for projects, contractors and engineering assets', lead: 'Construction and engineering work brings together contract works, equipment, people, third-party exposures and project obligations.', body: audienceBody({ eyebrow: 'For contractors and project owners', intro: 'The right insurance programme depends on the contract, project stage, assets, responsibilities and requirements set by the employer or financier.', image: '/images/website-generated/for-projects-and-engineering.avif', groups: [ { title: 'Contract works and project requirements', text: 'Explore insurance for works under construction and selected project obligations.', paths: ['/contractors-all-risks-insurance-kenya/', '/project-bonds/'] }, { title: 'Plant, machinery and equipment', text: 'Consider cover for construction plant, machinery and engineering equipment.', paths: ['/contractors-plant-machinery-insurance-kenya/', '/machinery-breakdown-insurance-kenya/'] }, { title: 'Engineering and supporting covers', text: 'Explore engineering insurance and related covers that may be relevant to project operations.', paths: ['/engineering-insurance-kenya/', '/wiba-insurance-kenya/', '/goods-in-transit-insurance-kenya/'] } ] }) });
hubPage({
  path: '/financial-products/', label: 'Financial Products', pill: { text: 'Separate from insurance', fin: true },
  title: 'Financial Products in Kenya | Savings, MMFs, Pensions | Chestnut',
  desc: 'General information about money market funds, savings and education plans, and pensions. These are financial products, not insurance.',
  h1: 'Wealth Management & Financial Solutions', lead: 'Plan for the milestones that matter: from building savings and funding education to preparing for retirement. Chestnut Insurance Agency helps Kenyan individuals and families explore financial solutions aligned with their goals and time horizons.',
  body: `<section class="section"><div class="wrap"><div class="callout callout-teal"><strong>Build a plan around your goals.</strong> Explore savings, education, investment and retirement solutions with an advisor. Product availability, providers, fees, terms and risks will be explained before you make a decision.</div>` +
    indexList(['/money-market-funds-kenya/', '/savings-and-education-plans-kenya/', '/pension-and-retirement-planning-kenya/']) + `</div></section>`
});

{
  const p = '/insurance-advisory-services/';
  const title = 'Insurance Advisory Services Kenya | Review, Claims, Risk | Chestnut';
  const desc = 'Insurance portfolio reviews, claims assistance, business risk assessments and tender support from Chestnut Insurance Agency in Nairobi.';
  const trail = crumbTrail(p, 'Advisory Services');
  const body = `
<section class="advisory-hero advisory-hero-image-led"><div class="wrap advisory-hero-frame"><div class="advisory-hero-grid">
  <div class="advisory-hero-copy">
    ${crumbsHtml(trail)}
    <p class="eyebrow">Advisory services</p>
    <h1>Advice that goes beyond buying a policy</h1>
    <p class="advisory-hero-lead">Are you responsible for managing insurance? We help HR, Admin, Finance and Procurement teams navigate the complex insurance marketplace, from selecting suitable cover to managing renewals, claims and insurance programmes.</p>
    <div class="btn-row advisory-hero-actions"><a class="btn btn-primary" href="${esc(consultationLink())}">Talk to an advisor</a><a class="btn btn-ghost" href="#advisory-services">Browse the nine services</a><a class="btn btn-ghost" href="/contact-us/">Contact us</a></div>
  </div>
  <div class="advisory-hero-image"><img src="/images/website-generated/advisory-services-hero.jpg" alt="African HR professionals reviewing employee benefits and insurance together in a Nairobi office" width="1672" height="941" loading="eager" decoding="async"></div>
</div></div></section>
<section class="section advisory-services-section" id="advisory-services"><div class="wrap"><div class="advisory-services-heading"><h2>Nine ways we help</h2><p>Before you buy, at renewal and when a claim arises</p></div><div class="solution-cards advisory-service-cards">${services.map((s, i) => { const featured = ['review','claims','risk','tender'].includes(s.kind); const target = featured ? '#advisory-' + s.kind : s.path; return `<article class="solution-card advisory-service-card advisory-service-card-${i+1}"><span class="advisory-service-number" aria-hidden="true">${i+1}</span><h3><a href="${target}">${esc(s.label)}</a></h3><p>${esc(s.lead)}</p><a class="textlink" href="${target}">${featured ? 'Explore service' : 'Learn more'} <span aria-hidden="true">→</span></a></article>`; }).join('')}</div></div></section>
<section class="section section-warm advisory-detail-section" aria-label="Core advisory services"><div class="wrap">
  <div class="advisory-services-heading"><h2>How we support your organisation</h2><p>Four core services, explained in practical terms</p></div>
  ${services.filter((s) => ['review','claims','risk','tender'].includes(s.kind)).map((s) => `<article class="advisory-detail" id="advisory-${s.kind}" style="padding:clamp(1.25rem,3vw,2.25rem);margin:0 0 1.25rem;background:#fff;border:1px solid #e6e8e8;border-radius:1rem">
    <div class="split"><div><p class="eyebrow">Advisory service</p><h2>${esc(s.label)}</h2><p>${esc(s.lead)}</p><a class="btn btn-primary" href="${s.path}">Make an enquiry <span aria-hidden="true">→</span></a></div>
    <div><h3>What we do</h3>${ul(s.does)}</div></div>
    <div class="grid grid-2" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,18rem),1fr));gap:1.5rem;margin-top:1.5rem">
      <div><h3>How it works</h3><ol class="steps" style="grid-template-columns:1fr">${s.steps.map(([h,t]) => `<li><h4>${esc(h)}</h4><p>${esc(t)}</p></li>`).join('')}</ol></div>
      <div><h3>What to prepare</h3>${ul(s.need)}<h3>Important considerations</h3>${ul(s.limits)}</div>
    </div>
    ${s.faqs?.length ? `<div style="margin-top:1rem"><h3>Common question</h3>${faqHtml(s.faqs)}</div>` : ''}
  </article>`).join('')}
</div></section>
${ctaBand('Advice for the risks you actually face.', 'Tell us what you need help with and we will guide you through the next step.')}`;
  emit(p, layout({ path:p, title, desc, body, schema:[{ '@type':'CollectionPage', url:abs(p), name:title, description:desc }, crumbsSchema(trail)] }));
}

// ---------------------------------------------------------------- service pages
function serviceForm(kind, serviceLabel = 'Advisory service') {
  const base = field({ id: 'name', label: 'Your name', required: true, autocomplete: 'name' }) +
    `<div class="row">${field({ id: 'phone', label: 'Phone', type: 'tel', required: true, autocomplete: 'tel' })}${field({ id: 'email', label: 'Email', type: 'email', required: true, autocomplete: 'email' })}</div>`;
  const extra = {
    review: field({ id: 'company', label: 'Business name', required: true }) + `<div class="row">${field({ id: 'current_covers', label: 'Current covers', hint: 'e.g. fire, WIBA, motor' })}${field({ id: 'renewal', label: 'Renewal date', type: 'date' })}</div>`,
    claims: `<div class="row">${field({ id: 'insurer', label: 'Insurer' })}${field({ id: 'policy_type', label: 'Type of policy', required: true, hint: 'e.g. motor, fire' })}</div>${field({ id: 'incident_date', label: 'Date of incident', type: 'date', required: true })}`,
    risk: field({ id: 'company', label: 'Business name', required: true }) + `<div class="row">${field({ id: 'industry', label: 'Industry', required: true })}${field({ id: 'employees', label: 'Number of employees' })}</div>`,
    tender: field({ id: 'company', label: 'Organisation', required: true }) + `<div class="row">${field({ id: 'deadline', label: 'Submission deadline', type: 'date', required: true })}${field({ id: 'procuring', label: 'Procuring entity' })}</div>`,
    generic: field({ id: 'company', label: 'Business or organisation name' }) + field({ id: 'service_details', label: 'What would you like help with?', type: 'textarea', required: true })
  }[kind];
  const msg = { review: 'Anything you want us to focus on', claims: 'Brief description of what happened', risk: 'What worries you most about the business', tender: 'Which insurance requirements does the tender set?', generic: 'Any additional details' }[kind];
  return formShell(`service-${kind}`, `${serviceLabel} enquiry from website`, base + extra + field({ id: 'message', label: msg, type: 'textarea', required: kind === 'claims' || kind === 'tender' }), 'Send request');
}
services.forEach((s) => {
  const trail = crumbTrail(s.path, s.label);
  const body = `
<section class="page-hero"><div class="wrap">${crumbsHtml(trail)}<p style="margin-top:var(--s5)"><span class="pill">Advisory service</span></p><h1>${esc(s.h1)}</h1><p class="lead">${esc(s.lead)}</p>
${s.kind === 'claims' && (site.phone || site.whatsapp) ? `<div class="btn-row">${contactButtons()}</div>` : ''}</div></section>
<div class="wrap product-grid"><article class="prose">
  <h2>What we do</h2>${ul(s.does)}
  <h2>How it works</h2><ol class="steps" style="grid-template-columns:1fr">${s.steps.map(([h, t]) => `<li><h3>${esc(h)}</h3><p>${esc(t)}</p></li>`).join('')}</ol>
  <h2>What to have ready</h2>${ul(s.need)}
  <h2>Please note</h2>${ul(s.limits)}
  <h2>Questions</h2>${faqHtml(s.faqs)}
</article>
<aside class="aside"><div class="aside-box" id="request"><h2>${s.kind === 'claims' ? 'Request claims support' : 'Make a request'}</h2><p>Tell us a little and an advisor will respond.</p>${serviceForm(s.kind, s.label)}</div></aside></div>
${ctaBand()}`;
  emit(s.path, layout({ path: s.path, title: s.title, desc: s.desc, body, schema: [{ '@type': 'WebPage', url: abs(s.path), name: s.title, description: s.desc }, crumbsSchema(trail), faqSchema(s.faqs)] }));
});

// ---------------------------------------------------------------- resources hub
{
  const cats = [...new Set(guides.map((g) => g.category))];
  hubPage({
    path: '/insurance-guides/', label: 'Our Blog',
    title: 'Insurance Blog Kenya | Chestnut Insurance Agency',
    desc: 'Insurance blog and guides for Kenya: business cover, WIBA, professional indemnity, motor, medical, marine cargo, claims, costs and risk management.',
    h1: 'Insurance Blog: Guides, Risk Insights & Practical Advice for Kenya', lead: 'Insurance insights for Kenyan businesses, professionals, employers, families, motorists, importers and property owners. Explore practical guides, risk checklists, insurance costs, claims advice and cover requirements.',
    body: (() => {
      const imageFor = (category) => category === 'Motor' ? '/images/site/motor.jpg' : category === 'Employers' ? '/images/site/business.jpg' : category === 'Professionals' ? '/images/site/individuals.jpg' : category === 'Marine' ? '/images/site/marine.jpg' : category === 'Medical' ? '/images/site/medical.jpg' : category === 'Travel' ? '/images/site/travel.jpg' : category === 'Claims' ? '/images/site/claims.jpg' : category === 'SMEs' ? '/images/site/business.jpg' : '/images/site/wealth.jpg';
      const card = (g, featured = false) => `<article class="blog-card${featured ? ' blog-card-featured' : ''}"><a class="blog-card-image" href="${g.path}"><img src="${imageFor(g.category)}" alt="" width="1200" height="675" loading="lazy" decoding="async"><span class="blog-category">${esc(g.category)}</span></a><div class="blog-card-body"><p class="blog-meta">Chestnut Editorial · ${new Date(g.publishedAt || site.published).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})}</p><h3><a href="${g.path}">${esc(g.h1)}</a></h3><p>${esc(g.desc)}</p><a class="blog-read" href="${g.path}">Read more <span aria-hidden="true">→</span></a></div></article>`;
      const featured = guides[0], rest = guides.slice(1);
      return `<section class="blog-listing"><div class="wrap"><div class="blog-featured">${card(featured,true)}</div><div class="blog-grid">${rest.map(g=>card(g)).join('')}</div></div></section>`;
    })()
  });
}

// ---------------------------------------------------------------- quote
{
  const groupOf = (p) => (p.includes('wiba') ? 'wiba' : p.includes('professional-indemnity') ? 'pi' : p.startsWith('/motor') ? 'motor' : p.startsWith('/medical') ? 'medical' : p.startsWith('/travel') ? 'travel' : p.includes('marine') || p.includes('goods-in-transit') ? 'cargo' : p.startsWith('/home') || p.includes('personal-accident') ? 'personal' : 'business');
  const opt = (p) => `<option value="${p}" data-group="${groupOf(p)}">${esc(registry.get(p).label)}</option>`;
  const biz = ['/business-insurance-kenya/', '/sme-insurance-kenya/', '/wiba-insurance-kenya/',  '/employers-liability-insurance-kenya/', '/professional-indemnity-insurance-kenya/', '/directors-officers-insurance-kenya/', '/cyber-insurance-kenya/', '/business-property-insurance/fire/', '/business-property-insurance/business-interruption/', '/business-property-insurance/burglary/', '/marine-insurance-kenya/', '/goods-in-transit-insurance-kenya/', '/engineering-insurance-kenya/', '/contractors-all-risks-insurance-kenya/', '/contractors-plant-machinery-insurance-kenya/', '/motor-insurance-kenya/commercial-fleet/', '/medical-insurance-kenya/group/', '/group-life-insurance-kenya/', '/travel-insurance-kenya/corporate/'];
  const pers = ['/motor-insurance-kenya/private-car/', '/motor-insurance-kenya/psv/', '/medical-insurance-kenya/individual-family/', '/travel-insurance-kenya/', '/travel-insurance-kenya/schengen/', '/home-insurance-kenya/', ];
  const cond = (forGroups, inner) => `<div class="conditional" data-for="${forGroups}" hidden>${inner}</div>`;
  const bands = (arr) => `<option value="">Select</option>${arr.map((a) => `<option>${a}</option>`).join('')}`;
  const inner =
    `<div class="row">${field({ id: 'name', label: 'Your name', required: true, autocomplete: 'name' })}${field({ id: 'phone', label: 'Phone', type: 'tel', required: true, autocomplete: 'tel' })}</div>` +
    field({ id: 'email', label: 'Email', type: 'email', required: true, autocomplete: 'email' }) +
    field({ id: 'cover', label: 'What do you need cover for?', required: true, options: `<option value="" data-group="">Select a cover</option><optgroup label="Business and organisations">${biz.map(opt).join('')}</optgroup><optgroup label="Personal">${pers.map(opt).join('')}</optgroup><optgroup label="Not sure"><option value="/insurance-portfolio-review/" data-group="business">I am not sure, please advise</option></optgroup>` }) +
    cond('business wiba pi cargo', `<div class="row">${field({ id: 'company', label: 'Business or firm name' })}${field({ id: 'industry', label: 'Industry or profession' })}</div>`) +
    cond('business wiba pi', `<div class="row">${field({ id: 'employees', label: 'Number of employees', options: bands(['1 to 5', '6 to 20', '21 to 50', '51 to 200', 'More than 200']) })}${field({ id: 'turnover', label: 'Approximate annual turnover or fees', options: bands(['Under KES 5 million', 'KES 5 to 20 million', 'KES 20 to 100 million', 'Over KES 100 million', 'Prefer to discuss']) })}</div>`) +
    cond('wiba', field({ id: 'payroll', label: 'Approximate annual payroll', options: bands(['Under KES 5 million', 'KES 5 to 20 million', 'KES 20 to 100 million', 'Over KES 100 million', 'Prefer to discuss']) })) +
    cond('motor', `<div class="row">${field({ id: 'vehicle', label: 'Vehicle make, model and year' })}${field({ id: 'vehicle_use', label: 'Use', options: bands(['Private', 'Commercial', 'Hire or taxi', 'Fleet']) })}</div>`) +
    cond('medical', field({ id: 'members', label: 'Who needs cover?', hint: 'Number of people and their ages' })) +
    cond('travel', `<div class="row">${field({ id: 'destination', label: 'Destination' })}${field({ id: 'travel_dates', label: 'Travel dates' })}</div>`) +
    cond('cargo', `<div class="row">${field({ id: 'goods', label: 'Goods being moved' })}${field({ id: 'route', label: 'Route', hint: 'From and to' })}</div>`) +
    field({ id: 'message', label: 'Anything else we should know', type: 'textarea' }) +
    field({ id: 'contact_pref', label: 'Best way to reach you', options: bands(['Phone call', 'WhatsApp', 'Email']) });
  const trail = crumbTrail('/get-a-quote/', 'Get a Quote');
  const body = `
<section class="page-hero"><div class="wrap">${crumbsHtml(trail)}<h1 style="margin-top:var(--s5)">Get a quote</h1><p class="lead">Tell us what you need and an advisor will come back with options. We only ask for what we need to start. We will ask for more detail later.</p></div></section>
<div class="wrap product-grid"><div class="panel">${formShell('quote', 'Quote request from website', inner, 'Submit')}</div>
<aside class="aside"><div class="aside-box"><h2>What happens next</h2><ul class="steps" style="gap:var(--s4)"><li><h3>We review</h3><p>An advisor reads your request and checks what insurers will need.</p></li><li><h3>We ask questions</h3><p>We follow up by your preferred route for anything missing.</p></li><li><h3>You get options</h3><p>We explain the cover, limits, exclusions and premiums in plain language.</p></li></ul>
${site.whatsapp ? `<a class="btn btn-ghost" href="${esc(waLink())}" rel="noopener">Prefer WhatsApp?</a>` : ''}</div></aside></div>`;
  emit('/get-a-quote/', layout({ path: '/get-a-quote/', title: 'Get an Insurance Quote in Kenya | Chestnut Insurance Agency', desc: 'Request an insurance quotation from Chestnut for business, professional or personal cover. Tell us what you need and an advisor will respond.', body, schema: [{ '@type': 'WebPage', url: abs('/get-a-quote/') }, crumbsSchema(trail)] }));
}

// ---------------------------------------------------------------- contact
{
  const trail = crumbTrail('/contact-us/', 'Contact');
  const items = [];
  if (site.whatsapp) items.push(`<li><strong><span aria-hidden="true">☏</span> WhatsApp</strong><a href="${esc(waLink())}" rel="noopener">Start a chat</a></li>`); else items.push(`<li><strong><span aria-hidden="true">☏</span> WhatsApp</strong>${todo('Add WhatsApp number in src/config.mjs')}</li>`);
  if (site.phone) items.push(`<li><strong><span aria-hidden="true">☎</span> Phone</strong><a href="${esc(telLink())}">${esc(site.phoneDisplay || site.phone)}</a></li>`); else items.push(`<li><strong><span aria-hidden="true">☎</span> Phone</strong>${todo('Add phone number in src/config.mjs')}</li>`);
  if (site.email) items.push(`<li><strong><span aria-hidden="true">✉</span> Email</strong><a href="${esc(mailLink())}">${esc(site.email)}</a></li>`); else items.push(`<li><strong><span aria-hidden="true">✉</span> Email</strong>${todo('Add email address in src/config.mjs')}</li>`);
  items.push(`<li><strong><span aria-hidden="true">📍</span> Office</strong>${esc(site.addressLine)}${site.addressLine === 'Lavington Mall, Nairobi' ? ' ' + todo('Confirm floor, unit and street') : ''}</li>`);
  items.push(`<li><strong>Hours</strong>${site.officeHours ? esc(site.officeHours) : todo('Add office hours in src/config.mjs')}</li>`);
  const body = `
<section class="page-hero"><div class="wrap">${crumbsHtml(trail)}<h1 style="margin-top:var(--s5)">Contact Chestnut Insurance Agency</h1><p class="lead">Speak to an insurance advisor about business, professional or personal cover, a renewal, or a claim.</p><div class="btn-row"><a class="btn btn-primary" href="${esc(consultationLink())}">Book a Consultation</a><a class="btn btn-ghost" href="/insurance-portfolio-review/">Request a Free Review</a></div></div></section>
<div class="wrap section"><div class="split split-even">
  <div><h2>Reach us</h2><ul class="contact-list">${items.join('')}</ul>
    <p style="margin-top:var(--s5)" class="form-note">Prefer to start with details? Use <a href="/get-a-quote/">the quote form</a>, <a href="/insurance-portfolio-review/">request a review</a> or <a href="/claims-assistance/">ask for claims help</a>.</p></div>
  <div class="panel"><h2 style="font-size:1.6rem">Send us a message</h2>${formShell('contact', 'Website enquiry', field({ id: 'name', label: 'Your name', required: true, autocomplete: 'name' }) + `<div class="row">${field({ id: 'phone', label: 'Phone', type: 'tel', autocomplete: 'tel' })}${field({ id: 'email', label: 'Email', type: 'email', required: true, autocomplete: 'email' })}</div>` + field({ id: 'topic', label: 'What is this about?', options: '<option value="">Select</option><option>Business insurance</option><option>Professional insurance</option><option>Personal insurance</option><option>Insurance review</option><option>Claim</option><option>Something else</option>' }) + field({ id: 'message', label: 'Message', type: 'textarea', required: true }))}</div>
</div></div>
<section class="section section-warm"><div class="wrap"><h2>Find our office</h2><div class="map-embed"><iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1159.5422551072993!2d36.769918774277826!3d-1.2802185254495473!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f1bf71d294991%3A0x81a7bd7323b959ba!2sChestnut%20Insurance%20Agency!5e0!3m2!1sen!2ske!4v1795418632252!5m2!1sen!2ske" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen title="Chestnut Insurance Agency location"></iframe></div></div></section>`;
  emit('/contact-us/', layout({ path: '/contact-us/', title: 'Contact Chestnut Insurance Agency | Nairobi, Kenya', desc: 'Contact Chestnut Insurance Agency in Nairobi to speak with an insurance advisor about business, professional or personal cover, or a claim.', body, schema: [{ '@type': 'ContactPage', url: abs('/contact-us/') }, crumbsSchema(trail)] }));
}

// ---------------------------------------------------------------- about
{
  const trail = crumbTrail('/about/', 'About Chestnut');
  const body = `
<section class="page-hero"><div class="wrap">${crumbsHtml(trail)}<p class="eyebrow" style="margin-top:var(--s5)">About Chestnut</p><h1>Insurance explained properly, by people who work in it.</h1>
<p class="lead">Chestnut Insurance Agency is a Nairobi-based insurance agency that helps individuals, businesses and organisations understand their risks, choose suitable cover and get support when they claim.</p></div></section>
<section class="section"><div class="wrap"><div class="split">
  <div><h2>What we believe</h2></div>
  <div class="principles" style="grid-template-columns:1fr">
    <div><h3>Expertise</h3><p>Insurance is technical and the wording matters. We explain cover, limits and exclusions in clear Kenyan context so you know what you are buying.</p></div>
    <div><h3>Advocacy</h3><p>We are on the client\u2019s side of the table: reading the wording, asking insurers the awkward questions and supporting you when a claim arises.</p></div>
    <div><h3>Practical solutions</h3><p>Quotes, renewals, reviews and claims should be easy. We keep the process simple and the communication plain.</p></div>
  </div></div></div></section>
<section class="section section-warm"><div class="wrap"><div class="split">
  <div><h2>How we work</h2></div>
  <div class="prose"><p>Chestnut is an intermediary. We advise you, gather the information insurers need and approach suitable insurers for terms. The policy is issued by the insurer and governed by its wording. You decide what to buy.</p>
  <p>We focus on business and specialist insurance, including professional indemnity, WIBA, liability, property, engineering and marine, alongside personal covers for motor, medical, travel and home.</p>
  <p class="callout callout-teal">${esc(site.iraLicenceNote)}${site.iraLicenceNumber ? ' Licence number ' + esc(site.iraLicenceNumber) + '.' : ' ' + todo('Add IRA licence number and confirm wording against the IRA register')}</p></div>
</div></div></section>

${ctaBand('Let us look at your insurance.', 'Whether you are buying for the first time or reviewing at renewal, start with a conversation.')}`;
  emit('/about/', layout({ path: '/about/', title: 'About Chestnut Insurance Agency | The Insurance Experts', desc: 'Chestnut is a Nairobi insurance agency offering advice-led business, professional and personal insurance. Learn how we work and what we stand for.', body, schema: [{ '@type': 'AboutPage', url: abs('/about/') }, crumbsSchema(trail)] }));
}

// ---------------------------------------------------------------- privacy (draft, noindex)
{
  const trail = crumbTrail('/privacy/', 'Privacy Notice');
  const body = `<section class="page-hero"><div class="wrap">${crumbsHtml(trail)}<h1 style="margin-top:var(--s5)">Privacy notice</h1></div></section>
<div class="wrap section"><div class="prose" style="max-width:46rem">
<h2>What we collect</h2><p>When you complete a form on this website we collect the details you enter, such as your name, contact details and information about the cover you are asking about.</p>
<h2>How we use it</h2><p>We use your details to respond to your enquiry, prepare quotations and provide advice. With your instruction, we share the information insurers need with them to obtain terms.</p>
<h2>Your choices</h2><p>You may ask what we hold about you and ask us to correct or delete it, subject to legal and regulatory requirements. Contact us using the details on our <a href="/contact-us/">contact page</a>.</p>
<h2>Analytics</h2><p>${site.ga4Id ? 'This website uses Google Analytics to understand how it is used.' : 'This website does not currently use analytics cookies.'}</p>
</div></div>`;
  emit('/privacy/', layout({ path: '/privacy/', title: 'Privacy Notice | Chestnut Insurance Agency', desc: 'How Chestnut Insurance Agency handles information you submit through this website.', body, noindex: true, schema: [crumbsSchema(trail)] }), true);
}

// ---------------------------------------------------------------- 404
emit('/404.html', layout({ path: '/404/', title: 'Page not found | Chestnut Insurance Agency', desc: 'The page you were looking for could not be found.', noindex: true, body: `<section class="notfound"><div class="wrap"><p class="eyebrow">404</p><h1>We could not find that page.</h1><p class="lead">It may have moved. Try one of these, or tell us what you were looking for.</p>${indexList(['/business-insurance-kenya/', '/personal-insurance/', '/professional-indemnity-insurance-kenya/', '/get-a-quote/', '/contact-us/'])}</div></section>` }), true);

// ---------------------------------------------------------------- HOME
{
  const featured = ['/professional-indemnity-insurance-kenya/', '/wiba-insurance-kenya/',  '/business-property-insurance/fire/', '/contractors-all-risks-insurance-kenya/', '/cyber-insurance-kenya/', '/directors-officers-insurance-kenya/', '/marine-insurance-kenya/', '/goods-in-transit-insurance-kenya/', '/medical-insurance-kenya/group/'];
  const faqs = [
    ['What does Chestnut Insurance Agency do?', 'We help individuals, families and organisations assess their insurance needs, explore available options from insurers and arrange cover. The insurer assesses the risk, confirms the terms and issues the policy.'],
    ['What insurance does my business need?', 'That depends on your activities, assets, employees, contracts and risk exposures. Relevant options may include WIBA, property, business interruption, motor, marine or liability covers. We can review your circumstances and help identify covers to discuss with insurers.'],
    ['Do you only work with businesses?', 'No. We assist businesses and professionals as well as individuals and families. Personal options include motor, medical, home and travel insurance, subject to insurer availability and underwriting.'],
    ['Can Chestnut help me with a claim?', 'We can help you understand the policy requirements, organise supporting documents and follow up with the insurer. The insurer determines whether a claim is payable under the policy terms; we cannot guarantee a settlement.'],
    ['How do I get an insurance quotation?', 'Share the type of cover you need and the relevant details through our quote request page. We may ask for additional information before approaching suitable insurers. Any quotation remains subject to the insurer’s assessment and final terms.'],
    ['Are the motor insurance calculator results final premiums?', 'No. Calculator results are indicative estimates. The final premium, cover, excesses and conditions are confirmed by the insurer after reviewing the vehicle and proposal details.'],
    ['Does Chestnut also offer savings and investment products?', 'We provide information and access to selected financial planning options, including money market funds, savings and education plans, and retirement planning. These are distinct from insurance; provider terms, fees, risks and eligibility vary.']
  ];
  const latest = [...guides]
    .map((guide, index) => ({ guide, index, published: Date.parse(guide.publishedAt || '') }))
    .sort((a, b) => {
      const aHasDate = Number.isFinite(a.published);
      const bHasDate = Number.isFinite(b.published);
      if (aHasDate && bHasDate) return b.published - a.published;
      if (aHasDate) return -1;
      if (bHasDate) return 1;
      return a.index - b.index;
    })
    .slice(0, 3)
    .map(({ guide }) => guide.path);
  const body = `
<section class="hero hero-home-redesign"><div class="wrap hero-home-grid">
  <div class="hero-home-copy">
    <p class="eyebrow">The Insurance Experts <span aria-hidden="true">&middot;</span> Nairobi, Kenya</p>
    <h1>Protecting what matters.<br><span class="hero-highlight">Securing what comes next.</span></h1>
    <p class="lead">From personal protection to complex corporate risks, we help you make smarter insurance and financial decisions, with clear advice, suitable options and support beyond purchase.</p>
    <div class="btn-row"><a class="btn btn-primary" href="/insurance-solutions/">Explore Insurance Solutions</a><a class="btn btn-ghost" href="${esc(consultationLink())}">Talk to an Expert</a></div>
    <p class="hero-proof"><span class="hero-proof-mark" aria-hidden="true"></span>Independent insurance advice, grounded in the Kenyan market.</p>
  </div>
  <aside class="paths paths-home-redesign" aria-label="Choose an insurance or financial solution">
    <div class="paths-home-image"><img src="/images/main-photo.jpg" alt="Nairobi business district and city skyline" width="1200" height="675" fetchpriority="high" decoding="async"></div>
    <div class="paths-home-body">
      <p class="paths-kicker">Start with what matters to you</p>
      <p class="paths-title">Where would you like to start?</p>
      <p class="paths-sub">Choose the path closest to your needs.</p>
      <ul>
        <li><a href="/business-insurance-kenya/"><span class="path-num">01</span><span><span class="path-name">My business</span><span class="path-desc">Property, people, liability, transit and operations</span></span><span class="path-arrow" aria-hidden="true">&rarr;</span></a></li>
        <li><a href="/professional-indemnity-insurance-kenya/"><span class="path-num">02</span><span><span class="path-name">My profession</span><span class="path-desc">Professional indemnity, directors and cyber cover</span></span><span class="path-arrow" aria-hidden="true">&rarr;</span></a></li>
        <li><a href="/personal-insurance/"><span class="path-num">03</span><span><span class="path-name">Myself and my family</span><span class="path-desc">Motor, medical, travel and home protection</span></span><span class="path-arrow" aria-hidden="true">&rarr;</span></a></li>
        <li><a href="/contractors-all-risks-insurance-kenya/"><span class="path-num">04</span><span><span class="path-name">My project or property</span><span class="path-desc">Construction, plant, buildings and stock</span></span><span class="path-arrow" aria-hidden="true">&rarr;</span></a></li>
        <li><a href="/financial-products/"><span class="path-num">05</span><span><span class="path-name">My wealth and financial goals</span><span class="path-desc">Money market funds, savings, education and retirement</span></span><span class="path-arrow" aria-hidden="true">&rarr;</span></a></li>
      </ul>
    </div>
  </aside>
</div></section>

<section class="home-credibility" aria-label="How Chestnut works">
  <div class="wrap home-credibility-grid">
    <div><span class="credibility-index">01</span><strong>Advice before placement</strong><p>Understand your risks and options before choosing cover.</p></div>
    <div><span class="credibility-index">02</span><strong>Multi-provider access</strong><p>Explore suitable terms from established Kenyan insurers.</p></div>
    <div><span class="credibility-index">03</span><strong>Personal and corporate depth</strong><p>Support for households, professionals and organisations.</p></div>
    <div><span class="credibility-index">04</span><strong>Claims advocacy</strong><p>Practical guidance and follow-up when you need to claim.</p></div>
  </div>
</section>

<section class="section partners-section"><div class="wrap">
  <div class="section-head"><p class="eyebrow">Our Insurance Partners</p><h2>We Work With Kenya's Established Insurance Companies</h2><p class="lead">We are an independent insurance agency, so we are geared towards serving the interests of our clients.</p><p>We partner with established insurance companies in Kenya, including Britam, CIC Insurance, Old Mutual, and others. Through these partnerships, we compare premiums and coverage, help you identify suitable options, and support you throughout the insurance process, including claims.</p><p><strong>You get access to trustworthy insurers, competitive options, and professional guidance throughout your insurance journey.</strong></p></div>
  <div class="partners-carousel" aria-label="Insurance partner logos">
    <div class="partners-track">
      <div class="partner-logo"><img src="/images/partners/apa.png" alt="APA Insurance" width="190" height="105" loading="lazy" decoding="async"></div>
      <div class="partner-logo"><img src="/images/partners/old-mutual.png" alt="Old Mutual" width="190" height="105" loading="lazy" decoding="async"></div>
      <div class="partner-logo"><img src="/images/partners/cic.png" alt="CIC Insurance" width="190" height="105" loading="lazy" decoding="async"></div>
      <div class="partner-logo"><img src="/images/partners/britam.png" alt="Britam" width="190" height="105" loading="lazy" decoding="async"></div>
      <div class="partner-logo"><img src="/images/partners/icea-lion.jpg" alt="ICEA Lion" width="190" height="105" loading="lazy" decoding="async"></div>
      <div class="partner-logo"><img src="/images/partners/first-assurance.png" alt="First Assurance" width="190" height="105" loading="lazy" decoding="async"></div>
      <div class="partner-logo"><img src="/images/partners/ga-insurance.png" alt="GA Insurance" width="190" height="105" loading="lazy" decoding="async"></div>
      <div class="partner-logo"><img src="/images/partners/jubilee.webp" alt="Jubilee Insurance" width="190" height="105" loading="lazy" decoding="async"></div>
      <div class="partner-logo"><img src="/images/partners/fidelity.webp" alt="Fidelity Insurance" width="190" height="105" loading="lazy" decoding="async"></div>
      <div class="partner-logo"><img src="/images/partners/aar.png" alt="AAR Insurance" width="190" height="105" loading="lazy" decoding="async"></div>
      <div class="partner-logo"><img src="/images/partners/sanlam-allianz.png" alt="Sanlam Allianz" width="190" height="105" loading="lazy" decoding="async"></div>
      <div class="partner-logo" aria-hidden="true"><img src="/images/partners/apa.png" alt="" width="190" height="105" loading="lazy" decoding="async"></div>
      <div class="partner-logo" aria-hidden="true"><img src="/images/partners/old-mutual.png" alt="" width="190" height="105" loading="lazy" decoding="async"></div>
      <div class="partner-logo" aria-hidden="true"><img src="/images/partners/cic.png" alt="" width="190" height="105" loading="lazy" decoding="async"></div>
      <div class="partner-logo" aria-hidden="true"><img src="/images/partners/britam.png" alt="" width="190" height="105" loading="lazy" decoding="async"></div>
      <div class="partner-logo" aria-hidden="true"><img src="/images/partners/icea-lion.jpg" alt="" width="190" height="105" loading="lazy" decoding="async"></div>
      <div class="partner-logo" aria-hidden="true"><img src="/images/partners/first-assurance.png" alt="" width="190" height="105" loading="lazy" decoding="async"></div>
      <div class="partner-logo" aria-hidden="true"><img src="/images/partners/ga-insurance.png" alt="" width="190" height="105" loading="lazy" decoding="async"></div>
      <div class="partner-logo" aria-hidden="true"><img src="/images/partners/jubilee.webp" alt="" width="190" height="105" loading="lazy" decoding="async"></div>
      <div class="partner-logo" aria-hidden="true"><img src="/images/partners/fidelity.webp" alt="" width="190" height="105" loading="lazy" decoding="async"></div>
      <div class="partner-logo" aria-hidden="true"><img src="/images/partners/aar.png" alt="" width="190" height="105" loading="lazy" decoding="async"></div>
      <div class="partner-logo" aria-hidden="true"><img src="/images/partners/sanlam-allianz.png" alt="" width="190" height="105" loading="lazy" decoding="async"></div>
    </div>
  </div>
</div></section>

<section class="section home-audience-paths"><div class="wrap">
  <div class="section-head"><p class="eyebrow">Find your starting point</p><h2>What would you like to protect?</h2><p class="lead">Start with the part of your life, work or business you want to protect. We’ll help you identify the relevant insurance solutions.</p></div>
  <div class="home-audience-grid">
    <a class="home-audience-card" href="/personal-insurance/">
      <img src="/images/site/individuals.jpg" alt="Family spending time together at home" width="1200" height="675" loading="lazy" decoding="async">
      <span class="home-audience-content"><small>01 / PERSONAL</small><strong>You and your family</strong><span>Motor, medical, home and travel insurance</span><b>Explore personal cover <i aria-hidden="true">→</i></b></span>
    </a>
    <a class="home-audience-card" href="/business-insurance-kenya/">
      <img src="/images/site/business.jpg" alt="Small business owner at work" width="1200" height="675" loading="lazy" decoding="async">
      <span class="home-audience-content"><small>02 / BUSINESS</small><strong>Your business</strong><span>Property, employees, liability, stock and operations</span><b>Explore business cover <i aria-hidden="true">→</i></b></span>
    </a>
    <a class="home-audience-card" href="/professional-indemnity-insurance-kenya/">
      <img src="/images/site/individuals.jpg" alt="Professional working with a client" width="1200" height="675" loading="lazy" decoding="async">
      <span class="home-audience-content"><small>03 / PROFESSIONAL</small><strong>Your profession</strong><span>Professional indemnity, cyber and management liability</span><b>Explore professional cover <i aria-hidden="true">→</i></b></span>
    </a>
    <a class="home-audience-card" href="/projects-and-engineering-insurance/">
      <img src="/images/site/construction.jpg" alt="Construction and engineering project" width="1200" height="675" loading="lazy" decoding="async">
      <span class="home-audience-content"><small>04 / PROJECTS</small><strong>Your project or property</strong><span>Construction, engineering, plant and property risks</span><b>Explore project cover <i aria-hidden="true">→</i></b></span>
    </a>
  </div>
</div></section>
<section class="section popular-covers-section chestnut-solutions"><div class="wrap">
  <div class="section-head"><p class="eyebrow">Our insurance solutions</p><h2>Insurance for the way you live and work in Kenya</h2><p class="lead">Choose a starting point below. We’ll help you compare suitable cover, understand the terms and get support beyond purchase.</p></div>
  <nav class="home-product-nav" aria-label="Browse insurance product categories">
    <a href="#personal-products"><span>01</span> Personal insurance <b aria-hidden="true">↓</b></a>
    <a href="#business-products"><span>02</span> Business &amp; commercial <b aria-hidden="true">↓</b></a>
    <a href="#specialist-products"><span>03</span> Specialist &amp; engineering <b aria-hidden="true">↓</b></a>
  </nav>
  <div class="solution-featured">
    <a class="solution-feature" href="/motor-insurance-kenya/"><img src="/images/site/motor.jpg" alt="" width="1200" height="675" loading="lazy" decoding="async"><div class="solution-feature-content"><span class="solution-icon" aria-hidden="true">🚘</span><div><h3>Motor Insurance</h3><p>Private, commercial, PSV and fleet cover.</p><span class="solution-link">Explore cover <span aria-hidden="true">→</span></span></div></div></a>
    <a class="solution-feature" href="/medical-insurance-kenya/"><img src="/images/site/medical.jpg" alt="" width="1200" height="675" loading="lazy" decoding="async"><div class="solution-feature-content"><span class="solution-icon" aria-hidden="true">♡</span><div><h3>Medical Insurance</h3><p>Individual, family and group cover for hospital and outpatient care.</p><span class="solution-link">Explore cover <span aria-hidden="true">→</span></span></div></div></a>
    <a class="solution-feature" href="/business-insurance-kenya/"><img src="/images/site/business.jpg" alt="" width="1200" height="675" loading="lazy" decoding="async"><div class="solution-feature-content"><span class="solution-icon" aria-hidden="true">▦</span><div><h3>Business Insurance</h3><p>Property, liability, equipment, stock and people in one programme.</p><span class="solution-link">Explore cover <span aria-hidden="true">→</span></span></div></div></a>
  </div>
  <div class="solution-groups">
    <div class="solution-group" id="business-products"><h3>For employers and businesses</h3><div class="solution-link-grid">
      <a href="/wiba-insurance-kenya/"><span class="sg-icon">⌂</span><span><strong>WIBA</strong><small>Statutory work injury cover for employees.</small></span><b aria-hidden="true">›</b></a>
      <a href="/medical-insurance-kenya/group/"><span class="sg-icon">♧</span><span><strong>Group Medical &amp; Life</strong><small>Staff benefits for employers.</small></span><b aria-hidden="true">›</b></a>
      <a href="/contractors-all-risks-insurance-kenya/"><span class="sg-icon">⚒</span><span><strong>Contractors All Risks</strong><small>Construction projects and third parties.</small></span><b aria-hidden="true">›</b></a>
      <a href="/marine-insurance-kenya/"><span class="sg-icon">≋</span><span><strong>Marine Cargo</strong><small>Import cover for sea, air and road.</small></span><b aria-hidden="true">›</b></a>
      <a href="/professional-indemnity-insurance-kenya/"><span class="sg-icon">▤</span><span><strong>Professional Indemnity &amp; Cyber</strong><small>Professional errors and digital risks.</small></span><b aria-hidden="true">›</b></a>
      <a href="/insurance-for-airbnb-kenya/"><span class="sg-icon">⌂</span><span><strong>AirBnB Package</strong><small>Insurance considerations for short-stay rental properties.</small></span><b aria-hidden="true">›</b></a>
    </div></div>
    <div class="solution-group" id="personal-products"><h3>For individuals and families</h3><div class="solution-link-grid">
      <a href="/travel-insurance-kenya/"><span class="sg-icon">✈</span><span><strong>Travel Insurance</strong><small>Medical, trip and baggage cover.</small></span><b aria-hidden="true">›</b></a>
      <a href="/home-insurance-kenya/"><span class="sg-icon">⌂</span><span><strong>Home Insurance</strong><small>Your house, contents and valuables.</small></span><b aria-hidden="true">›</b></a>
      <a href="/medical-insurance-kenya/"><span class="sg-icon">＋</span><span><strong>Medical Insurance</strong><small>Health cover for you and your family.</small></span><b aria-hidden="true">›</b></a>
    </div></div>
    <div class="solution-group solution-group-specialist" id="specialist-products"><h3>Specialist and engineering risks</h3><div class="solution-link-grid">
      <a href="/professional-indemnity-insurance-kenya/"><span class="sg-icon">▤</span><span><strong>Professional Indemnity</strong><small>Cover for claims arising from professional services.</small></span><b aria-hidden="true">›</b></a>
      <a href="/directors-officers-insurance-kenya/"><span class="sg-icon">◇</span><span><strong>Directors &amp; Officers</strong><small>Management liability for directors and officers.</small></span><b aria-hidden="true">›</b></a>
      <a href="/cyber-insurance-kenya/"><span class="sg-icon">⌘</span><span><strong>Cyber Insurance</strong><small>Support for cyber incidents and digital exposures.</small></span><b aria-hidden="true">›</b></a>
      <a href="/contractors-all-risks-insurance-kenya/"><span class="sg-icon">⚒</span><span><strong>Projects &amp; Engineering</strong><small>Construction, plant and project-related risks.</small></span><b aria-hidden="true">›</b></a>
    </div></div>
  </div>
</div></section>

<section class="home-motor-promo" aria-labelledby="home-motor-promo-title">
  <div class="wrap home-motor-promo-inner">
    <div class="home-motor-promo-copy">
      <p class="eyebrow">A simpler way to compare</p>
      <h2 id="home-motor-promo-title">Buying or renewing motor insurance?</h2>
      <p>Get an indicative motor insurance estimate and compare available options from leading insurers in Kenya. See the premium breakdown before you decide.</p>
      <a class="home-motor-promo-cta" href="/motor-insurance-calculator/">Calculate your motor premium <span aria-hidden="true">→</span></a>
      <small>Estimates are indicative and subject to insurer underwriting, terms and confirmation.</small>
    </div>
    <div class="home-motor-promo-aside" aria-hidden="true">
      <span class="home-motor-promo-number">01</span>
      <span class="home-motor-promo-label">MOTOR INSURANCE</span>
      <strong>Compare.<br>Understand.<br>Choose.</strong>
      <span class="home-motor-promo-rule"></span>
    </div>
  </div>
</section>

<section class="section section-warm homepage-financial-path"><div class="wrap">
  <div class="section-head"><p class="eyebrow">Financial planning</p><h2>Plan for the goals beyond insurance</h2><p class="lead">Explore savings, education and retirement planning separately from insurance. Product providers, terms, fees and risks should be understood before making a decision.</p></div>
  <div class="home-financial-grid">
    <a class="home-financial-card" href="/money-market-funds-kenya/">
      <span class="home-financial-icon" aria-hidden="true">◉</span><span class="home-financial-index">01 / SAVINGS</span>
      <strong>Money Market Funds</strong><p>Explore money market fund information and provider options.</p><span class="home-financial-link">Explore funds <b aria-hidden="true">→</b></span>
    </a>
    <a class="home-financial-card" href="/savings-and-education-plans-kenya/">
      <span class="home-financial-icon" aria-hidden="true">▤</span><span class="home-financial-index">02 / LIFE GOALS</span>
      <strong>Savings &amp; Education Plans</strong><p>Plan towards education and longer-term savings goals.</p><span class="home-financial-link">Explore plans <b aria-hidden="true">→</b></span>
    </a>
    <a class="home-financial-card" href="/pension-and-retirement-planning-kenya/">
      <span class="home-financial-icon" aria-hidden="true">⌛</span><span class="home-financial-index">03 / RETIREMENT</span>
      <strong>Pensions &amp; Retirement</strong><p>Explore retirement planning and future income options.</p><span class="home-financial-link">Explore retirement <b aria-hidden="true">→</b></span>
    </a>
  </div>
  <p class="home-financial-footnote">Financial products are distinct from insurance. Availability, provider arrangements, fees, terms and investment risks vary by product.</p>
  <p class="home-financial-all"><a class="btn btn-ghost" href="/financial-products/">Explore financial planning</a></p>
</div></section>






<section class="section section-dark advisory-services-band"><div class="wrap"><div class="split advisory-services-layout">
  <div class="advisory-services-intro"><p class="eyebrow">Advisory services</p><h2>Practical support for the people managing your insurance programme</h2><p>Useful services for HR, Procurement, Finance and Admin teams — from reviewing existing cover to preparing for tenders and managing claims.</p><a class="advisory-services-link" href="/insurance-advisory-services/">Explore advisory services <span aria-hidden="true">→</span></a></div>
  <div class="adv">
    <a href="/insurance-portfolio-review/"><strong>Insurance portfolio review</strong><p>Find gaps, overlaps and outdated values before renewal.</p></a>
    <a href="/claims-assistance/"><strong>Claims assistance</strong><p>Prepare, submit and follow up a claim with confidence.</p></a>
    <a href="/business-risk-assessment/"><strong>Business risk assessment</strong><p>A structured view of what can go wrong, and what to do about it.</p></a>
    <a href="/insurance-tender-support/"><strong>Tender and RFQ support</strong><p>Meet the insurance requirements of your next bid or contract.</p></a>
  </div></div></div></section>






<section class="section home-approach-section"><div class="wrap">
  <div class="home-approach-heading"><p class="eyebrow">The Chestnut difference</p><h2>Good insurance starts with good advice</h2><p class="lead">We help you understand the risks, compare suitable options and make informed decisions. Our role does not end when a policy is issued.</p></div>
  <div class="home-approach-grid">
    <article class="home-why-panel">
      <p class="home-panel-kicker">WHY CHESTNUT</p>
      <h3>A clearer way to arrange insurance</h3>
      <ul>
        <li><span>01</span><div><strong>Advice grounded in your needs</strong><p>Start with your circumstances, operations and risk exposures—not a one-size-fits-all product.</p></div></li>
        <li><span>02</span><div><strong>Options from established insurers</strong><p>Explore available terms and understand the differences in cover, limits and exclusions.</p></div></li>
        <li><span>03</span><div><strong>Support beyond placement</strong><p>Get practical assistance with policy questions, renewals and claims follow-up.</p></div></li>
      </ul>
    </article>
    <article class="home-process-panel">
      <p class="home-panel-kicker">HOW WE WORK</p>
      <h3>Four steps. Clear decisions.</h3>
      <ol>
        <li><span>01</span><div><strong>Understand</strong><p>We learn what matters to you and identify the risks that need attention.</p></div></li>
        <li><span>02</span><div><strong>Review and compare</strong><p>We approach suitable providers and review the available terms.</p></div></li>
        <li><span>03</span><div><strong>Explain and arrange</strong><p>We walk you through the cover, conditions and costs before you decide.</p></div></li>
        <li><span>04</span><div><strong>Stay involved</strong><p>We remain available for service, renewal guidance and claims assistance.</p></div></li>
      </ol>
    </article>
  </div>
</div></section>

<section class="section testimonials-section"><div class="wrap">
  <div class="section-head"><p class="eyebrow">The Chestnut experience</p><h2>What you can expect when you work with us</h2><p class="lead">A straightforward approach to insurance, with practical guidance at each stage.</p></div>
  <div class="client-commitments-grid">
    <article class="client-commitment-card"><span class="client-commitment-number">01</span><h3>Clear explanations</h3><p>Understand the cover, limits, exclusions and costs before making a decision.</p></article>
    <article class="client-commitment-card"><span class="client-commitment-number">02</span><h3>Relevant options</h3><p>Consider available insurance options in the context of your needs, operations and budget.</p></article>
    <article class="client-commitment-card"><span class="client-commitment-number">03</span><h3>Support beyond placement</h3><p>Get assistance with policy questions, renewal preparation and claims follow-up.</p></article>
    <article class="client-commitment-card"><span class="client-commitment-number">04</span><h3>Local understanding</h3><p>Discuss insurance requirements with an appreciation of Kenyan household and business realities.</p></article>
  </div>
  <p class="client-commitments-note">These are the service principles we aim to bring to every engagement, not customer testimonials or guarantees of a particular insurance outcome.</p>
</div></section>
<script>document.addEventListener('DOMContentLoaded',()=>{const root=document.querySelector('.testimonial-carousel');if(!root)return;const slides=[...root.querySelectorAll('.testimonial-slide')],dots=[...root.querySelectorAll('.testimonial-dots button')];let i=0,timer;function restart(){clearInterval(timer);timer=setInterval(()=>show(i+1),7000)}function show(n){i=(n+slides.length)%slides.length;slides.forEach((s,k)=>{s.classList.toggle('is-active',k===i);s.setAttribute('aria-hidden',k===i?'false':'true')});dots.forEach((d,k)=>d.classList.toggle('is-active',k===i));restart()}root.querySelector('.testimonial-prev').addEventListener('click',()=>show(i-1));root.querySelector('.testimonial-next').addEventListener('click',()=>show(i+1));dots.forEach((d,k)=>d.addEventListener('click',()=>show(k)));root.addEventListener('mouseenter',()=>clearInterval(timer));root.addEventListener('mouseleave',restart);show(0);});</script>

<section class="section section-warm homepage-questions" id="homepage-questions"><div class="wrap">
  <div class="homepage-questions-heading"><p class="eyebrow">A few helpful answers</p><h2>Common questions about working with Chestnut</h2><p class="lead">Understand how we help, what to expect when requesting a quotation and where insurance ends and financial planning begins.</p></div>
  <div class="homepage-questions-content">${faqHtml(faqs)}</div>
  <p class="homepage-questions-contact">Still have a question? <a href="/contact-us/">Talk to our team</a>.</p>
</div></section>
<section class="section homepage-blog" id="blog-preview"><div class="wrap">
  <div class="section-head"><p class="eyebrow">Knowledge and insights</p><h2>Latest insurance guides</h2><p class="lead">Practical information for Kenyan businesses, professionals and households — to help you understand risks, cover and the questions worth asking.</p><p><a class="textlink" href="/insurance-guides/">Browse all insurance guides <span aria-hidden="true">→</span></a></p></div>
  <div class="home-blog-grid">
    ${latest.slice(0,3).map((p) => { const g=guides.find((g) => g.path === p); const imageFor=(category)=>category === "Motor" ? "/images/site/motor.jpg" : category === "Employers" ? "/images/site/business.jpg" : category === "Professionals" ? "/images/site/individuals.jpg" : category === "Marine" ? "/images/site/marine.jpg" : category === "Medical" ? "/images/site/medical.jpg" : category === "Travel" ? "/images/site/travel.jpg" : category === "Claims" ? "/images/site/claims.jpg" : category === "SMEs" ? "/images/site/business.jpg" : "/images/site/wealth.jpg"; return `<article class="home-blog-card"><a class="home-blog-image" href="${g.path}"><img src="${imageFor(g.category)}" alt="" width="1200" height="675" loading="lazy" decoding="async"><span class="blog-category">${esc(g.category)}</span></a><div class="home-blog-body"><h3><a href="${g.path}">${esc(g.h1)}</a></h3><p>${esc(g.desc)}</p><a class="blog-read" href="${g.path}">Read article <span aria-hidden="true">→</span></a></div></article>`; }).join("")} 
  </div>
</div></section>
${ctaBand()}`;
  emit('/', layout({
    path: '/', title: 'Chestnut Insurance Agency Kenya | Insurance Advice & Protection',
    desc: 'Insurance advice and protection for individuals, businesses and organisations in Kenya. Get a quote or speak with Chestnut\u2019s insurance advisors.',
    body, schema: [{ '@type': 'WebPage', '@id': abs('/#page'), url: abs('/'), name: 'Chestnut Insurance Agency Kenya', isPartOf: { '@id': abs('/#website') }, about: { '@id': abs('/#org') } }, faqSchema(faqs)]
  }));
}

// ---------------------------------------------------------------- redirects + migration doc
const redirectMap = new Map();
const rows = [];
for (const [old, target, fallback, note] of legacy) {
  let dest = null, status = '';
  if (old === '/about') { rows.push([old, '/about/', 'RETAINED (same URL)', note]); continue; }
  if (registry.has(target)) { dest = target; status = 'OK'; }
  else if (fallback && registry.has(fallback)) { dest = fallback; status = `INTERIM (preferred ${target} not built)`; }
  else status = `UNRESOLVED (no page for ${target})`;
  if (dest) { const base = old.replace(/\/+$/, ''); redirectMap.set(base, dest); redirectMap.set(`${base}/`, dest); }
  rows.push([old, dest || '-', status, note]);
}
const redirectLines = [...redirectMap.entries()].map(([from, to]) => `${from} ${to} 301`);

// ---------------------------------------------------------------- write dist
fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });
for (const f of fs.readdirSync('public')) { const src=path.join('public', f), dest=path.join(DIST, f); if (fs.statSync(src).isDirectory()) fs.cpSync(src, dest, {recursive:true}); else fs.copyFileSync(src, dest); }
// CMS admin is served at /blog/admin/ in production and the project preview.
const adminSource = path.resolve('cms/admin');
const adminDest = path.join(DIST, 'blog', 'admin');
fs.mkdirSync(adminDest, { recursive: true });
for (const f of fs.readdirSync(adminSource)) {
  if (fs.statSync(path.join(adminSource, f)).isFile()) fs.copyFileSync(path.join(adminSource, f), path.join(adminDest, f));
}
for (const pg of pages) {
  const file = pg.path.endsWith('.html') ? path.join(DIST, pg.path) : path.join(DIST, pg.path, 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, pg.html);
}
const indexable = [...pages.filter((p) => !p.noindex).map((p) => p.path), '/motor-insurance-calculator/'].sort();
const today = site.published;
const guideLastmod = new Map(guides.map((g) => [g.path, g.updatedAt || g.publishedAt || today]));
fs.writeFileSync(path.join(DIST, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexable.map((p) => `  <url><loc>${abs(p)}</loc><lastmod>${guideLastmod.get(p) || today}</lastmod></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${abs('/sitemap.xml')}\n`);
fs.writeFileSync(path.join(DIST, '_redirects'), redirectLines.join('\n') + '\n');
fs.writeFileSync(path.join(DIST, '_headers'), `/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  X-Frame-Options: SAMEORIGIN\n  Permissions-Policy: camera=(), microphone=(), geolocation=()\n\n/styles.css\n  Cache-Control: public, max-age=3600\n/app.js\n  Cache-Control: public, max-age=3600\n`);
fs.writeFileSync('MIGRATION.md', `# Legacy URL migration (49 URLs)\n\nGenerated by \`node build.mjs\`. **Provisional.** Check each row against Google Search Console, Analytics and backlink data before launch. Nothing redirects to the homepage.\n\n| Old path | Destination | Status | Note |\n| --- | --- | --- | --- |\n${rows.map((r) => `| ${r.join(' | ')} |`).join('\n')}\n\nINTERIM rows redirect to the closest existing page until the preferred page is built. Replace them when the preferred page ships.\n`);

// summary
const todos = pages.reduce((n, p) => n + (p.html.match(/class="todo"/g) || []).length, 0);
console.log(`Built ${pages.length} pages (${indexable.length} in sitemap), ${redirectLines.length / 2} redirects, ${todos} visible TODO placeholders.`);
if (!hasContact()) console.log('NOTE: no phone, WhatsApp or email set in src/config.mjs. Those buttons are hidden and forms are not connected.');
if (!site.formEndpoint) console.log('NOTE: site.formEndpoint is empty. Forms will not deliver enquiries until configured.');
const bad = rows.filter((r) => r[2].startsWith('INTERIM') || r[2].startsWith('UNRESOLVED')).length;
console.log(`Migration: ${rows.length} legacy URLs, ${bad} need a follow-up page (see MIGRATION.md).`);
