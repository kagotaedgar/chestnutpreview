# Chestnut Website — Page Architecture Audit

**Repository:** `kagotaedgar/chestnutpreview`  
**Branch:** `main`  
**Audit date:** 5 December 2026  
**Scope:** 53 generated customer-facing HTML routes, plus the standalone motor calculator.

## Executive assessment

The 53-page count does not mean every page is unnecessary. The structural problem is overlapping hubs, fragmented advisory services, unclear product grouping and a homepage that should carry more of the conversion journey.

Recommended principles:
1. Make the homepage the primary conversion hero.
2. Organise discovery around Personal, Business & Corporate, Financial Planning and Advisory.
3. Keep product pages where they serve distinct buyer needs or search intent.
4. Keep guides as supporting search content, not main-navigation destinations.
5. Keep legal and functional pages outside the commercial navigation.
6. Do not pursue an arbitrary target page count.

## Proposed navigation

- **Personal:** Motor, Medical, Home, Travel.
- **Business & Corporate:** Business insurance, Property, Employee benefits, Professional & specialty risks, Engineering & projects, Marine & transit, Cyber.
- **Financial Planning:** Money Market Funds, Savings & Education Plans, Pensions & Retirement.
- **Advisory:** Portfolio review, Business risk assessment, Claims assistance, Tender & RFQ support.
- **Resources:** Guides and useful industry content.
- **About / Contact**
- Persistent CTA: **Get a quote**; secondary CTA: **Talk to an advisor**.

These are navigation groupings, not a requirement to create additional hub pages.

## URL-by-URL decision register

**Primary** = prominent destination. **SEO/support** = retain URL/content, but not necessarily main navigation. **Consolidate** = merge unique content into a stronger destination; redirect only after SEO review. **Review** = needs search, backlink, availability or content evidence. **Utility** = retain for legal/functional purpose.

