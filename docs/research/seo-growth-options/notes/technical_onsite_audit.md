# Technical and on-page SEO audit of www.idsierra.net (state on 2026-12-23)

Method, so the writer can judge the evidence: about 50 light `curl` requests to the live site on 2026-12-23 between 10:56 and 11:10 UTC (18 HTML pages, robots.txt, sitemap.xml, llms files, assets, redirect and 404 probes), parsed locally; the repo at `the repo root` read without changes; the local `dist/` build used for the full 36-page link graph. The local checkout is at commit `cdc84cf`; `git ls-remote` shows `origin/main` at `cf43d11`, one commit ahead, and the live site matches the newer commit: the only difference found on 9 compared pages is the opening hours ("Lunes a domingo" live, "Lunes a viernes" locally). File and line numbers below refer to the local checkout. Each item is tagged **[DEFECT]** (verified against a primary rule), **[WEAK]** (verified observation, rule is a recommendation) or **[OPTIONAL]**. Effort: S = under 1 hour, M = half a day, L = more than a day. "Benefit" lines are my expectation, not a measured effect.

## 1. Crawl and index basics: robots.txt, sitemap, status codes, redirects, headers

### Takeaway
The crawl basics are sound (real 404s, one canonical host, consistent no-trailing-slash URLs in sitemap, canonical and internal links, valid robots.txt). What is left is small: sitemap `lastmod` is missing on 26 of 33 URLs and understated on the 7 blog URLs, clean-URL HTML is served with no `Cache-Control` although the config intends `no-cache`, compression is gzip only, and the HTTP to HTTPS hop is a 302 issued by Google's front end.

### Cited Findings

