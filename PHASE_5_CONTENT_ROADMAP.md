# Phase 5 — Content & Organic Growth Roadmap

## 5A — Content audit and search-intent gaps

### Existing strengths
The site already has a broad insurance product architecture and supporting guides for:
- WIBA and employer liability
- Professional indemnity and public liability comparison
- Motor comprehensive vs third-party and motor comparison
- SME and business renewal checklists
- Medical insurance selection
- Group life vs WIBA
- Industry landing pages for hotels, contractors, schools and short-stay accommodation

### Competitor observations
A review of Dawit Insurance's public blog and homepage shows a strong approach to:
- Scenario-led headlines and problem framing
- Timely Kenya-specific topics
- Employer/HR issues and employee benefits
- Sector-specific specialty risk content
- Explaining why insurance matters, then connecting the topic to an advisory CTA

Sources reviewed:
- https://dawitinsurance.co.ke/blog/
- https://dawitinsurance.co.ke/
- https://dawitinsurance.co.ke/category/insurance/

### Content opportunity priorities
Prioritize practical, decision-oriented content that targets a specific Kenyan buyer or operating scenario. Avoid generic articles that merely repeat product definitions.

1. **Hospitality insurance checklist** — high commercial relevance and existing sector landing page; supports hotel/lodge/restaurant outreach. Implemented as `/insurance-for-hotels-kenya/checklist/`.
2. **Hotel business interruption: how to estimate the recovery period** — implemented as `/insurance-for-hotels-kenya/business-interruption-guide/`; supports hospitality property/interruption with careful explanation of policy basis, exclusions and indemnity period.
3. **WIBA for casual, seasonal and contract workers** — practical HR/payroll topic with links to WIBA product and employer guide.
4. **Contractors' insurance before tender submission** — checklist of CAR/EAR, plant, liability, WIBA, PI where design exposure exists, and contract limits.
5. **Professional indemnity claims-made: retroactive date and run-off explained** — high-value professional audience; continuity-focused.
6. **Motor insurance excess, windscreen and loss-of-use benefits** — customer decision support and calculator conversion.
7. **Medical insurance renewal: provider network, sub-limits, waiting periods and claims process** — employer and family intent.
8. **Business insurance for restaurants, salons, shops and pharmacies** — cluster of SME use cases, each with practical risk examples.
9. **Cyber risk for SMEs: what an insurance proposal needs** — disclosure and risk-control education, not fear marketing.
10. **Insurance claims checklist: first 24 hours** — cross-class guide that supports claims assistance conversion.

## 5B — Publishing system
For each new guide:
- Answer the search question in the first paragraph.
- Use one clear Kenya-specific search intent and audience.
- Provide a checklist, examples, decision framework or steps.
- Link to the relevant product page, one or two related guides and a clear CTA.
- Use policy-wording caveats where benefits vary by insurer.
- Avoid unsupported claims, invented statistics and guarantees.
- Add a concise FAQ only where it adds distinct value.
- Update older guides when law, regulation, market practice or product availability changes.

## 5C — Measurement
Once GA4 and Search Console are configured:
- Track impressions, clicks, CTR, query/page performance and leads by landing page.
- Review new content after 30, 60 and 90 days.
- Refresh pages that gain impressions but low CTR or rank near page 2.
- Expand topics that attract qualified enquiries, not just traffic.
- Do not report SEO success solely by article count.

## Recommended initial editorial cadence
- 2 high-quality articles per month.
- One commercial/transactional guide and one educational or timely article.
- Quarterly refresh of the top 10 organic landing pages.
- Build topical clusters rather than publishing unrelated posts.


## First implementation
A hospitality checklist guide has been added and linked from the Hotel & Hospitality industry page. It is the initial content cluster article for Phase 5 and will be validated through the normal build, site checks, browser regression and preview deployment workflow.


## Second implementation
A contractor tender insurance checklist has been added and linked from the Contractors & Construction industry page. It helps readers map tender clauses to insurance classes and evidence requirements, while explicitly advising them to verify the actual tender and contract rather than assuming a standard list.

Both initial content additions are now in the repository. The build, site checks, regression tests and preview deployment will be used as acceptance verification for the new guide routes and internal links.


## Third implementation

A hotel business interruption recovery-period guide has been added at `/insurance-for-hotels-kenya/business-interruption-guide/` and linked from the hospitality industry page. It explains scenario-based restoration timelines, seasonality, the indemnity period, continuing costs, financial information to prepare and policy caveats. The guide deliberately avoids promising compensation for all revenue loss or all closures.


## Workflow note

The three implementation commits in this batch were followed by a final roadmap update so the latest repository state receives a fresh CI/deployment run. Earlier runs were cancelled by the workflow's concurrency setting; the final run is the acceptance check for the batch.


## Fourth implementation — WIBA seasonal workforce guide

Added `/wiba-insurance-kenya/casual-seasonal-workers-guide/`, linked from the existing WIBA employer guide. The article focuses on actual worker duties and employment arrangements, headcount/payroll changes, job categories, work locations, safety induction, reporting and insurer review. It avoids treating the label “casual” as a legal conclusion and includes a general-information caveat.

## Recovery of the hotel interruption guide

The earlier hotel business interruption guide was not present in the current `main` branch despite the industry page linking to it. It has now been restored in the same content batch at `/insurance-for-hotels-kenya/business-interruption-guide/` so the hospitality cluster link is not left pointing to a missing article.

## Fifth implementation — PI claims-made continuity guide

Added `/professional-indemnity-insurance-kenya/claims-made-retroactive-date-run-off/` and linked it from the existing PI guide. It explains claims-made triggers, retroactive dates, continuity when changing insurers, notification obligations and run-off considerations for retirement or cessation. The guide uses policy-dependent caveats and does not imply that prior-acts protection or run-off is automatic. The new route and links are subject to the normal build, site checks, browser regression and preview deployment workflow.
