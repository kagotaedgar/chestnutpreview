# Chestnut Website — Page Architecture Audit

**Repository:** `kagotaedgar/chestnutpreview`  
**Branch reviewed:** `main`  
**Audit date:** 5 December 2026  
**Scope:** 53 generated HTML pages in `dist/`; the standalone motor calculator is also reviewed separately. This is an architecture recommendation, not an instruction to delete URLs.

## Executive assessment

The site has 53 generated pages, but that number alone does not prove that it has too many. The more important issues are overlapping hubs, service pages that fragment a single advisory proposition, product pages that are not clearly grouped, and a homepage that should carry more of the conversion journey.

The recommended model is:

1. **Homepage:** primary conversion hero and route into the right journey.
2. **Four clear discovery areas:** Personal, Business & Corporate, Financial Planning, and Advisory.
3. **Product pages:** retain where a product has a distinct buyer need, search intent or material coverage differences.
4. **Guides:** retain as supporting search content, not as primary navigation destinations.
5. **Utility pages:** quote, contact, privacy and CMS admin remain separate from the commercial navigation.

Do not pursue an arbitrary target page count. A page should be consolidated only when its intent and useful content can be served better elsewhere.

## Recommended navigation architecture

- **Personal:** Motor, Medical, Home, Travel.
- **Business & Corporate:** Business insurance, Property, Employee benefits, Professional & specialty risks, Engineering & projects, Marine & transit, Cyber.
- **Financial Planning:** Money Market Funds, Savings & Education Plans, Pensions & Retirement.
- **Advisory:** Insurance portfolio review, Business risk assessment, Claims assistance, Tender & RFQ support.
- **Resources:** Guides and industry content.
- **About / Contact**
- Persistent primary CTA: **Get a quote**. A secondary **Talk to an advisor** action should be available where appropriate.

The navigation labels are a proposed grouping, not necessarily new landing pages. The homepage should lead with the strongest commercial actions, not reproduce the entire sitemap.

## URL-by-URL decision register

Decision meanings:
- **Retain — primary:** keep as a destination and make discoverable.
- **Retain — SEO/support:** keep the URL and useful content, but do not give it equal prominence in main navigation.
- **Consolidate:** merge genuinely overlapping content into a stronger destination; preserve the old URL through a relevant redirect only after content and SEO checks.
- **Review:** decision depends on Search Console, analytics, backlinks, product availability or content verification.
- **Utility:** retain for its functional purpose, not as a product-discovery page.