| # | Current URL | Current role | Recommendation | Proposed treatment |
|---:|---|---|---|---|
| 1 | `/` | Homepage | **Primary — strengthen** | Conversion-led hero, clear proposition, quote/advisor CTAs, discovery journeys, motor calculator entry, trust evidence and concise advisory introduction. |
| 2 | `/about/` | Company information | **Utility / trust** | Retain; accessible from navigation/footer. Strengthen verifiable experience, role and credentials. |
| 3 | `/business-insurance-kenya/` | Main business insurance hub | **Primary** | Retain as Business & Corporate destination; clarify SME and corporate pathways. |
| 4 | `/business-insurance-kenya/renewal-checklist/` | Business renewal checklist | **SEO/support** | Retain as practical guide; link to business hub and Advisory. |
| 5 | `/business-property-insurance/` | Business property hub | **SEO/support / product hub** | Retain under Business & Corporate; avoid duplicating the main business hub. |
| 6 | `/business-property-insurance/fire/` | Fire and allied perils | **SEO/support** | Retain; distinct property risk/search intent. |
| 7 | `/business-property-insurance/burglary/` | Burglary | **SEO/support** | Retain; distinct cover intent and topic-cluster link. |
| 8 | `/business-property-insurance/business-interruption/` | Business interruption | **SEO/support** | Retain; distinct and commercially important exposure. |
| 9 | `/business-risk-assessment/` | Advisory service | **Consolidate** | Merge substantive details into Advisory Services; assess old URL before redirect. |
| 10 | `/claims-assistance/` | Advisory service | **Consolidate / review** | Merge service proposition into Advisory; retain deeper supporting content if search data warrants it. |
| 11 | `/contact-us/` | Contact and enquiry details | **Utility / conversion** | Retain; consistent contact actions. |
| 12 | `/contractors-all-risks-insurance-kenya/` | Contractors all risks | **SEO/support** | Retain under Engineering & Projects; distinct contract works intent. |
| 13 | `/contractors-plant-machinery-insurance-kenya/` | Contractors plant and machinery | **SEO/support** | Retain; distinct equipment exposure. |
| 14 | `/cyber-insurance-kenya/` | Cyber insurance | **SEO/support** | Retain under Business & Corporate/Specialty Risks; verify availability and wording. |
| 15 | `/directors-officers-insurance-kenya/` | D&O insurance | **SEO/support** | Retain under Corporate/Specialty Risks; distinct board/director audience. |
| 16 | `/employers-liability-insurance-kenya/` | Employer liability | **SEO/support** | Retain separately from WIBA; clarify distinction. |
| 17 | `/engineering-insurance-kenya/` | Engineering insurance | **Review** | Retain if it is a meaningful engineering-class hub; clarify scope relative to CAR and plant pages. |
| 18 | `/financial-products/` | Non-insurance financial products hub | **Primary** | Retain as separate Financial Planning area; do not mix with insurance. |
| 19 | `/get-a-quote/` | Quote/enquiry flow | **Primary conversion utility** | Retain; verify delivery integration before claiming online submission works. |
| 20 | `/goods-in-transit-insurance-kenya/` | Goods in transit | **SEO/support** | Retain separately from marine cargo where land-transit intent/cover differ. |
| 21 | `/group-life-insurance-kenya/` | Group life | **SEO/support** | Retain under Employee Benefits; distinguish from WIBA and group medical. |
| 22 | `/home-insurance-kenya/` | Home/domestic package | **Primary product** | Retain under Personal. |
| 23 | `/insurance-advisory-services/` | Advisory services overview | **Primary within Advisory — expand** | One substantial page with detailed expandable service sections, deliverables, process, required information and service-specific enquiry actions. |
| 24 | `/insurance-guides/` | Guides index | **Resources** | Retain as educational library; not a primary commercial CTA. |
| 25 | `/insurance-guides/comprehensive-vs-third-party-motor-insurance/` | Motor comparison guide | **SEO/support** | Retain; link to motor page and calculator. |
| 26 | `/insurance-guides/public-liability-vs-professional-indemnity/` | Liability comparison guide | **SEO/support** | Retain; supports two distinct product intents. |
| 27 | `/insurance-portfolio-review/` | Advisory service | **Consolidate** | Merge unique content into Advisory Services; review backlinks/search before redirect. |
| 28 | `/insurance-solutions/` | Broad solutions/audience directory | **Review / reposition** | Avoid second generic directory; reposition as concise audience selector or remove from main nav after SEO/link review. |
| 29 | `/insurance-tender-support/` | Advisory service | **Consolidate** | Merge into Advisory with tender-support process and enquiry action. |
| 30 | `/marine-insurance-kenya/` | Marine insurance | **SEO/support** | Retain under Business & Corporate/Marine & Transit. |
| 31 | `/medical-insurance-kenya/` | Medical insurance hub | **Primary product** | Retain; route to individual/family and group medical. |
| 32 | `/medical-insurance-kenya/group/` | Group medical | **SEO/support** | Retain for employer/HR intent and scheme information. |
| 33 | `/medical-insurance-kenya/individual-family/` | Individual/family medical | **SEO/support** | Retain; different buyer and information needs from group medical. |
| 34 | `/money-market-funds-kenya/` | MMF information | **SEO/support** | Retain under Financial Planning; verify provider/authority disclosures. |
| 35 | `/motor-insurance-kenya/` | Main motor insurance | **Primary product** | Retain; prominent route to calculator and quote journey. |
| 36 | `/motor-insurance-kenya/private-car/` | Private car motor | **SEO/support** | Retain for private-car intent; link to calculator and main Motor page. |
| 37 | `/motor-insurance-kenya/commercial-fleet/` | Commercial fleet | **SEO/support** | Retain for fleet buyer intent; direct to advisor/fleet enquiry. |
| 38 | `/motor-insurance-kenya/psv/` | PSV/taxi motor | **SEO/support** | Retain for distinct vehicle-use intent; not top-level navigation. |
| 39 | `/pension-and-retirement-planning-kenya/` | Pensions and annuities | **SEO/support** | Retain under Financial Planning; verify provider/authority arrangements. |
| 40 | `/personal-accident-insurance-kenya/` | Personal accident product | **Review** | Keep out of primary navigation. Preserve URL pending traffic/backlink review; then retain as legacy SEO content or redirect only to a relevant destination. |
| 41 | `/personal-insurance/` | Personal insurance hub | **Primary** | Retain as Personal discovery page for Motor, Medical, Home and Travel. |
| 42 | `/privacy/` | Privacy policy | **Utility / legal** | Retain in footer; verify against actual data collection and retention. |
| 43 | `/professional-indemnity-insurance-kenya/` | Professional indemnity | **Primary specialist product** | Retain under Professional & Specialty Risks; dedicated search destination. |
| 44 | `/professional-indemnity-insurance-kenya/guide/` | PI guide | **SEO/support** | Retain; avoid repeating product page verbatim. |
| 45 | `/public-liability-insurance-kenya/` | Public liability | **Review / SEO-support** | Keep out of primary navigation by default. Retain if offering and search value support it. |
| 46 | `/savings-and-education-plans-kenya/` | Savings and education plans | **SEO/support** | Retain under Financial Planning; confirm provider/intermediary role. |
| 47 | `/sme-insurance-kenya/` | SME insurance page | **Consolidate / review** | Move unique small-business examples/package information into Business hub or substantial SME section. Keep separate only if evidence and unique content justify it. |
| 48 | `/sme-insurance-kenya/checklist/` | SME checklist | **SEO/support / review** | Retain if distinct; otherwise merge into stronger business checklist without losing useful intent. |
| 49 | `/travel-insurance-kenya/` | Main travel insurance | **Primary product** | Retain under Personal; link to Schengen and corporate variants. |
| 50 | `/travel-insurance-kenya/corporate/` | Corporate travel | **SEO/support** | Retain under Business & Corporate/Employee Benefits. |
| 51 | `/travel-insurance-kenya/schengen/` | Schengen travel | **SEO/support** | Retain for specific visa/travel intent; keep requirements current. |
| 52 | `/wiba-insurance-kenya/` | WIBA product | **Primary product** | Retain under Business & Corporate/Employee Benefits. |
| 53 | `/wiba-insurance-kenya/guide/` | WIBA guide | **SEO/support** | Retain as educational support; avoid duplicating product page. |