**Verified as correct (no action)**
- robots.txt returns 200 `text/plain`, allows everything (`User-agent: *` / `Allow: /`), names 7 AI user agents explicitly and declares `Sitemap: https://www.idsierra.net/sitemap.xml`. The explicit AI groups are redundant with `*` but harmless — [live robots.txt](https://www.idsierra.net/robots.txt)
- Unknown URLs return a real `HTTP/2 404` with the custom page, `cache-control: no-cache` and `<meta name="robots" content="noindex, follow">` (tested `/esta-pagina-no-existe-xyz`, `/servicios/no-existe`, `/ZONAS/Galapagar`, `/favicon.ico`). No soft 404 — [live 404 example](https://www.idsierra.net/servicios/no-existe)
- Sitemap: 33 `<loc>` entries = 36 prerendered routes minus the two `noindex` legal pages and `/404`; all are `https://www.` and without trailing slash, identical to the `<link rel="canonical">` of the 18 pages fetched and to every internal `href` in the build — [live sitemap](https://www.idsierra.net/sitemap.xml)
- Trailing slash and legacy variants are redirected with one 301: `/zonas/galapagar/` -> `/zonas/galapagar`, `/es/servicios` -> `/servicios`, `/es` -> `/`; `https://idsierra.net/` -> 301 -> `https://www.idsierra.net/` — [live site](https://www.idsierra.net/zonas/galapagar/) (repo: `nginx.conf:13-15, 23-27`)
- A tracking parameter does not create a second indexable URL: `/servicios?utm_source=test` returns 200 with the clean canonical in the HTML — [live page](https://www.idsierra.net/servicios?utm_source=test). Google lists redirects and `rel="canonical"` as strong signals and sitemap inclusion as a weak one, and asks that they agree — [Google, consolidate duplicate URLs](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)
- HTTP/2 is served; response headers include `x-content-type-options: nosniff`, `referrer-policy: strict-origin-when-cross-origin`, `permissions-policy: camera=(), microphone=(), geolocation=()`, `strict-transport-security: max-age=31536000`; `etag` and `last-modified` are present on HTML — [live home](https://www.idsierra.net/). Google's crawlers revalidate with `ETag`/`If-None-Match` and `Last-Modified`, prefer `ETag`, and use HTTP/1.1 and HTTP/2 only — [Google crawler overview](https://developers.google.com/crawling/docs/crawlers-fetchers/overview-google-crawlers)

**C1 [WEAK] Sitemap `lastmod` missing on 26 URLs and stale on the 7 that have it**
- Observed: only `/blog` and the 6 articles carry `<lastmod>` (2026-10-30 to 2026-12-12); home, 9 service pages, 10 zone pages, audience pages, about and contact have none. Every URL carries `<changefreq>` and `<priority>` — [live sitemap](https://www.idsierra.net/sitemap.xml) (repo: `src/entry-server.tsx:117-157`; the comment on line 151 explains the choice). The article dates were not moved when the article text was reworded on 2026-12-23 (repo git log: commit `832f1a6 feat(copy): reword the zone pages, the blog and the About page`).
- Rule: "Google uses the `<lastmod>` value if it's consistently and verifiably" accurate, and "Google ignores `<priority>` and `<changefreq>` values" — [Google, build a sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap). Bing: "changefreq and priority are ignored by Bing"; use "ISO 8601 date formatting for lastmod values, including both the date and time"; "Avoid setting lastmod to the time your sitemap was generated unless the content on that URL was actually updated"; lastmod helps Bing "prioritize URLs for recrawling and reindexing" (post dated 2025-07-31) — [Bing Webmaster Blog](https://blogs.bing.com/webmaster/July-2025/Keeping-Content-Discoverable-with-Sitemaps-in-AI-Powered-Search)
- Fix: one real `updatedAt` per service, zone, article and static page in the data files, used for sitemap `lastmod`, `dateModified` and a visible "Actualizado" date; drop `changefreq`/`priority`.
- Benefit: faster recrawl of the pages just rewritten, mainly on Bing. Effort: S-M.

**C2 [DEFECT, low SEO impact] Clean-URL HTML and root static files have no `Cache-Control`**
- Observed: `GET /` and `GET /servicios` return no `cache-control` header, while `GET /index.html` and `GET /zonas/galapagar/index.html` return `cache-control: no-cache`. `og-image.png`, `favicon.svg`, `apple-touch-icon.png`, `robots.txt` and `sitemap.xml` also have none. Hashed assets are correct: `cache-control: max-age=31536000` plus `public, immutable` — [live home](https://www.idsierra.net/), [live /index.html](https://www.idsierra.net/index.html), [live JS asset](https://www.idsierra.net/assets/index-DY4EJe5E.js)
- Cause in the repo: `nginx.conf:31-38` sets `no-cache` only in `location ~* \.html$`; prerendered routes are served by `location /` through `try_files $uri $uri/index.html` (`nginx.conf:52-58`), which does not pass through the `.html` location. The comment on line 31 ("Never cache HTML documents so new Cloud Run deployments appear immediately") states an intent the live headers do not meet.
- Rule: without explicit freshness, caches fall back to heuristic caching; Google's crawlers support "heuristic HTTP caching as defined by the HTTP caching standard" and say other caching directives are not supported — [Google crawler overview](https://developers.google.com/crawling/docs/crawlers-fetchers/overview-google-crawlers). web.dev asks for an "efficient cache-control policy" on resources — [web.dev, optimize LCP](https://web.dev/articles/optimize-lcp)
- Fix: add the `no-cache` header to `location /` for documents and a moderate `max-age` for the root static files.
- Benefit: visitors and link-preview bots always get the current HTML after a deploy. Effort: S.

**C3 [WEAK] gzip only, no Brotli**
- Observed: a request with `Accept-Encoding: br, gzip` is answered with `content-encoding: gzip` — [live home](https://www.idsierra.net/) (repo: `nginx.conf:17-20`, stock `nginx:1.27-alpine` image in `Dockerfile:12`). Sizes measured: JS 431,332 bytes raw / 147,613 gzip; CSS 38,090 / 9,351; home HTML 80,724 / 19,393.
- Rule: "you should use Brotli because it can reduce the file size of the resources more than the other compression algorithms"; "Use GZIP as a fallback to Brotli" — [Chrome for Developers, text compression](https://developer.chrome.com/docs/lighthouse/performance/uses-text-compression). Google's crawlers accept gzip, deflate and Brotli — [Google crawler overview](https://developers.google.com/crawling/docs/crawlers-fetchers/overview-google-crawlers)
- Benefit: smaller transfers for the one large JS file; not a ranking item by itself. Effort: S-M (precompress `.br` at build time and serve with a Brotli-enabled nginx image, or move to a host that does it).

**C4 [OPTIONAL] HTTP to HTTPS is a 302 and the bare-domain HTTP chain has two hops**
- Observed: `http://idsierra.net/` -> `302` -> `https://idsierra.net/` -> `301` -> `https://www.idsierra.net/` -> 200; `http://www.idsierra.net/` -> `302` -> `https://www.idsierra.net/`. The 302 carries `server: Google Frontend` — [live site](http://idsierra.net/)
- Rule: for temporary redirects "the indexing pipeline doesn't use the redirect as a signal that the redirect target should be canonical" — [Google, redirects](https://developers.google.com/search/docs/crawling-indexing/301-redirects); but "Google prefers HTTPS pages over equivalent HTTP pages as canonical" — [Google, consolidate duplicate URLs](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)
- Benefit: negligible for Google; only relevant if old `http://` backlinks exist. Effort: M-L (needs a different front end, see P5).

**C5 [OPTIONAL] HSTS cannot be preloaded as sent**
- Observed: `strict-transport-security: max-age=31536000`, no `includeSubDomains`, no `preload` — [live home](https://www.idsierra.net/) (repo: `nginx.conf:37, 47, 56`)
- Rule: preload needs "The `includeSubDomains` directive must be specified" and "The `preload` directive must be specified"; "inclusion in the preload list cannot easily be undone" — [hstspreload.org](https://hstspreload.org/)
- Benefit: security hardening only, no search effect. Effort: S, but every subdomain must then be HTTPS for good.

**C6 [OPTIONAL] `/index.html` variants answer 200**
- Observed: `/index.html` and `/zonas/galapagar/index.html` return 200 with the same body as the clean URL; the canonical tag inside points to the clean URL — [live /index.html](https://www.idsierra.net/index.html)
- Rule: "When linking within your site, link to the canonical URL rather than a duplicate URL"; redirects are the strongest consolidation signal — [Google, consolidate duplicate URLs](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)
- Benefit: removes a duplicate URL surface nobody links to today. Effort: S (one nginx rewrite).

### Inferences
- The 302 in C4 is produced by Google's front end before the request reaches nginx: `nginx.conf` has no HTTP to HTTPS rule and the response carries `server: Google Frontend`. It cannot be changed in this repo.
- After each deploy the previous build's hashed JS/CSS files no longer exist in the new container (`Dockerfile:17` copies only the new `dist`). A browser that reuses heuristically cached HTML (C2) could request a removed asset and show an unstyled or non-interactive page. Not reproduced.
- HTTP/3 is probably not offered: no `alt-svc` header in any response. The local curl has no HTTP/3 support, so this was not tested directly. It has no effect on Google crawling, which uses HTTP/1.1 and HTTP/2 per the crawler doc cited above.

### Gaps
- Index coverage, sitemap processing status and crawl stats live in Google Search Console and Bing Webmaster Tools; no access, not checked.
- Cold-start latency of the Cloud Run service (minimum instances unknown). Only warm requests were timed: TTFB 0.13-0.16 s from one machine.
- The Bing Webmaster Guidelines page (`bing.com/webmasters/help/webmaster-guidelines-30fba23a`) renders with JavaScript and returned no text to the fetch tool. Bing statements above come from Bing's own blog post of July 2025; a secondary report says the guidelines were reworded in February 2026 to cover Copilot and grounding — [Search Engine Roundtable](https://www.seroundtable.com/bing-webmaster-guidelines-updated-41002.html) (secondary source, not verified on Bing's page).

## 2. Structured data: what each page type emits and what Google's current docs ask for

### Takeaway
The JSON-LD is valid JSON and broadly complete for a local business, but its only rich-result payoff left is breadcrumbs and article dates: FAQ rich results ended for all sites on 2026-05-07, so the 20 FAQPage blocks no longer change how results look. The real gaps are in the article markup (generic image, organisation-only author, `dateModified` never updated, dates without time zone) and in identity fields (`legalName` unverified, no tax ID, a single `sameAs`).

### Cited Findings

**Inventory (live, all 36 routes; counted in the build, spot-checked on 14 live pages)**
- Every page: one `<script id="structured-data" type="application/ld+json">` with an `@graph`. Node counts across 36 pages: `["ComputerStore","ProfessionalService"]` organisation node 36, `BreadcrumbList` 34, `Service` 21, `FAQPage` 20, `BlogPosting` 6, `CollectionPage` 2, `WebSite` 1, `AboutPage` 1, `ContactPage` 1, `Blog` 1 — [live home](https://www.idsierra.net/) (repo: `src/utils/seo.ts:133-643`)
- Home: organisation + `WebSite` + `FAQPage` (5 questions). Service page: organisation + `Service` (`serviceType`, `provider`, `areaServed` 20 cities) + `FAQPage` (1-4 questions) + `BreadcrumbList` — [live service page](https://www.idsierra.net/servicios/reparacion-mantenimiento). Zone page: organisation + `Service` (`areaServed` = the zone's towns) + `FAQPage` (1-3) + `BreadcrumbList` — [live zone page](https://www.idsierra.net/zonas/galapagar). Article: organisation + `BlogPosting` + `BreadcrumbList` — [live article](https://www.idsierra.net/blog/cuando-cambiar-disco-duro-por-ssd-nvme). Contact: organisation + `ContactPage` + `BreadcrumbList`. About: organisation + `AboutPage` + `BreadcrumbList`. `/particulares` and `/empresas`: organisation + `Service` + `BreadcrumbList`. Legal pages: organisation + `BreadcrumbList`. 404: organisation only.
- Organisation node (live): `name`, `legalName`, `alternateName` (4), `description`, `url`, `foundingDate` 2004-04-03, `telephone` +34616991741, `email`, `priceRange` "€€", `logo` (180x180 PNG), `image` (1200x630 PNG), `hasMap`, `sameAs` (1 URL, the same Google Maps link), `address` (full `PostalAddress`), `geo` (7 decimals), `areaServed` (20 cities + Comunidad de Madrid + España), `knowsAbout`, `openingHoursSpecification` Monday-Sunday 08:30-20:30, `contactPoint` (3), `hasOfferCatalog` (9 services). No `aggregateRating`, no `review` — [live home](https://www.idsierra.net/)

**What is already in line with Google's docs**
- LocalBusiness: required are only `name` and `address`; recommended `geo` with "at least 5 decimal places", `openingHoursSpecification`, `priceRange` "shorter than 100 characters", `telephone` with country code, `url` — all present — [Google, LocalBusiness](https://developers.google.com/search/docs/appearance/structured-data/local-business)
- No self-published star ratings: "If the entity that's being reviewed controls the reviews about itself, their pages that use `LocalBusiness`" or "any other type of `Organization` structured data are ineligible for star review feature"; also "Don't aggregate reviews or ratings from other websites" — [Google, review snippet](https://developers.google.com/search/docs/appearance/structured-data/review-snippet). Correct to leave out; copying the Google Maps rating into markup would break the second rule.
- Breadcrumbs: at least two `ListItem`s with `position`, `name`, `item`; breadcrumb display "is available on desktop in all regions and languages" — [Google, breadcrumb](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb). A visible breadcrumb (`<nav aria-label="Migas de pan">`) exists on every page except home.
- Logo "112x112px, at minimum" (site: 180x180) — [Google, Organization](https://developers.google.com/search/docs/appearance/structured-data/organization)
- `@type`: schema.org has `ComputerStore` (a `Store`) but no computer-repair type: `https://schema.org/ComputerRepair` and `/ElectronicsRepair` return 404 — [schema.org ComputerStore](https://schema.org/ComputerStore). Google: use the "most specific `LocalBusiness` sub-type possible"; multiple types go in an array — [Google, LocalBusiness](https://developers.google.com/search/docs/appearance/structured-data/local-business). The current pair is defensible.

**Status of FAQ and HowTo rich results (late 2026)**
- Google's changelog: 2026-05-08 "Deprecating the FAQ rich result feature ... This feature will no longer appear in Google Search starting May 7, 2026"; 2026-06-15 "Removing documentation for the FAQ rich result feature ... no longer shown in Google Search results". The old FAQ doc URL now answers `301` to `/search/updates#removing-faq-rich-result` (checked with curl) — [Google Search documentation updates](https://developers.google.com/search/updates)
- Before that, since August 2023, FAQ rich results were limited to "well-known, authoritative government and health websites", and How-To: "Google Search no longer shows How-to rich results on desktop, which means this result type is now deprecated" (effective 2023-09-13). The same post: "there's no need to proactively remove it" and "This should not be considered a ranking change" (2023 source, older than the preferred window) — [Google Search Central blog, 2023-08](https://developers.google.com/search/blog/2023/08/howto-faq-changes)
- Trade coverage adds that Search Console and Rich Results Test support for FAQ was removed in June 2026 and the API field in August 2026; this was not found on Google's own page in this session — [Search Engine Land](https://searchengineland.com/google-to-no-longer-support-faq-rich-results-476957) (secondary)
- Also in 2026: practice-problem markup docs removed (2026-01-06); for AI features "there's no special schema.org markup you need to add" and structured data is not required, though "it's a good idea to continue using it as part of your overall SEO strategy" — [Google, AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)

**S1 [WEAK] Article image is the same generic share graphic on all 6 posts**
- Observed: `BlogPosting.image` = `https://www.idsierra.net/og-image.png` on every article, and `og:image` is that same file on all 36 pages — [live article](https://www.idsierra.net/blog/cuando-cambiar-disco-duro-por-ssd-nvme) (repo: `src/utils/seo.ts:511` falls back to the default because no article or service sets `image`; `src/types/site.ts:24, 70`).
- Rule: "Use images that are relevant to the article, rather than logos or captions"; provide "multiple high-resolution images" with "minimum of 50K pixels" in "16x9, 4x3, and 1x1" — [Google, Article](https://developers.google.com/search/docs/appearance/structured-data/article). Preferred-image guidance: "Avoid using a generic image (for example, your site logo)"; Google uses `primaryImageOfPage` and `og:image` to pick previews — [Google Images best practices](https://developers.google.com/search/docs/appearance/google-images)
- Note for the fix: `scripts/prerender.mjs:79-97` rewrites `og:image`, `og:image:secure_url` and `og:image:alt` per route but not `og:image:width`, `og:image:height`, `og:image:type` (static in `index.html:37-39`), so a per-page image with other dimensions would be mislabelled.
- Benefit: thumbnails next to article results and in Discover-type surfaces; better link previews. Effort: M (needs real pictures, see section 5).

**S2 [WEAK] Article author is the organisation; no person, no author page**
- Observed: `"author": {"@id": "https://www.idsierra.net/#organization"}`; visible byline "Por Equipo técnico ID Sierra · Soporte de hardware en Galapagar" — [live article](https://www.idsierra.net/blog/cuando-cambiar-disco-duro-por-ssd-nvme) (repo: `src/utils/seo.ts:533`, `src/data/siteData.ts:506-507`).
- Rule: `author` may be `Person` or `Organization`; Google "strongly recommend[s] using the `type` and `url` (or `sameAs`) properties" and "Make sure that all the authors that are presented as authors on the web page are also included in markup" — [Google, Article](https://developers.google.com/search/docs/appearance/structured-data/article). Helpful-content questions: "Do pages carry a byline, where one might be expected?", "Do bylines lead to further information about the author or authors involved" — [Google, creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
- Benefit: clearer authorship for readers and for systems judging trust. Effort: S for markup, plus an author section on the About page.

**S3 [DEFECT] `dateModified` never differs from `datePublished`, and dates carry no time zone**
- Observed: `"datePublished":"2026-12-12","dateModified":"2026-12-12"` — [live article](https://www.idsierra.net/blog/cuando-cambiar-disco-duro-por-ssd-nvme) (repo: `src/utils/seo.ts:529-530` writes `article.isoDate` into both). The article text changed on 2026-12-23 (repo git log, commit `832f1a6`).
- Rule: `dateModified` is "The date and time the article was most recently modified, in ISO 8601 format"; "We recommend that you provide timezone information; otherwise, we will default to the timezone used by Googlebot" — [Google, Article](https://developers.google.com/search/docs/appearance/structured-data/article). "Ensure that the date (and optional time and timezone) match between the equivalent user-visible and structured values" — [Google, publication dates](https://developers.google.com/search/docs/appearance/publication-dates)
- Benefit: correct dates in results; same data feeds C1. Effort: S.

**S4 [OPTIONAL] FAQPage markup on 20 pages no longer earns anything visible**
- Observed: 43 questions on 20 pages; 7 pages carry a single question (5 service pages, 2 zone pages) — [live service page](https://www.idsierra.net/servicios/internet-comunicaciones) (repo: `src/utils/seo.ts:162-171, 351-360, 450-459`).
- Rule: see the status block above; and "Don't mark up content that is not visible to readers of the page" — [Google, structured data policies](https://developers.google.com/search/docs/appearance/structured-data/sd-policies). The marked-up questions are visible in `<details>` elements, so the markup is compliant.
- Recommendation: keep as is, spend no more time on it; the visible Q&A text is what still counts.

**S5 [WEAK] Identity fields: `legalName`, tax ID, `sameAs`**
- Observed: `"legalName":"Informática de la Sierra"`, no `vatID`/`taxID`, `sameAs` holds one URL that duplicates `hasMap` — [live home](https://www.idsierra.net/) (repo: `src/utils/seo.ts:37, 53-54`; `src/data/siteData.ts:5-6` has a second, different `legalName` string "Informática de la Sierra (ID Sierra)" used by the legal pages).
- Rule: `legalName` is "The registered, legal name of your Organization, if applicable and different from the name property"; `vatID` "is an important trust signal for users"; "You can provide multiple sameAs URLs" — [Google, Organization](https://developers.google.com/search/docs/appearance/structured-data/organization)
- Benefit: entity disambiguation (the business also lost its `.com` domain per `docs/search-indexing-checklist.md:56`). Effort: S once the legal identity is published (see T1).

**S6 [OPTIONAL] Organisation node repeated in full on all 36 pages**
- Observed: 5.9-6.2 KB of identical organisation JSON-LD per page, including `/404` and the legal pages; e.g. 7.6 KB of the 45 KB Galapagar zone page is JSON-LD — [live zone page](https://www.idsierra.net/zonas/galapagar)
- Rule: "We recommend placing this information on your home page, or a single page that describes your organization"; "You don't need to include it on every page of your site" — [Google, Organization](https://developers.google.com/search/docs/appearance/structured-data/organization)
- Benefit: smaller HTML; no ranking effect expected. Effort: S.

**S7 [OPTIONAL] Small accuracy points**
- Zone `Service.areaServed` types neighbourhoods and housing estates as `City` ("Galapagar centro", "La Navata", "Parquelagos") — [live zone page](https://www.idsierra.net/zonas/galapagar) (repo: `src/utils/seo.ts:444-447`). Rule: "Your structured data must be a true representation of the page content" — [Google, structured data policies](https://developers.google.com/search/docs/appearance/structured-data/sd-policies). Effort: S.
- Article breadcrumb differs between page and markup: visible trail "Inicio / Blog / Hardware", JSON-LD trail "Inicio > Blog > [article title]" — [live article](https://www.idsierra.net/blog/cuando-cambiar-disco-duro-por-ssd-nvme). Google recommends "breadcrumbs that represent a typical user path to a page" — [Google, breadcrumb](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb). Effort: S.
- `ProfessionalService` is still a valid type but schema.org's own text says "The general ProfessionalService type for local businesses was deprecated due to confusion with Service" — [schema.org ProfessionalService](https://schema.org/ProfessionalService). No action needed; do not churn the type.

### Inferences
- With FAQ gone, the rich-result types this site can still qualify for are breadcrumbs (desktop) and article date/image treatment; LocalBusiness markup feeds the knowledge panel but Google "does not guarantee that features that consume structured data will show up" (LocalBusiness doc above). Further schema work has low expected return compared with real images, a named author and correct dates.
- Open Graph for articles has `og:type=article` but no `article:published_time` / `article:modified_time`. These are part of the Open Graph article vocabulary; the spec was not re-read in this session and no search engine doc requires them.

### Gaps
- Google's Rich Results Test and the schema.org validator were not run (they are form submissions). Validation here = JSON parses on all 36 pages and properties were compared by hand with the docs.
- Whether "Informática de la Sierra" is a registered legal name is unknown; the site does not state the legal form of the business.
- Which other profiles exist for `sameAs` (the checklist mentions Páginas Amarillas, QDQ, LinkedIn, Apple Business Connect as things to update, not as confirmed live profiles) is unknown.
- Opening hours: the live markup says Monday-Sunday 08:30-20:30; `docs/search-indexing-checklist.md:61` still tells the owner to set the Google Business Profile to "Lunes a viernes 08:30 – 20:30". Which hours the Business Profile shows today was not checked.

## 3. Performance and Core Web Vitals

### Takeaway
Nothing was measured with Lighthouse or field data: the keyless PageSpeed Insights API answered HTTP 429 (daily quota exhausted) on four attempts. From transfer sizes and markup, the pages are light (about 280 KB compressed on first load, no images, at most 672 DOM elements) and the largest element is text, so LCP is probably fine; the weak points are one 431 KB JavaScript bundle that hydrates every page and a render-blocking third-party font stylesheet.

### Cited Findings

**Measured facts**
- First-load transfer for the home page: HTML 19,393 bytes (gzip; 80,724 raw), CSS 9,351 (38,090 raw), JS 147,613 (431,332 raw), plus Google Fonts: stylesheet 11,043 bytes raw with 26 `@font-face` rules, and the two Latin font files 62,556 (DM Sans) and 27,272 bytes (Plus Jakarta Sans); a third, 28,400 bytes, loads only where italic text is used — [live home](https://www.idsierra.net/), [Google Fonts stylesheet used by the site](https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap)
- Warm TTFB 0.13-0.16 s and full HTML in under 0.17 s for 18 pages from one test machine — [live site](https://www.idsierra.net/)
- There is no `<img>`, `<picture>` or `<iframe>` on any of the 18 fetched pages; all visuals are inline `<svg>` (49 on the home page, 19.8 KB of the HTML). DOM size: 672 elements on home, 463 on a service page, 336 on a zone page — [live home](https://www.idsierra.net/)
- Thresholds: LCP 2.5 s or less, INP 200 ms or less, CLS 0.1 or less, at the 75th percentile (page last updated 2024-10-31) — [web.dev, Web Vitals](https://web.dev/articles/vitals). "Core Web Vitals are used by our ranking systems"; "There is no single signal"; good scores do not "guarantee that your pages will rank at the top" — [Google, page experience](https://developers.google.com/search/docs/appearance/page-experience)

**P1 [WEAK] One JavaScript bundle for the whole site, no code splitting**
- Observed: a single `<script type="module" crossorigin src="/assets/index-DY4EJe5E.js">` of 431,332 bytes (147,613 gzip) on every page; 0 dynamic `import(` calls in it and no `modulepreload`; it contains the copy of all 36 pages (the two data files are 71 KB of source) and hydrates the full tree — [live JS asset](https://www.idsierra.net/assets/index-DY4EJe5E.js) (repo: `src/main.tsx:11-15` `hydrateRoot`, `vite.config.ts` has no chunking config).
- Rule: "One thing that can extend an interaction's input delay while a page loads is script evaluation" (updated 2025-09-02) — [web.dev, optimize INP](https://web.dev/articles/optimize-inp)
- Mitigating fact: the script is a module in `<head>`, so it does not block first render; the content is already in the HTML.
- Fix options: route-level `import()` so a zone page does not ship blog and service copy; or hydrate only the interactive islands (triage card, coverage checker, plan estimator, FAQ).
- Benefit: less main-thread work on low-end Android phones; mostly INP during load. Effort: M-L.

**P2 [WEAK] Fonts come from Google's servers through a render-blocking stylesheet**
- Observed: `<link rel="preconnect">` x2 and `<link href="https://fonts.googleapis.com/css2?...&display=swap" rel="stylesheet">` in `<head>` of every page — [live home](https://www.idsierra.net/) (repo: `index.html:53-58`). Two extra origins before text can paint in its final face; `display=swap` means text shows first in the fallback font and then swaps. No `size-adjust` fallback is defined in `src/index.css:3-6`.
- Rule: "Rendering of the entire page is blocked due to stylesheets or synchronous scripts in the <head> that are still loading" (updated 2025-03-31) — [web.dev, optimize LCP](https://web.dev/articles/optimize-lcp). "On paper, using a self-hosted font should deliver better performance as it eliminates a third-party connection setup"; "Most sites would strongly benefit from inlining font declarations and other critical styling"; "`font-display` has the potential to impact LCP, FCP, and layout stability"; "To reduce the CLS impact, you can use the size-adjust attributes" — [web.dev, font best practices](https://web.dev/articles/font-best-practices)
- Fix: self-host the two variable WOFF2 files from `/assets/` (immutable cache already configured), put the `@font-face` rules in the site CSS, preload the heading font, add metric-adjusted fallbacks.
- Benefit: removes two third-party connections from the critical path and stops sending every visitor's IP address to Google (see T4). Effort: S-M.

**P3 [WEAK] Brotli missing** — see C3.

**P4 [DEFECT, low] Caching headers on HTML and root static files** — see C2.

**P5 [OPTIONAL] Hosting: Cloud Run domain mapping without a CDN**
- Observed: `www` is a CNAME to `ghs.googlehosted.com`, responses carry `server: Google Frontend`, region `europe-west1` in `.github/workflows/deploy.yml:19` — [live site](https://www.idsierra.net/)
- Rule (vendor page, read 2026-12-23): "Cloud Run domain mappings are in the preview launch stage"; "Due to latency issues, they are not production-ready and are not supported at General Availability"; "At the moment, this option is not recommended for production services"; recommended alternatives are "Use a global external Application Load Balancer" and "Use Firebase Hosting" — [Google Cloud, mapping custom domains](https://docs.cloud.google.com/run/docs/mapping-custom-domains)
- Benefit: unclear; warm responses measured here are already fast. Worth acting on only if field data or cold starts show a problem. Effort: M-L, with running cost for a load balancer.

### Inferences
- The LCP element on the home page is very likely text (the `<h1>` "Informático a domicilio en Galapagar y la Sierra de Madrid" or the paragraph under it): there is no image anywhere and the hero is the first block in `<main>`. Text LCP then depends on TTFB plus the two stylesheets, not on the JS bundle.
- CLS risk comes from the font swap (P2) and from client-side state after hydration (tab panels on the home triage card); not measured.
- Because the site was rebuilt on 2026-12-21 (first commit in the repo) and is a small local site, there is probably no CrUX field data yet for the origin. Not confirmed.

### Gaps
- No Lighthouse lab numbers and no CrUX field data: `https://www.googleapis.com/pagespeedonline/v5/runPagespeed` returned `429 RESOURCE_EXHAUSTED` ("Quota exceeded for quota metric 'Queries' and limit 'Queries per day'") for home, one service page and one zone page. Someone should run PageSpeed Insights in a browser for those three URLs.
- Real INP, CLS and LCP on a mid-range phone were not measured (no browser was used, by instruction).
- Bundle composition (React vs icons vs page copy) is not known exactly: the build ships no source map.

## 4. On-page: headings, images, internal links, breadcrumbs, language, social tags, favicon, contact links, NAP

### Takeaway
Headings, language, canonical, social tags, phone and WhatsApp links and the visible name-address-phone block are in order on every page type. Three things stand out: the site has no photographs or `<img>` elements at all, zone pages have no in-content links to service pages (and four zones get no link from any service page), and the favicon Google is pointed to first is an SVG, a format missing from Google's supported list.

### Cited Findings

**Verified as correct (no action)**
- Exactly one `<h1>` on each of the 9 page types sampled; `<h2>`/`<h3>` follow in order; visible breadcrumb on all pages but home — [live service page](https://www.idsierra.net/servicios/reparacion-mantenimiento)
- `<html lang="es">` and `og:locale` `es_ES`. One language, one country: no hreflang needed. Google asks for hreflang only "If you have multiple versions of a page for different languages or regions" and states "Google doesn't use `hreflang` or the HTML `lang` attribute to detect the language of a page" — [Google, localized versions](https://developers.google.com/search/docs/specialty/international/localized-versions)
- Titles and descriptions are unique on all 36 pages (max 59 and 155 characters) — counted in the build; sample at [live home](https://www.idsierra.net/)
- Open Graph and Twitter tags are complete on every route checked: `og:type`, `og:locale`, `og:site_name`, `og:url`, `og:title`, `og:description`, `og:image` (+ `secure_url`, `type`, `width`, `height`, `alt`), `twitter:card` `summary_large_image`, title, description, image, image alt — [live article](https://www.idsierra.net/blog/cuando-cambiar-disco-duro-por-ssd-nvme)
- Phone links use the international form (`tel:+34616991741`, `tel:+34918588204`), WhatsApp uses `https://wa.me/34616991741?text=...`; both appear in header, hero, closing band and footer of every page — [live home](https://www.idsierra.net/)
- NAP is consistent between footer, contact page and JSON-LD: "Calle Ónice, 24, Bajo · 28260 Galapagar, Madrid", +34 616 99 17 41, 91 858 82 04; `<address>` elements are used — [live contact page](https://www.idsierra.net/contacto) (repo: `src/components/ContactSection.tsx:101`, `ClosingBand.tsx:80`)
- No orphan pages: every one of the 35 routes other than `/404` has at least 4 internal inlinks; all links are plain `<a href>` in the prerendered HTML — link graph computed from the build; sample at [live zones index](https://www.idsierra.net/zonas)

**O1 [WEAK] No photographs and no `<img>` anywhere**
- Observed: 0 `<img>` on 18 fetched pages; only inline SVG drawings; the one raster picture is the share graphic — [live about page](https://www.idsierra.net/sobre-nosotros)
- Rule: "Google can find images in `src` attribute of `<img>` element"; "Google doesn't index CSS images"; alt text is "The most important attribute when it comes to providing more metadata for an image" — [Google Images best practices](https://developers.google.com/search/docs/appearance/google-images). For AI features Google advises to "support your textual content with high-quality, relevant images and videos" — [Google, AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- Fix: real photos (workshop front, bench, a repair in progress, the van or the technician on a visit) as `<img>` with `width`/`height`, `loading="lazy"` below the fold, descriptive `alt`, modern format; never lazy-load a hero image ("Never lazy-load your LCP image" — [web.dev, optimize LCP](https://web.dev/articles/optimize-lcp)).
- Benefit: image-search presence, article thumbnails (S1), and the strongest missing trust signal (section 5). Effort: M, needs the owner's photos.

**O2 [WEAK] Zone pages do not link to service pages in their content**
- Observed (link graph of the 36 built pages, links inside `<main>` only): zone -> service 0 links from 10 zone pages; the "Servicios más pedidos en Galapagar" list is plain text. Zone pages reach services only through the footer, which lists 6 of the 9 services. Service -> zone: all 9 service pages link to the same 6 zones (Galapagar, El Escorial y San Lorenzo, Collado Villalba, Torrelodones, Las Rozas y Majadahonda, Madrid); the other 4 zones (Moralzarzal-Alpedrete-Guadarrama, Colmenar Viejo-Tres Cantos, Soto del Real-Guadalix, Buitrago-Sierra Norte) get none. Service -> article: only 3 of 9 service pages link to any guide. Article -> service: 1 link each — [live zone page](https://www.idsierra.net/zonas/galapagar), [live service page](https://www.idsierra.net/servicios/internet-comunicaciones) (repo: `src/components/ZonePageView.tsx:144` renders `zone.commonNeeds` as text)
- Least-linked indexable pages (inlinks from other pages): `/blog/mantenimiento-termico-portatil-sobrecalentamiento` 4; `/servicios/recuperacion-avanzada-datos` 5; `/servicios/venta-asesoramiento-equipos` 5; `/blog/detectar-phishing-facturas-falsas-pymes` 5; `/blog/solucionar-ordenador-no-enciende-windows` 5; `/zonas/buitrago-sierra-norte` 6.
- Rule: Google's AI and SEO guidance both rest on content being findable: "ensure your content is crawlable" — [Google, AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide); "When linking within your site, link to the canonical URL" — [Google, consolidate duplicate URLs](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)
- Fix: make each "most requested service" on a zone page a link to that service with descriptive anchor text; rotate or list all 10 zones on service pages; add related guides to the 6 service pages that have none.
- Benefit: passes relevance between the "service" and "service in town" pages, which is where local queries land. Effort: S-M.

**O3 [DEFECT, low] Favicon: first declared icon is SVG; `/favicon.ico` is a 404**
- Observed: `<link rel="icon" type="image/svg+xml" href="/favicon.svg">`, then `<link rel="icon" type="image/png" sizes="180x180" href="/apple-touch-icon.png">` and `<link rel="apple-touch-icon" ...>`; `GET /favicon.ico` returns 404 — [live home](https://www.idsierra.net/) (repo: `index.html:14-16`)
- Rule (page last updated 2026-10-27): "Google Search supports the following favicon file formats: BMP, GIF, ICO, PNG, JPEG, PPM, and TIFF"; "Your favicon must be a square (1:1 aspect ratio) that's at least 8x8px ... we recommend using a favicon that's larger than 48x48px"; supported `rel` values are `icon`, `shortcut icon`, `apple-touch-icon`, `apple-touch-icon-precomposed` — [Google, favicon in Search](https://developers.google.com/search/docs/appearance/favicon-in-search). The changelog entry of 2026-08-28 says the list was made explicit "with no change in what's supported" — [Google Search documentation updates](https://developers.google.com/search/updates)
- Fix: add a PNG (for example 96x96 or 192x192) or ICO as the first `rel="icon"` and a real `/favicon.ico`; keep the SVG for browsers.
- Benefit: a reliable brand icon next to every search result. Effort: S.

**O4 [OPTIONAL] No web app manifest**
- Observed: no `<link rel="manifest">`; `/site.webmanifest` and `/manifest.json` return 404 — [live home](https://www.idsierra.net/)
- No search-engine documentation read in this session requires one; listed for completeness only.

**O5 [OPTIONAL] "Ver mapa" leads to a page without a map**
- Observed: the closing band on every page links to `/contacto` with the text "Ver mapa, horario y correo"; the contact page has no map, only the outbound link "Abrir en Google Maps" (0 `<iframe>`) — [live contact page](https://www.idsierra.net/contacto) (repo: `src/components/ClosingBand.tsx:84`, `ContactSection.tsx:360-361`)
- Benefit: meets the promise of the anchor text; a static map image linking to Google Maps avoids third-party scripts. Effort: S.

**O6 [OPTIONAL] Four pages share the head term "Reparación de ordenadores"**
- Observed titles: `/` "Reparación de ordenadores en Galapagar y Sierra | ID Sierra"; `/zonas/galapagar` "Reparación de ordenadores en Galapagar | ID Sierra"; `/particulares` "Reparación de ordenadores a domicilio | ID Sierra"; `/servicios/reparacion-mantenimiento` "Reparación de ordenadores y portátiles | ID Sierra" — [live zone page](https://www.idsierra.net/zonas/galapagar)
- No rule is broken (titles are unique). Whether Google alternates between home and the Galapagar page for "reparación de ordenadores Galapagar" can only be seen in Search Console.

### Inferences
- The explicit `geo.region`, `geo.placename`, `geo.position` and `ICBM` meta tags (`index.html:19-23`) are not mentioned in any Google document read here; they are harmless and probably unused by Google.
- An embedded Google Maps iframe would add third-party requests and, depending on the embed, cookies that need consent under the rule quoted in section 6; a static image or the existing link avoids that.

### Gaps
- Anchor-text quality was reviewed only from the link lists of 4 pages plus the graph; no problem found, but not every anchor on all 36 pages was read.
- Rendering on real phones (tap targets, layout) was not checked; no browser was used.
- Bing's position on `lang`, `content-language` meta or favicon formats could not be read (guidelines page did not load as text).

## 5. Trust and E-E-A-T signals

### Takeaway
The site states experience ("más de 20 años", "desde 2004") but shows no evidence a visitor or a quality system can check: no named person, no photo, no on-page reviews, and a legal notice that names no legal owner and no tax number, which Spanish law requires. This is the largest gap of the audit and it is content and legal work, not code.

### Cited Findings

**T1 [DEFECT, legal] Aviso legal lacks the owner's legal identity and tax number**
- Observed (live text): "el sitio web https://www.idsierra.net es titularidad de Informática de la Sierra (ID Sierra), con domicilio profesional en Calle Ónice, 24, Bajo, 28260 Galapagar, Madrid", followed by trade name, phones and e-mail. No personal or company name, no NIF, no registry data. The privacy policy says "Responsable: Informática de la Sierra (ID Sierra) (NIF/CIF disponible en factura o bajo solicitud)" — [live Aviso legal](https://www.idsierra.net/aviso-legal), [live privacy policy](https://www.idsierra.net/politica-de-privacidad) (repo: `src/components/LegalPageView.tsx:66, 116`)
- Rule: Ley 34/2002 art. 10.1 obliges the provider to give access "por medios electrónicos, de forma permanente, fácil, directa y gratuita" to: a) "Su nombre o denominación social", address and e-mail; b) registry data where applicable; e) "El número de identificación fiscal que le corresponda."; f) clear price information when prices are mentioned (wording checked in the consolidated text, last update published 2025-01-23) — [BOE, Ley 34/2002](https://www.boe.es/buscar/act.php?id=BOE-A-2002-13758). "Available on request" does not meet "permanente, fácil, directa".
- Search angle: Google's Organization doc calls `vatID` "an important trust signal for users" — [Google, Organization](https://developers.google.com/search/docs/appearance/structured-data/organization)
- Benefit: legal compliance first; also lets `legalName` and `taxID` in the markup be filled truthfully (S5). Effort: S, needs the owner's data. Not legal advice.

**T2 [WEAK] No named person, no photo, no author page**
- Observed: the About page says "Hablas directamente con el técnico" and "Trato directo con quien repara" but names nobody and shows no picture; article bylines read "Equipo técnico ID Sierra" — [live about page](https://www.idsierra.net/sobre-nosotros), [live article](https://www.idsierra.net/blog/cuando-cambiar-disco-duro-por-ssd-nvme)
- Rule: "Of these aspects, trust is most important"; "Is it self-evident to your visitors who authored your content?"; "We strongly encourage adding accurate authorship information"; "Does your content clearly demonstrate first-hand expertise and a depth of knowledge"; and the opposite risk, "Fabricating creator profiles (such as by using AI-generated headshots, made-up names, or false credentials" — [Google, creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
- Fix: name the technician(s) with a real photo and a short history on the About page; point article bylines to it; mark it up as `Person` (S2).
- Benefit: turns the 20-year claim into something verifiable. Effort: M (owner input).

**T3 [WEAK] No reviews or testimonials on the site**
- Observed: the only review reference is one outbound link "Ver reseñas en Google Maps" on the home page; the case section is labelled "Casos reales · sin datos de clientes" — [live home](https://www.idsierra.net/) (repo: `src/components/AboutSection.tsx:76-77`, `CaseStudiesSection.tsx:34`)
- Rule: quoting real reviews as visible text is allowed; marking them up for stars is not for a business's own site (self-serving rule quoted in section 2), and "Don't include fake or undisclosed incentivized reviews on your page or in your structured data markup" — [Google, review snippet](https://developers.google.com/search/docs/appearance/structured-data/review-snippet)
- Fix: a few genuine, attributed customer quotes (with permission), with the town, on home and the matching zone pages; keep the link to the full list on Google Maps.
- Benefit: conversion and trust; gives zone pages unique local proof (section 7). Effort: M.

**T4 [WEAK] Privacy statements do not match what the pages load**
- Observed: the Aviso legal says "Este sitio no utiliza cookies publicitarias ni rastreadores de terceros; únicamente puede guardar localmente en tu navegador preferencias de utilidad" — [live Aviso legal](https://www.idsierra.net/aviso-legal). In fact every page requests a stylesheet from `fonts.googleapis.com` and fonts from `fonts.gstatic.com` (repo: `index.html:53-58`), and one `localStorage` key, `idsierra_helpful_articles`, is written when a reader clicks the "¿Te ha resultado útil?" vote (repo: `src/components/BlogArticlePageView.tsx:18-52`). No cookie is set and no analytics script is present (checked in HTML and bundle).
- Rule: storage on the user's device needs consent after clear information unless exempt — Ley 34/2002 art. 22.2 — [BOE, Ley 34/2002](https://www.boe.es/buscar/act.php?id=BOE-A-2002-13758)
- Benefit: accuracy of the legal text; self-hosting the fonts (P2) makes the "no third parties" sentence true. Effort: S.

**Verified as correct**
- HTTPS with a valid certificate on both hosts, HSTS for one year, no `http://` resource reference in any of the 18 fetched pages, no `Set-Cookie` header on any response — [live home](https://www.idsierra.net/)
- The domain has history: the Wayback Machine index lists captures of `idsierra.net` from 2005, 2007 and 2015 — [Wayback CDX query](https://web.archive.org/cdx/search/cdx?url=idsierra.net*&output=txt&fl=timestamp,original,statuscode&collapse=urlkey&limit=40)

### Inferences
- The helpful-vote `localStorage` entry is written only after a user action and stores a preference, so it most likely falls under the user-preference exemption; this was not checked against the AEPD general cookie guide text in this session.
- The privacy policy does not mention the right to complain to the AEPD, nor the processors involved in a normal contact (WhatsApp, e-mail provider, Splashtop, hosting). This was not compared line by line with RGPD art. 13; flag it for a legal read.
- The article publication dates (2026-10-30 to 2026-12-12) are all earlier than the first commit of the repository (2026-12-21, repo git log) and no Wayback capture of any `/blog/` URL was listed. If the articles first went public with the new site, the dates shown and marked up are earlier than the real publication. Google's rule: "The dates must describe the publication or update date of the page" — [Google, publication dates](https://developers.google.com/search/docs/appearance/publication-dates). The owner should confirm.

### Gaps
- Legal form of the business (sole trader or company) and its NIF: unknown, not on the site.
- Google Business Profile content, review count and rating: not checked (off-site; another workstream).
- Whether the articles were published earlier on the lost `.com` site: unknown; the Wayback availability API was offline during the check.

## 6. Measurement: analytics, verification, IndexNow, conversion tracking, and what Spanish rules allow

### Takeaway
The site measures nothing: no analytics, no click tracking for calls or WhatsApp, no IndexNow key, no verification tag or file. AEPD guidance (January 2024) allows audience measurement without a consent banner under strict conditions, and its list of allowed metrics explicitly includes clicks, so calls and WhatsApp taps can be counted lawfully with the right tool. Search Console ownership should be re-checked today: the apex domain shows no Google verification TXT record.

### Cited Findings

**M1 [DEFECT] No measurement of visits or conversions**
- Observed: no analytics or tag-manager script, no `gtag`/`dataLayer`, no beacon call in the HTML or in the 431 KB bundle; `tel:` and `wa.me` links have no click handler that records anything — [live home](https://www.idsierra.net/) (repo: search of `src/`, `index.html`, `public/` for analytics, verification and IndexNow strings returned only the `localStorage` vote)
- Consequence: no way to tell which page or zone produces calls, so none of the other changes in this audit can be evaluated.

**M2 What can run without consent in Spain (AEPD, "Guía: Uso de cookies para herramientas de medición de audiencia", v. January 2024)**
- Exemption conditions: the cookies or similar technologies "deben tener una finalidad estrictamente limitada a la medición exclusiva de la audiencia del sitio o de la aplicación", processed "en nombre exclusivo del editor" to produce "datos estadísticos anónimos únicamente"; they "no deben dar lugar a que los datos se cotejen con otras operaciones de tratamiento o a que los datos se transmitan a terceros" and must not allow "el seguimiento agregado de la navegación de la persona que utiliza diferentes aplicaciones o navega por diferentes sitios web" — [AEPD guide (PDF)](https://www.aepd.es/guias/guia-cookies-analiticas-externas.pdf)
- Allowed measurements listed by the AEPD: audience page by page; referrer per page, aggregated daily; device type, browser and screen size; page load time; time on page, bounce rate, scroll depth; "Estadísticas sobre las acciones de los usuarios (clics, selecciones), por página y agregadas diariamente"; geographic origin of requests. "cualquier otro tratamiento de los datos más allá de estos listados ... ha de contar con el consentimiento" — [AEPD guide (PDF)](https://www.aepd.es/guias/guia-cookies-analiticas-externas.pdf)
- Minimum guarantees: users are informed, "por ejemplo, a través de la política de privacidad"; cookie lifetime such as "trece meses" without automatic extension; data kept "un período máximo de veinticinco meses" — [AEPD guide (PDF)](https://www.aepd.es/guias/guia-cookies-analiticas-externas.pdf)
- With an external provider: a contract under RGPD art. 28 with "La obligación no reutilizar los datos recopilados", data kept separate per publisher, compliant transfers outside the EU, and a documented assessment that the tool is configured accordingly. The guide warns that some services are outside the exemption "cuando declaran que reutilizan los datos para otras finalidades, como es el caso de varias ofertas de medición de audiencia disponibles en el mercado". It names no products — [AEPD guide (PDF)](https://www.aepd.es/guias/guia-cookies-analiticas-externas.pdf)
- Legal basis of the consent rule itself: Ley 34/2002 art. 22.2 — [BOE, Ley 34/2002](https://www.boe.es/buscar/act.php?id=BOE-A-2002-13758). The AEPD's general cookie guide was updated in May 2024 — [AEPD, Guía sobre el uso de las cookies](https://www.aepd.es/guias/guia-cookies.pdf) (title and date seen in search results; body not read in this session).

**M3 [DEFECT to verify] Search Console ownership token not visible in DNS**
- Observed: `dig TXT idsierra.net` returns a single record, `"v=spf1 include:_spf.google.com ~all"`; there is no `google-site-verification=` TXT. `docs/search-indexing-checklist.md:23` states the Domain property is "Already verified via DNS `TXT` record". No verification `<meta>` tag is in the HTML and `/BingSiteAuth.xml` returns 404 — [live home](https://www.idsierra.net/)
- Rule: for a Domain property DNS "is the only way to verify"; "Verification lasts as long as Search Console can confirm the presence and validity of your verification token"; "To stay verified, don't remove the DNS record from your provider, even after verification succeeds"; otherwise "your permissions on that property will expire after a certain grace period" — [Search Console Help, verify site ownership](https://support.google.com/webmasters/answer/9008080?hl=en)
- Action: open Search Console > Settings > Ownership verification today. Effort: S.

**M4 [WEAK] IndexNow not set up**
- Observed: no key file in `public/`, no IndexNow call in `.github/workflows/deploy.yml` — [live site](https://www.idsierra.net/)
- Rule: host a text file `{key}.txt` at the site root (key of 8 to 128 characters), then GET `https://<searchengine>/indexnow?url=...&key=...` or POST a JSON list: "You can submit up to 10,000 URLs per post"; submissions are "automatically shared with all other participating search engines"; automate it "as soon as the content is added, updated, or deleted" — [IndexNow documentation](https://www.indexnow.org/documentation). Participating endpoints listed today: Bing, Yandex, Seznam, Naver, Yep, Internet Archive, Amazonbot; Google is not in the list — [IndexNow search engines list](https://www.indexnow.org/searchengines.json). Bing recommends "combining sitemaps for comprehensive site coverage with IndexNow for fast, URL-level submission" — [Bing Webmaster Blog](https://blogs.bing.com/webmaster/July-2025/Keeping-Content-Discoverable-with-Sitemaps-in-AI-Powered-Search)
- Benefit: Bing-family indexes pick up the 2026-12-22/23 copy rewrite and later edits quickly. Effort: S (one static file plus one step after deploy that posts the changed URLs).

**M5 What Search Console now reports (free, no site code)**
- A December 2026 doc update covers "generative AI reporting in Search Console (clicks, CTR, AI query groups, impression share ...)" — [Google Search documentation updates](https://developers.google.com/search/updates). "Impression share shows how often generative AI responses for a query group included a link to your site"; eligibility needs the page to be "indexed and eligible to be shown in Google Search with a snippet" — [Google, AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- The same guide on llms.txt: "You don't need to create new machine readable files, AI text files, markup, or Markdown to appear in Google Search"; such files neither help nor harm in Google Search (note added 2026-06-15) — [Google, AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)

### Inferences
- The lowest-friction lawful setup is a cookieless or first-party audience tool that the provider contractually does not reuse, configured to the AEPD list, plus an event on every `tel:` and `wa.me` click (clicks are on the exempt list). A mainstream ad-linked analytics product would need a consent banner, which the site does not have and which would cost conversions on a phone-first site. Which concrete product meets the AEPD conditions has to be read on that vendor's own contract page; none was assessed here.
- Cloud Run request logs already count page requests per URL without any client-side code; they cannot count phone or WhatsApp taps.
- A missing TXT record (M3) can also mean the property was verified through a CNAME record or through the registrar integration; only the Search Console screen settles it.

### Gaps
- Whether Search Console and Bing Webmaster Tools are verified and receiving the sitemap: not verifiable from outside.
- Whether the business tracks calls elsewhere (for example a call log or WhatsApp Business statistics): unknown.
- The AEPD general cookie guide (May 2024) was not read in full; only the audience-measurement guide was extracted and quoted.

## 7. Crawl waste and duplication: zone pages, repeated FAQ text, hidden or unused text

### Takeaway
Nothing in the repo blocks crawling and nothing meets Google's definitions of doorway pages or hidden text. Zone pages are distinct enough (51-61% unique wording against their siblings) but short, and two service pages overlap heavily; the unused `summary` and `targetKeywords` fields are not in any page, only in the public JavaScript file.

### Cited Findings

**Measured (text inside `<main>` of the 36 built pages, 5-word shingles; live content differs only in the hours wording)**
- Zone pages (10): 516-618 words each; 24-28% of each page is wording shared by all ten; 51-61% is unique against every sibling; pairwise Jaccard similarity mean 0.19, max 0.26 — sample [live zone page](https://www.idsierra.net/zonas/torrelodones)
- Service pages (9): 496-866 words; unique share 37-65%. The closest pair is `/servicios/venta-asesoramiento-equipos` and `/servicios/equipos-reacondicionados-montaje-medida` (Jaccard 0.36; 37% and 42% unique) — [live service page](https://www.idsierra.net/servicios/venta-asesoramiento-equipos)
- Blog articles (6): 409-589 words including shared blocks; 57-72% unique — [live blog index](https://www.idsierra.net/blog)
- FAQ text: 43 questions on 20 pages, 43 distinct questions; one answer is repeated verbatim (home and `/servicios/soporte-in-situ-remoto`, the travel-fee answer) — [live home](https://www.idsierra.net/)

**W1 Zone pages against Google's doorway definition**
- Rule: "Doorway abuse is when sites or pages are created to rank for specific, similar search queries"; example: "Having multiple domain names or pages targeted at specific regions or cities that funnel users to one page"; keyword stuffing example: "Blocks of text that list cities and regions that a web page is trying to rank for"; spam also covers "attempting to manipulate generative AI responses in Google Search" — [Google, spam policies](https://developers.google.com/search/docs/essentials/spam-policies)
- Observed: each zone page has its own local context paragraph, route and response time, 1-3 local questions, town list and related guides; they do not redirect or funnel to a single page — [live zone page](https://www.idsierra.net/zonas/el-escorial-san-lorenzo) (repo: `src/data/locationsData.ts`)
- Assessment: **[OPTIONAL]** not a violation as built. The weakness is depth: about 280-370 unique words and no local proof. Real jobs, photos and customer quotes per town (T3, O1) and links to services (O2) are what would separate them further from template pages. Do not add more town pages until the existing ten carry such evidence.

**W2 [OPTIONAL] Unused `summary` and `targetKeywords` fields**
- Observed: `summary` (`src/data/locationsData.ts:14` and 9 more) and `targetKeywords` (`:30-35` and 9 more; type in `src/types/site.ts:100, 107`) are referenced by no component and by neither `seo.ts` nor `entry-server.tsx`. The strings are absent from the prerendered HTML (0 matches in the live Galapagar page) and from `llms-full.txt`, but present in the public bundle (1 match each, including the literal key `targetKeywords` and phrases such as "tienda de informática Galapagar") — [live JS asset](https://www.idsierra.net/assets/index-DY4EJe5E.js)
- Rule: hidden-text abuse is "placing content on a page in a way solely to manipulate" search engines, with examples such as white text or off-screen CSS — [Google, spam policies](https://developers.google.com/search/docs/essentials/spam-policies). Text that never enters the page does not fit that definition.
- Recommendation: delete the two fields (dead data, and a readable keyword list in a public file). Effort: S.

**W3 [OPTIONAL] Two overlapping service pages**
- Observed: the equipment-sales and refurbished/custom-build pages share most of their wording (figures above) and each has a single FAQ — [live service page](https://www.idsierra.net/servicios/equipos-reacondicionados-montaje-medida)
- Rule: scaled or near-duplicate pages are a quality risk when "many pages are generated for the primary purpose of manipulating search rankings" — [Google, spam policies](https://developers.google.com/search/docs/essentials/spam-policies). Two pages are far from that; the practical risk is that they compete for the same queries.
- Recommendation: either merge into one "Ordenadores nuevos, reacondicionados y a medida" page with a 301 from the other, or give each clearly different content. Decide with Search Console query data. Effort: M.

**W4 Not a problem, checked**
- Tab panels on the home page keep inactive panels in the HTML with `aria-hidden="true"`; they are user-switchable content, not text hidden to manipulate — [live home](https://www.idsierra.net/)
- `/404` answers 200 but is `noindex, follow` and not in the sitemap; unknown URLs answer 404 — [live /404](https://www.idsierra.net/404)
- Legal pages are `noindex, follow` and excluded from the sitemap (repo: `src/utils/seo.ts:602`) — [live Aviso legal](https://www.idsierra.net/aviso-legal)
- The organisation JSON-LD repeated on every page is markup, not duplicate visible content (see S6).

### Inferences
- With 33 indexable URLs, crawl budget is not a constraint; "waste" here means diluted relevance, not crawl capacity.
- The blog is thin by volume (6 short guides, all dated within six weeks, all signed by a team name). Longer first-hand pieces with photos of real repairs would do more than additional short posts; this is a judgement, not a measured effect.

### Gaps
- No query or impression data, so cannibalisation between home, `/zonas/galapagar`, `/particulares` and the repair service page (O6), and between the two equipment pages (W3), is unconfirmed.
- Similarity was measured with a simple shingle comparison on the local build; it is an indicator, not how a search engine scores duplication.