| # | Current URL | Current role / observed purpose | Recommended decision | Proposed destination / treatment |
|---:|---|---|---|---|
| 1 | `/` | Homepage; broad brand and product discovery | **Retain — primary; strengthen** | Conversion-led homepage: clear proposition, quote/advisor CTAs, four discovery journeys, motor calculator entry, trust evidence and concise advisory introduction. |
| 2 | `/personal-insurance/` | Personal insurance hub | **Retain — primary** | Personal hub for Motor, Medical, Home and Travel. Avoid duplicating full product explanations here. |
| 3 | `/business-insurance-kenya/` | Main business insurance hub with cover categories, sectors, process and FAQs | **Retain — primary** | Main Business & Corporate hub. Clarify how SMEs and larger organisations find the right cover. |
| 4 | `/sme-insurance-kenya/` | SME package and small-business risk page | **Consolidate / review** | Move its unique small-business examples, package explanation and FAQs into the business hub or a substantial SME section. Retain separate SEO page only if query/backlink evidence and unique content justify it. |
| 5 | `/insurance-solutions/` | Broad solutions/audience directory | **Review; likely reposition** | Avoid a second generic product directory. Either make it a concise audience selector or remove it from primary navigation after checking inbound links and SEO value. |
| 6 | `/insurance-advisory-services/` | Advisory services overview | **Retain — primary within Advisory; expand** | One substantial advisory page with detailed expandable sections for each service, deliverables, process, information needed and service-specific enquiry actions. |
| 7 | `/insurance-portfolio-review/` | Standalone advisory service | **Consolidate** | Merge unique content into the portfolio-review section on `/insurance-advisory-services/`; redirect only after review of backlinks and search data. |
| 8 | `/business-risk-assessment/` | Standalone advisory service | **Consolidate** | Merge into the business-risk-assessment section on the advisory page. |
| 9 | `/claims-assistance/` | Standalone claims support service | **Consolidate / review** | Merge service proposition into Advisory. Keep claims guides as separate SEO resources. If this URL has valuable claims search traffic, retain a deeper supporting page. |
| 10 | `/insurance-tender-support/` | Standalone tender/RFQ advisory service | **Consolidate** | Merge into Advisory with a detailed tender-support section and a clear enquiry route. |
| 11 | `/financial-products/` | Hub for non-insurance financial products | **Retain — primary** | Separate financial planning area; do not mix with insurance navigation or imply products are issued/managed by Chestnut without confirmed authority/provider arrangements. |
| 12 | `/money-market-funds-kenya/` | MMF information page | **Retain — SEO/support** | Keep under Financial Planning. Distinct search intent; verify distribution/authority disclosures before promotional claims. |
| 13 | `/savings-and-education-plans-kenya/` | Savings and education plan information | **Retain — SEO/support; review disclosure** | Keep under Financial Planning. Confirm provider and intermediary role before promoting. |
| 14 | `/pension-and-retirement-planning-kenya/` | Pension and annuity information | **Retain — SEO/support; review disclosure** | Keep under Financial Planning. Confirm provider and authority arrangements. |
| 15 | `/motor-insurance-kenya/` | Main motor insurance page | **Retain — primary product** | Main Motor landing page; strong direct route to calculator and quote journey. |
| 16 | `/motor-insurance-kenya/private-car/` | Private car motor subpage | **Retain — SEO/support** | Keep as a specific private-car intent page; link to calculator and main Motor page. No need for a separate main-navigation item. |
| 17 | `/motor-insurance-kenya/commercial-fleet/` | Commercial fleet page | **Retain — SEO/support** | Keep for fleet/commercial buyer intent; route to an advisor or fleet enquiry rather than consumer calculator if not supported. |
| 18 | `/motor-insurance-kenya/psv/` | PSV/taxi motor page | **Retain — SEO/support** | Keep as a distinct vehicle-use page; not a top-level navigation item. |
| 19 | `/medical-insurance-kenya/` | Main medical insurance page | **Retain — primary product** | Medical landing page with individual/family and group pathways. |
| 20 | `/medical-insurance-kenya/individual-family/` | Individual and family medical page | **Retain — SEO/support** | Keep because individual/family and group medical have materially different audiences and information needs. |
| 21 | `/medical-insurance-kenya/group/` | Group medical page | **Retain — SEO/support** | Keep for employer/HR search intent and group scheme requirements. |
| 22 | `/home-insurance-kenya/` | Home/domestic package product page | **Retain — primary product** | Discoverable under Personal. |
| 23 | `/travel-insurance-kenya/` | Main travel insurance page | **Retain — primary product** | Discoverable under Personal; route to Schengen and corporate variants where relevant. |
| 24 | `/travel-insurance-kenya/schengen/` | Schengen visa travel page | **Retain — SEO/support** | Keep for specific visa/travel search intent; update requirements when authoritative rules change. |
| 25 | `/travel-insurance-kenya/corporate/` | Corporate travel page | **Retain — SEO/support** | Keep under Business & Corporate/Employee Benefits; distinct employer use case. |
| 26 | `/business-property-insurance/` | Business property hub | **Retain — product hub** | Keep under Business & Corporate as a meaningful property cluster; avoid repeating the whole Business Insurance page. |
| 27 | `/business-property-insurance/fire/` | Fire and allied perils page | **Retain — SEO/support** | Distinct cover/search intent; link to property hub. |
| 28 | `/business-property-insurance/burglary/` | Burglary page | **Retain — SEO/support** | Distinct cover/search intent; retain restored renewal-checklist topic link. |
| 29 | `/business-property-insurance/business-interruption/` | Business interruption page | **Retain — SEO/support** | Distinct and commercially important risk; keep its own explanation and related guides. |
| 30 | `/wiba-insurance-kenya/` | WIBA product page | **Retain — primary product** | Under Business & Corporate/Employee Benefits; statutory work injury search intent. |
| 31 | `/employers-liability-insurance-kenya/` | Employer liability page | **Retain — SEO/support** | Keep separate from WIBA because the page explains a different liability exposure; cross-link and clarify distinction. |
| 32 | `/group-life-insurance-kenya/` | Group life product page | **Retain — SEO/support** | Place under Employee Benefits; distinguish from WIBA and group medical. |
| 33 | `/professional-indemnity-insurance-kenya/` | Professional indemnity product page | **Retain — primary specialist product** | Place under Professional & Specialty Risks; keep dedicated search destination. |
| 34 | `/public-liability-insurance-kenya/` | Public liability product page | **Review** | The page exists and supports comparison content. Keep as SEO/support unless product offering/positioning is intentionally withdrawn; do not put in primary navigation by default. |
| 35 | `/cyber-insurance-kenya/` | Cyber insurance page | **Retain — SEO/support** | Under Business & Corporate/Specialty Risks. Distinct risk and growing educational need; verify product availability and wording. |
| 36 | `/directors-officers-insurance-kenya/` | D&O product page | **Retain — SEO/support** | Under Corporate/Specialty Risks; distinct board/director audience. |
| 37 | `/employers-liability-insurance-kenya/` | Employer liability | **Already counted at #31** | One URL only; avoid duplicate entries in navigation. |
| 38 | `/contractors-all-risks-insurance-kenya/` | Contractors all risks page | **Retain — SEO/support** | Under Engineering & Projects; distinct contract works intent. |
| 39 | `/contractors-plant-machinery-insurance-kenya/` | Contractors plant and machinery page | **Retain — SEO/support** | Under Engineering & Projects; distinct equipment exposure. |
| 40 | `/engineering-insurance-kenya/` | Engineering insurance page | **Retain — product hub / review content** | Clarify whether this is a true engineering hub or a single product explanation. Keep if it meaningfully covers engineering classes beyond CAR and plant. |
| 41 | `/marine-insurance-kenya/` | Marine insurance page | **Retain — SEO/support** | Under Business & Corporate/Marine & Transit; distinct cargo/marine intent. |
| 42 | `/goods-in-transit-insurance-kenya/` | Goods in transit page | **Retain — SEO/support** | Separate from marine cargo where road/land transit intent and cover differ. |
| 43 | `/personal-accident-insurance-kenya/` | Personal accident product page | **Review; keep out of main navigation** | User-facing product lineup previously prioritised Medical instead of Personal Accident. Preserve URL pending traffic/backlink review; decide whether to maintain as legacy SEO information or redirect to a genuinely relevant destination. |
| 44 | `/insurance-guides/` | Guides index | **Retain — Resources** | Main educational library; not a top-level commercial CTA. |
| 45 | `/insurance-guides/comprehensive-vs-third-party-motor-insurance/` | Motor comparison guide | **Retain — SEO/support** | Keep; link to motor page and calculator. |
| 46 | `/insurance-guides/public-liability-vs-professional-indemnity/` | Liability comparison guide | **Retain — SEO/support** | Keep; supports two distinct product pages and helps clarify their differences. |
| 47 | `/professional-indemnity-insurance-kenya/guide/` | PI guide | **Retain — SEO/support** | Keep as educational support for PI; avoid duplicating product-page copy. |
| 48 | `/wiba-insurance-kenya/guide/` | WIBA guide | **Retain — SEO/support** | Keep as educational support; links to WIBA and related employer benefits. |
| 49 | `/business-insurance-kenya/renewal-checklist/` | Business renewal checklist | **Retain — SEO/support** | Keep; practical lead-in to business insurance/advisory review. |
| 50 | `/sme-insurance-kenya/checklist/` | SME checklist | **Retain / consolidate after review** | Keep if it offers a distinct checklist; otherwise merge into the business renewal/checklist resource without losing useful search intent. |
| 51 | `/about/` | About/company information | **Retain — utility/trust** | Keep accessible from footer and navigation; strengthen evidence of experience, role and credentials. |
| 52 | `/contact-us/` | Contact details and enquiry route | **Retain — utility/conversion** | Keep; make contact options consistent with site-wide CTAs. |
| 53 | `/get-a-quote/` | Quote/enquiry flow | **Retain — primary conversion utility** | Keep as the dedicated enquiry destination; ensure form delivery is configured before claiming online submission works. |
| 54 | `/privacy/` | Privacy policy | **Retain — legal utility** | Keep in footer; verify actual data collection and retention statements against implemented services. |
| 55 | `/business-risk-assessment/` | Advisory service | **Already counted at #8** | Single route; proposed consolidation into Advisory. |
| 56 | `/claims-assistance/` | Advisory service | **Already counted at #9** | Single route; proposed consolidation into Advisory. |
| 57 | `/insurance-portfolio-review/` | Advisory service | **Already counted at #7** | Single route; proposed consolidation into Advisory. |
| 58 | `/insurance-tender-support/` | Advisory service | **Already counted at #10** | Single route; proposed consolidation into Advisory. |