## Separate functional asset — not included in the 53-page count

- `/motor-insurance-calculator/` is generated from `public/motor-insurance-calculator/index.html`, outside the 53 HTML routes. Treat it as a key conversion tool linked from the homepage, Motor hub and relevant quote journeys.
- `/blog/admin/` is a CMS utility, not a customer-facing page.

## Key findings and cautions

### 1. Advisory services — strongest consolidation case

The business page currently links to four separate service destinations: portfolio review, claims assistance, business risk assessment and tender/RFQ support. Bring these together on the Advisory Services page, but make the expanded content substantial. Each service section should explain:
- What the service covers and the problem it helps solve.
- What Chestnut actually does and what the client receives.
- How the engagement works.
- What information the client should prepare.
- A service-specific enquiry action.

Do not redirect the four existing service URLs until their useful content is merged and traffic/backlink value has been checked.

### 2. Business and SME overlap

The Business Insurance hub already speaks to SMEs, employers, organisations and corporate businesses, and groups property, people, liability, operations and specialist exposures. The SME page repeats some themes but has small-business examples. Consolidate only if those examples and useful FAQs are preserved and search data does not justify a separate landing page.

### 3. Preserve distinct product intent

Do not flatten these into thin generic pages: private car/commercial fleet/PSV; individual/family and group medical; Schengen and corporate travel; WIBA and employer liability; marine and goods in transit; professional indemnity and public liability; fire, burglary and business interruption. Group them in navigation while keeping individual URLs.

### 4. Unbuilt industry destinations

The Business Insurance page links to `/insurance-by-industry/`, `/insurance-for-hotels-kenya/`, `/insurance-for-contractors-kenya/` and `/insurance-for-schools-kenya/`, but these routes are not in the current 53-route generated tree. The SEO cluster map also references industry destinations. Build them only where unique content is justified, or replace/remove the links. Do not leave links pointing to unbuilt destinations.

### 5. Legacy redirects

`MIGRATION.md` records 49 legacy URL mappings and marks several as interim because preferred pages are not built. Reconcile it with approved consolidation. Do not redirect unrelated URLs to the homepage. Use actual search traffic and backlink evidence before changing destinations.

### 6. Product and authority checks

The source content flags insurer availability and provider/authority caveats for some products, particularly financial products. This audit does not establish Chestnut's authority or current ability to distribute every listed product. Confirm before elevating a product or making promotional claims.

### 7. Conversion integration

The Phase 4 plan notes that the form endpoint and GA4 ID are blank in central configuration. A conversion-led homepage is still appropriate, but do not claim enquiries are automatically delivered or analytics are live until configured and tested.

## Implementation sequence

1. Approve architecture; this audit itself removes no URLs.
2. Strengthen homepage conversion hierarchy while preserving the Google-inspired visual concept.
3. Build one substantial Advisory Services page from the four existing service pages.
4. Resolve Business vs SME overlap and simplify discovery/navigation.
5. Group product pages under Personal and Business & Corporate without flattening distinct SEO landing pages.
6. Resolve links to unbuilt industry destinations.
7. Review Search Console, analytics and backlink evidence before redirects/removals.
8. Update internal links, sitemap, redirect register and regression checks only after decisions are approved.

## Non-goals

- No arbitrary target page count.
- No blanket deletion of product pages.
- No redirects to the homepage for unrelated legacy URLs.
- No redesign of the Google-inspired visual concept as part of this audit.
- No changes to other sites, domains or hosting.
- No assumption that every generated page belongs in the main navigation.
