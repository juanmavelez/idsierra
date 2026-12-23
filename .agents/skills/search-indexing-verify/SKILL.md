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

1. Verify what is served on `https://idsierra.net/` (apex), `https://www.idsierra.net/sitemap.xml`, `https://www.idsierra.net/servicios`, `https://www.idsierra.net/robots.txt`, `https://www.idsierra.net/llms.txt`, and `https://www.idsierra.net/llms-full.txt`.
   - Confirm `https://idsierra.net/` returns `301` to `https://www.idsierra.net/`.
   - Confirm live `sitemap.xml` URL count matches `public/sitemap.xml`, `/servicios` serves pre-rendered HTML with `<link rel="canonical" href="https://www.idsierra.net/servicios" />`, and `robots.txt` / `llms.txt` / `llms-full.txt` return `200`.
2. **Completion criterion:** Redirect status, live sitemap URL count vs `public/sitemap.xml`, AI/robots `200` status, and SSG canonical verified (or the exact deployment gap reported).

## 2. Add verification tags or files (when needed)

1. For Google HTML tag verification, add `<meta name="google-site-verification" content="..." />` inside `<head>` of `index.html`.
2. For Google HTML file verification (`google*.html`) or Bing XML verification (`BingSiteAuth.xml`), write the file into `public/`.
3. Run `npm run lint && npm run build` and verify the tag or file exists inside `dist/`.
4. **Completion criterion:** Build passes cleanly and the verification tag or file is present in `dist/`.

## 3. Google Search Console (`https://search.google.com/search-console`)

Run Google Search Console and Bing browser checks sequentially (GSC first, then Bing) so subagents keep browser focus and sign-in prompts clean.

1. Open Google Search Console with a `browser` subagent (reuse an existing Search Console subagent via `send_message` when continuing that session; otherwise invoke a fresh `browser` subagent).
2. Confirm both `idsierra.net` (`sc-domain:idsierra.net`) and `https://www.idsierra.net/` exist and are verified (if `https://www.idsierra.net/` is missing on an account, add via **Añadir propiedad → Prefijo de la URL**, which auto-verifies when the Domain property is verified).
3. Under **Indexación → Sitemaps** for `https://www.idsierra.net/`, enter the relative path `sitemap.xml` and click **Enviar**—resubmit after route changes even if `/sitemap.xml` already shows `Correcto`, so `Páginas descubiertas` updates to match `public/sitemap.xml`.
4. Under **Inspección de URLs**, inspect `https://www.idsierra.net/`, `https://www.idsierra.net/servicios/soporte-in-situ-remoto`, `https://www.idsierra.net/servicios/reparacion-mantenimiento`, and `https://www.idsierra.net/zonas/galapagar`; trigger **Solicitar indexación** only when requested or needed for unindexed/stale URLs (clicking it triggers an interactive CAPTCHA challenge).
5. If sign-in (`accounts.google.com`) or a CAPTCHA appears, pause immediately so the user can complete it in the browser pane, then resume via `send_message`.
6. **Completion criterion:** Property status, refreshed sitemap status/`Páginas descubiertas`, and URL inspection state reported verbatim from screen.

## 4. Bing Webmaster Tools (`https://www.bing.com/webmasters`)

1. After Google Search Console finishes, open Bing Webmaster Tools with a dedicated `browser` subagent (reuse via `send_message` when resuming after login).
2. Select the verified **`idsierra.net`** (`https://idsierra.net/`) site—Bing covers `https://www.idsierra.net/` under `idsierra.net` (adding `https://www.idsierra.net/` separately returns `Site already added.`). Only use **Import from Google Search Console** or `public/BingSiteAuth.xml` if `idsierra.net` is absent from the site selector; GSC import requires authorizing the Google account that owns Search Console rather than an `@idsierra.net` Workspace account without GSC properties.
3. Under **Sitemaps**, submit `https://www.idsierra.net/sitemap.xml` (resubmitting after route changes) and confirm `Status: Success` and `URLs discovered` matching `public/sitemap.xml` with `0` errors.
4. Under **URL Inspection**, inspect `https://www.idsierra.net/`, `https://www.idsierra.net/servicios/soporte-in-situ-remoto`, `https://www.idsierra.net/servicios/reparacion-mantenimiento`, and `https://www.idsierra.net/zonas/galapagar`; click **Request indexing** for any URL showing stale crawl errors, `Not discovered`, or `Discovered but not crawled` (works without CAPTCHA within daily quota).
5. If Microsoft or Google OAuth (`accounts.google.com`) pauses for login/consent, stop immediately and instruct the user which button to complete in the browser pane, then resume via `send_message`.
6. **Completion criterion:** `idsierra.net` sitemap status/`URLs discovered` and URL inspection/indexing request results confirmed verbatim on screen.