**Inventory reconciliation note:** the generated tree at the time of review contains 53 HTML pages, while the table above initially exposes duplicate references for advisory URLs and includes an extra privacy/utility route. The exact machine-generated inventory is listed below and is the source of truth for route count. The numbered table is a working decision register, not a claim that all rows are unique.

## Exact generated page inventory (source of truth)

The current generated tree contains these 53 HTML routes:

1. `/about/`
2. `/business-insurance-kenya/`
3. `/business-insurance-kenya/renewal-checklist/`
4. `/business-property-insurance/burglary/`
5. `/business-property-insurance/business-interruption/`
6. `/business-property-insurance/fire/`
7. `/business-property-insurance/`
8. `/business-risk-assessment/`
9. `/claims-assistance/`
10. `/contact-us/`
11. `/contractors-all-risks-insurance-kenya/`
12. `/contractors-plant-machinery-insurance-kenya/`
13. `/cyber-insurance-kenya/`
14. `/directors-officers-insurance-kenya/`
15. `/employers-liability-insurance-kenya/`
16. `/engineering-insurance-kenya/`
17. `/financial-products/`
18. `/get-a-quote/`
19. `/goods-in-transit-insurance-kenya/`
20. `/group-life-insurance-kenya/`
21. `/home-insurance-kenya/`
22. `/`
23. `/insurance-advisory-services/`
24. `/insurance-guides/comprehensive-vs-third-party-motor-insurance/`
25. `/insurance-guides/`
26. `/insurance-guides/public-liability-vs-professional-indemnity/`
27. `/insurance-portfolio-review/`
28. `/insurance-solutions/`
29. `/insurance-tender-support/`
30. `/marine-insurance-kenya/`
31. `/medical-insurance-kenya/group/`
32. `/medical-insurance-kenya/`
33. `/medical-insurance-kenya/individual-family/`
34. `/money-market-funds-kenya/`
35. `/motor-insurance-kenya/commercial-fleet/`
36. `/motor-insurance-kenya/`
37. `/motor-insurance-kenya/private-car/`
38. `/motor-insurance-kenya/psv/`
39. `/pension-and-retirement-planning-kenya/`
40. `/personal-accident-insurance-kenya/`
41. `/personal-insurance/`
42. `/privacy/`
43. `/professional-indemnity-insurance-kenya/guide/`
44. `/professional-indemnity-insurance-kenya/`
45. `/public-liability-insurance-kenya/`
46. `/savings-and-education-plans-kenya/`
47. `/sme-insurance-kenya/checklist/`
48. `/sme-insurance-kenya/`
49. `/travel-insurance-kenya/corporate/`
50. `/travel-insurance-kenya/`
51. `/travel-insurance-kenya/schengen/`
52. `/wiba-insurance-kenya/guide/`
53. `/wiba-insurance-kenya/`

