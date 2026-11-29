# Phase 3E — Performance & Core Web Vitals Audit

## Implemented improvements
- Removed the duplicate Google Fonts CSS `@import` from the stylesheet. Fonts are already requested once from the HTML using a non-blocking stylesheet strategy (print media + onload, with a noscript fallback).
- Kept `app.js` deferred, so it does not block initial HTML parsing.
- Kept image dimensions and loading attributes as automated QA requirements.
- CSS receives a content-hash version in the rendered HTML, reducing stale stylesheet caching.
- Added post-build guardrails to prevent a duplicate external font import from reappearing and to ensure the application script remains deferred.

## Findings
- Generated pages use a non-blocking Google Fonts stylesheet strategy and preconnect to both Google Fonts origins.
- Image markup already includes width and height dimensions and loading/decoding hints in the reviewed generated pages.
- The site's image assets are generally modest in file size; selected generated JPEGs are approximately 70–110 KB. Continue monitoring the largest files and avoid uploading oversized originals.
- The site writes a `_headers` file with cache directives, but GitHub Pages does not generally process this file. Do not rely on those directives for production caching unless the eventual hosting platform supports them.
- The current static preview is GitHub Pages. This audit does not assert real-user Core Web Vitals or Lighthouse scores because no production field data has been collected.

## Measurement required
Before/after launch:
- Run Lighthouse on homepage, motor calculator, quote/contact pages, and representative product pages.
- Collect LCP, INP and CLS (field data when available).
- Verify font loading and image delivery on mobile/slow network.
- Re-run the audit after production hosting is chosen and configured.

## Remaining optimization opportunities
- Consider self-hosting a subset of Montserrat font files if external font latency/privacy trade-offs justify it.
- Use responsive image formats/sizes for the largest hero and card imagery when production hosting supports a practical image pipeline.
- Confirm real caching/compression/CDN behavior on the production host.


## Automated verification
The post-build checker now fails if the stylesheet reintroduces a duplicate Google Fonts import or if the application script loses its `defer` attribute. These checks are included in the normal CI build.
