# ID Sierra (`idsierra.net`) — Search & Verification Checklist

Quick step-by-step runbook to verify **`https://www.idsierra.net/`** on **Google** and **Bing**, keep Search Console/Bing synced after deploys, and finish the off-site recovery from the lost `.com` domain.

---

## 1. Deploy & Verify Live URLs First

Before requesting re-indexing in Google or Bing, confirm the latest `main` build is deployed on Cloud Run:

1. **Check `www` canonical redirect:** Visit `https://idsierra.net/` and confirm it redirects (`301`) to `https://www.idsierra.net/`.
2. **Check live `sitemap.xml`:** Open `https://www.idsierra.net/sitemap.xml` and confirm all current routes (33 URLs) are listed.
3. **Check AI files:** Confirm `https://www.idsierra.net/llms.txt` and `https://www.idsierra.net/llms-full.txt` load with `200 OK`.
4. **Check pre-rendered HTML:** View source on `https://www.idsierra.net/servicios` (`Ctrl+U` / `Cmd+Option+U`) and verify full HTML and `<link rel="canonical" href="https://www.idsierra.net/servicios" />` are present without waiting for JS.

---

## 2. Google Search Console (`https://search.google.com/search-console`)

Feeds **Google Search** and **Gemini**.

### Property setup (already done)
- **Domain property (`idsierra.net`):** Confirm under **Settings > Ownership verification** that it is verified; no `google-site-verification` `TXT` record was visible on 2026-12-23.
- **URL-prefix property (`https://www.idsierra.net/`):** Verified automatically from the domain property so `www` traffic and sitemaps are tracked directly. *(If ever adding on another account without DNS access, add `<meta name="google-site-verification" ...>` to `index.html`.)*

### After each major site deploy
1. Open **Indexación → Sitemaps** under `https://www.idsierra.net/`, enter `sitemap.xml` (relative to the `https://www.idsierra.net/` prefix), and click **Enviar**—resubmitting refreshes `Páginas descubiertas` to match `public/sitemap.xml` with status **Correcto**.
2. Use **Inspección de URLs** at the top and click **Solicitar indexación** on key updated pages *(note: Google requires solving an interactive CAPTCHA challenge for manual indexing requests)*:
   - `https://www.idsierra.net/`
   - `https://www.idsierra.net/servicios/soporte-in-situ-remoto`
   - `https://www.idsierra.net/servicios/reparacion-mantenimiento`
   - `https://www.idsierra.net/servicios/igualas-mantenimiento`
   - `https://www.idsierra.net/zonas/galapagar`

---

## 3. Bing Webmaster Tools (`https://www.bing.com/webmasters`)

Feeds **Bing**, **Microsoft Copilot**, and **ChatGPT Search**.

1. Sign in with the **Google** account linked to Bing Webmaster Tools. *(If setting up a fresh Bing account via **Import from Google Search Console**, authorize the same personal Google account that owns Search Console—an `@idsierra.net` Workspace account without GSC properties will report `"we didn't find any sites from GSC"`.)*
2. Select **`idsierra.net`** (`https://idsierra.net/`) in the top-left site dropdown:
   - Bing already covers `https://www.idsierra.net/` under `idsierra.net` (attempting to add `https://www.idsierra.net/` manually returns `Site already added.`).
   - *(Alternative on a fresh account without GSC import: **Add your site manually** → **BingSiteAuth.xml** into `public/BingSiteAuth.xml`, rebuild, and deploy.)*
3. Open **Sitemaps** under `idsierra.net` and submit **`https://www.idsierra.net/sitemap.xml`** so `Status: Success` and `URLs discovered` matches `public/sitemap.xml` with `0` errors.
4. Open **URL Inspection** for key `https://www.idsierra.net/...` URLs and click **Request indexing** if any show stale crawl status or `Not discovered` (Bing processes these without CAPTCHA within daily quota).
5. Note: **Search Performance** and **Site Explorer** metrics can take up to **48 hours** to populate after updates.
6. **IndexNow:** the deploy workflow posts the URLs whose `lastmod` changed to IndexNow (key file in `public/`); when a page's content changes, bump its `updatedAt` (`src/data/siteData.ts`, `src/data/locationsData.ts`, or `STATIC_PAGE_UPDATED_AT` in `src/entry-server.tsx`), because that date feeds `lastmod`, `dateModified` and the IndexNow submission.

---

## 4. Off-Site Entity & Local Visibility (Google Maps & Gemini)

Because `idsierra.com` is no longer under your control, external profiles must point cleanly to `idsierra.net`:

- **Google Business Profile:**
  - Website: `https://www.idsierra.net/` (remove any `.com` link or `@idsierra.com` email)
  - Primary phone: `+34 616 99 17 41`
  - Hours: `Lunes a domingo 08:30 – 20:30` (outside hours via WhatsApp `+34 616 99 17 41`)
  - Categories: *Servicio de reparación de ordenadores*, *Consultora informática*, *Tienda de informática*
  - Service areas: verify your priority Sierra de Madrid & Madrid Norte municipalities
  - Reviews: ask every home & business customer for a Google review, not only the satisfied ones (Google's review policy forbids selective solicitation), and let them mention the service and town if they wish (e.g., *"reparación de portátil en Galapagar"*, *"red Wi-Fi en Torrelodones"*) using `https://g.page/r/CXykVrxmYapwEBM/review`.
- **Local Directories & Social Profiles:**
  - Update URL and email (`soporte@idsierra.net` / `juanpvelez@idsierra.net`) on *Páginas Amarillas*, *NegociosCerca*, *QDQ*, *Apple Business Connect*, and *LinkedIn*.
- **Google Workspace (`admin.google.com`):**
  - Confirm `idsierra.net` is the **Primary Domain**, `soporte@idsierra.net` routes to `juanpvelez@idsierra.net`, and DNS has valid **MX, SPF, DKIM, and DMARC** records.
