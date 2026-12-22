---
name: search-indexing-verify
description: >-
  Verify idsierra.net deployment, add Google or Bing verification tags/files, and submit or
  inspect sitemaps and indexing in Google Search Console and Bing Webmaster Tools. Use when asked
  to verify Google or Bing, check www vs apex redirects, add verification codes, or request indexing.
---

# Verify & Index `idsierra.net` (Google & Bing)

Workflow for verifying `https://www.idsierra.net/` across live production, Google Search Console, and Microsoft Bing Webmaster Tools. For human-only DNS, Cloud Run, Google Business Profile, and directory steps, reference [the checklist](../../docs/search-indexing-checklist.md).

## 1. Check live deployment & `www` redirect

1. Verify what is actually served on `https://www.idsierra.net/sitemap.xml`, `https://www.idsierra.net/servicios`, and `https://idsierra.net/` (apex).
   - Confirm `https://idsierra.net/` redirects (`301`) to `https://www.idsierra.net/`.
   - Confirm the live `sitemap.xml` URL count matches `public/sitemap.xml` and `/servicios` serves pre-rendered HTML with `<link rel="canonical" href="https://www.idsierra.net/servicios" />`.
2. **Completion criterion:** Redirect status, live sitemap URL count, and SSG canonical match repo state (or the exact deployment gap is reported).

## 2. Add verification tags or files (when needed)

1. For Google HTML tag verification, add `<meta name="google-site-verification" content="..." />` inside `<head>` of `index.html`.
2. For Google HTML file verification (`google*.html`) or Bing XML verification (`BingSiteAuth.xml`), write the file into `public/`.
3. Run `npm run lint && npm run build` and verify the tag or file exists inside `dist/`.
4. **Completion criterion:** Build passes cleanly and the verification tag or file is present in `dist/`.

## 3. Google Search Console (`https://search.google.com/search-console`)

1. Open Google Search Console with the `browser` subagent (reusing an existing Search Console tab via `send_message` only if still active on that task; otherwise invoke a fresh `browser` subagent).
2. Confirm both properties exist:
   - Domain property: `idsierra.net` (`sc-domain:idsierra.net`)
   - URL-prefix property: `https://www.idsierra.net/` (add via **Añadir propiedad → Prefijo de la URL** if missing; it auto-verifies when the Domain property is verified and enables clean `www` import into Bing).
3. Under **Indexación → Sitemaps**, submit or refresh `https://www.idsierra.net/sitemap.xml` and verify status `Correcto` and discovered URL count.
4. Under **Inspección de URLs**, inspect `https://www.idsierra.net/`, `/servicios/reparacion-mantenimiento`, and `/zonas/galapagar` and trigger **Solicitar indexación** when newly deployed.
5. If sign-in (`accounts.google.com`) is required, pause immediately so the user can authenticate in the browser pane, then resume via `send_message`.
6. **Completion criterion:** Property status, sitemap status/URL count, and URL inspection state reported verbatim from what is visible on screen.

## 4. Bing Webmaster Tools (`https://www.bing.com/webmasters`)

1. Open Bing Webmaster Tools with a `browser` subagent dedicated to Bing.
2. Confirm `https://www.idsierra.net/` is added (prefer **Import from Google Search Console** once the `https://www.idsierra.net/` URL-prefix property is verified in GSC; note Bing treats `https://idsierra.net/` and `https://www.idsierra.net/` as separate sites).
3. Under **Sitemaps**, submit `https://www.idsierra.net/sitemap.xml` and record `Status` and `URLs discovered`.
4. If Microsoft or Google OAuth (`accounts.google.com`) pauses for login/consent, stop immediately and instruct the user which button to complete in the browser pane, then resume via `send_message`.
5. **Completion criterion:** `https://www.idsierra.net/` present in Bing Webmaster Tools and sitemap status confirmed on screen.