The standalone motor calculator is generated from `public/motor-insurance-calculator/index.html`, not included in the 53 HTML page routes above. The CMS admin is a non-public utility and is not part of the customer page architecture.

## Important findings and cautions

### 1. Advisory services have the clearest consolidation case

The business hub currently links to four separate advisory destinations: portfolio review, claims assistance, risk assessment and tender support. The advisory page should become the single, detailed service destination with expandable sections. The current individual pages should not be redirected until their useful content has been merged and their search/backlink value checked.

### 2. Business and SME overlap

The business hub already speaks to SMEs and lists broad property, people, liability, operations and specialist risks. The SME page repeats many of those themes but has useful small-business examples. Consolidation is plausible, but the SME page should only be retired if the business hub absorbs its unique material and search data does not justify a separate landing page.

### 3. Keep distinct product intent

Motor private-car, commercial fleet and PSV; individual/family and group medical; Schengen and corporate travel; WIBA and employer liability; marine and goods-in-transit; and professional indemnity and public liability answer materially different questions. These pages can be visually grouped without being collapsed into one thin generic page.

### 4. The business-property cluster is useful

Fire, burglary and business interruption have distinct exposures and search intent. Keep their supporting pages and link them clearly to the property hub. Avoid presenting every subpage as a top-level navigation item.

