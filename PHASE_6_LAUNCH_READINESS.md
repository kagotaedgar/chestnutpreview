# Phase 6 — Technical SEO, Site-wide QA & Launch Readiness

## Scope

Phase 6 addresses technical and operational issues that can undermine search visibility, content navigation, CMS safety and production launch. It follows the documented SEO audit, migration register, performance audit and conversion audit. This phase does not move the preview onto the production domain or assume that missing third-party credentials are available.

## 6A — Technical SEO and indexation

- Keep the preview protected from indexing.
- Ensure the production CMS administration surface is marked noindex/nofollow.
- Treat public indexability, sitemap inclusion and internal discoverability as related but distinct checks.
- Do not flag deliberately non-indexable utility pages as orphaned public content.
- Resolve broken topic-cluster links and verify supporting guide links on product pages.
- Review canonical hostname and redirects against Search Console and backlink data before launch.

## 6B — Legacy URL migration

- Review all 49 legacy URL mappings in `MIGRATION.md`.
- Preserve valid redirects and avoid homepage redirects.
- Replace interim destinations only after the preferred destination page exists and its content is accurate.
- Verify redirects against production hosting behaviour; GitHub Pages does not process the Netlify-style `_redirects` file.
- Use Search Console, analytics and backlink evidence before changing legacy destinations.

## 6C — CMS and security readiness

- Keep the CMS API behind Cloudflare Access; its Worker rejects unauthenticated API requests.
- Keep CMS admin HTML out of search indexes.
- Configure the production Access application, allowed origins, GitHub token and repository permissions before enabling the CMS.
- Never commit secrets or claim the CMS is production-ready until the Access and Worker configuration is tested in the deployed environment.
- Review privacy, retention and access controls for any lead or editorial data.

## 6D — Performance and hosting

- Run Lighthouse on homepage, motor calculator, quote/contact pages and representative product pages.
- Collect LCP, INP and CLS only from valid lab or field measurements; do not invent scores.
- Confirm production caching, compression, image delivery, font loading and CDN behaviour on the actual host.
- Do not rely on the repository `_headers` file when the selected host does not support it.

## 6E — Launch acceptance

- Build and site checks pass.
- Browser regression passes on desktop and mobile.
- CMS API authentication and write access are tested behind Cloudflare Access.
- Enquiry delivery and analytics are configured and verified before describing forms or conversion tracking as live.
- Canonical host, DNS, redirects, sitemap and robots directives are verified on the production domain.
- Financial-product provider and authority disclosures are confirmed before promotion.
- Preview remains separate from `chestnut.co.ke` until explicitly migrated.

## Initial implementation

- Fixed the burglary product page's duplicate `guides` property, which was overriding its renewal-checklist link with an empty array. The page now retains the intended topic-cluster link.
- Added an explicit `noindex, nofollow` directive to the CMS admin HTML.
- Updated the site checker so deliberately noindex pages are excluded from the public orphan-page audit, while the CMS admin's noindex directive is itself enforced.

These changes are committed to `main`. The final Phase 6 workflow run is the acceptance check for build, site QA, browser regression and preview deployment.
