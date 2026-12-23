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

### One-time property setup
- **Domain property (`idsierra.net`):** Already verified via DNS `TXT` record.
- **URL-prefix property (`https://www.idsierra.net/`):** Recommended so `www` is tracked explicitly and Bing can import `https://www.idsierra.net/` cleanly.
  1. Click the property selector (top left) → **Añadir propiedad**.
  2. Choose **Prefijo de la URL** and enter `https://www.idsierra.net/`.
  3. It will auto-verify immediately because `idsierra.net` is already verified at the domain level. *(If you ever verify manually without DNS, ask the agent to add the HTML verification `<meta>` tag to `index.html`.)*

### After each major site deploy
1. Open **Indexación → Sitemaps** and submit `https://www.idsierra.net/sitemap.xml` (verify discovered URL count matches `public/sitemap.xml` and status is **Correcto**).
2. Use **Inspección de URLs** at the top and click **Solicitar indexación** on key pages:
   - `https://www.idsierra.net/`
   - `https://www.idsierra.net/servicios/soporte-in-situ-remoto`
   - `https://www.idsierra.net/servicios/reparacion-mantenimiento`
   - `https://www.idsierra.net/servicios/igualas-mantenimiento`
   - `https://www.idsierra.net/zonas/galapagar`

---

## 3. Bing Webmaster Tools (`https://www.bing.com/webmasters`)

Feeds **Bing**, **Microsoft Copilot**, and **ChatGPT Search**.

1. Sign in with your **Google** account (the same account used in Google Search Console).
2. Make sure **`https://www.idsierra.net/`** (with `www`) is imported—not only `https://idsierra.net/`:
   - Bing treats `https://idsierra.net/` and `https://www.idsierra.net/` as separate sites.
   - Once `https://www.idsierra.net/` exists as a URL-prefix property in Google Search Console, open the site dropdown in Bing → **Add a site** → **Import from Google Search Console** and import `https://www.idsierra.net/`.
   - *(Alternative without GSC import: choose **Add your site manually**, select **BingSiteAuth.xml**, and paste the file into `public/BingSiteAuth.xml`, rebuild, and deploy.)*
3. Open **Sitemaps** under `https://www.idsierra.net/` and submit **`https://www.idsierra.net/sitemap.xml`**.
4. Check back after 24–48 hours to confirm `Status: Success` and `URLs discovered` matches `sitemap.xml` with `0` errors.

---

## 4. Off-Site Entity & Local Visibility (Google Maps & Gemini)

Because `idsierra.com` is no longer under your control, external profiles must point cleanly to `idsierra.net`:

- **Google Business Profile:**
  - Website: `https://www.idsierra.net/` (remove any `.com` link or `@idsierra.com` email)
  - Primary phone: `+34 616 99 17 41`
  - Hours: `Lunes a viernes 08:30 – 20:30` (outside hours / weekends via WhatsApp `+34 616 99 17 41`)
  - Categories: *Servicio de reparación de ordenadores*, *Consultor informático*, *Tienda de informática*
  - Service areas: verify your priority Sierra de Madrid & Madrid Norte municipalities
  - Reviews: ask satisfied home & business clients for Google reviews mentioning the service and town (e.g., *"reparación de portátil en Galapagar"*, *"red Wi-Fi en Torrelodones"*) using `https://g.page/r/CXykVrxmYapwEBM/review`.
- **Local Directories & Social Profiles:**
  - Update URL and email (`soporte@idsierra.net` / `juanpvelez@idsierra.net`) on *Páginas Amarillas*, *NegociosCerca*, *QDQ*, *Apple Business Connect*, and *LinkedIn*.
- **Google Workspace (`admin.google.com`):**
  - Confirm `idsierra.net` is the **Primary Domain**, `soporte@idsierra.net` routes to `juanpvelez@idsierra.net`, and DNS has valid **MX, SPF, DKIM, and DMARC** records.