### 5. Industry pages are not in the current 53-page generated inventory

The business page links to `/insurance-by-industry/`, `/insurance-for-hotels-kenya/`, `/insurance-for-contractors-kenya/` and `/insurance-for-schools-kenya/`, but those routes are not in the current generated tree inventory. The SEO cluster map also references them. This is a broken architecture promise that needs a separate decision: build the industry hub/pages where there is genuinely unique content, or remove/replace those links. Do not leave links pointing to unbuilt destinations.

### 6. Legacy migration file is provisional

`MIGRATION.md` records 49 legacy URLs and explicitly marks several destinations as interim because preferred pages are not built. The architecture changes must be reconciled with that migration register. Do not redirect legacy URLs to a generic homepage. Preserve the closest relevant content and verify old-page search traffic/backlinks before changing destinations.

### 7. Some product routes need availability/authority confirmation

The repository's own content includes caveats about insurer availability and, for financial products, provider/authority arrangements. The architecture audit does not validate whether Chestnut is authorised or currently able to distribute every listed product. Confirm this before elevating a product in navigation or making promotional claims.

### 8. Form and conversion readiness

The repository's Phase 4 plan notes that the form endpoint and GA4 ID are blank in central configuration. The homepage can be designed around conversion, but the team should not claim enquiries are automatically delivered or analytics are live until those integrations are configured and tested.

## Implementation order

1. **Approve architecture only.** No URLs removed yet.
2. Strengthen homepage conversion hierarchy while preserving the existing visual concept.
3. Build out the single Advisory Services page using the strongest content from the four service pages.
4. Decide Business vs SME overlap and update discovery/navigation.
5. Group product discovery under Personal and Business & Corporate without flattening distinct SEO landing pages.
6. Resolve missing industry routes linked from the Business page.
7. Review Search Console, analytics and backlink data before any redirect/removal.
8. Update sitemap, internal links, redirects and regression tests only after the consolidation decisions are approved.

## Explicit non-goals

- No arbitrary target page count.
- No blanket deletion of product pages.
- No redirecting unrelated legacy URLs to the homepage.
- No rewriting of the Google-inspired visual concept as part of this audit.
- No changes to the live domain or unrelated infrastructure.
- No assumption that every generated page belongs in the main navigation.
