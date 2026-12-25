# Informática de la Sierra

Website for **ID Sierra** ([idsierra.net](https://www.idsierra.net)): home computer repair and IT support in Galapagar and the Sierra de Madrid.

The live site is a prerendered React app served by nginx on Google Cloud Run. A push to `main` builds the site and deploys it.

## Local development

Requires Node.js 26.

```bash
npm ci
npm run dev
```

The dev server listens on [http://localhost:3000](http://localhost:3000).

```bash
npm run lint    # TypeScript check
npm run build   # client build, SSR bundle, and prerendered HTML in dist/
npm run preview
```

The site is a static frontend. It does not need runtime environment variables. See [`.env.example`](.env.example).

## Deploy

GitHub Actions workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) runs on every push to `main` (and on manual dispatch):

1. Install dependencies and run `npm run lint`
2. Authenticate to Google Cloud with OIDC
3. Build the Docker image and push it to Artifact Registry
4. Deploy Cloud Run service `idsierra-web` in `europe-west1`
5. Submit changed sitemap URLs to IndexNow

Repository variables used by that workflow:

- `GCP_WORKLOAD_IDENTITY_PROVIDER`
- `GCP_SERVICE_ACCOUNT`

Pull requests run [`.github/workflows/ci.yml`](.github/workflows/ci.yml) (`lint` and `build`) and do not deploy.

## Dependencies

Weekly updates run from [`.github/workflows/weekly-deps.yml`](.github/workflows/weekly-deps.yml) every Monday at 07:00 UTC, and can also be started by hand. The job updates npm packages, Docker base images, and GitHub Actions, then runs `lint` and `build`. If anything changed, it opens or refreshes one pull request. It does not merge or deploy.

GitHub Actions must be allowed to create pull requests: repository **Settings → Actions → General → Workflow permissions**, then enable **Read and write permissions** and **Allow GitHub Actions to create and approve pull requests**.

## Repository layout

| Path | Purpose |
| --- | --- |
| `src/` | React pages, components, and site data |
| `public/` | Static files, `robots.txt`, `sitemap.xml`, IndexNow key |
| `scripts/prerender.mjs` | Writes HTML for each public route |
| `scripts/update-dependencies.mjs` | Weekly npm, Docker, and GitHub Actions updates |
| `nginx.conf` | Cloud Run / nginx routing and redirects |
| `docs/` | Research reports and the search-indexing checklist. See [`docs/README.md`](docs/README.md). |

## Contact on the site

Phone, WhatsApp, and email links. There is no contact form.

## License

This repository is the source for a private business website. All rights reserved.
