import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';

const rootDir = path.resolve(import.meta.dirname, '..');
const distDir = path.resolve(rootDir, 'dist');
const ssrDir = path.resolve(rootDir, 'dist-ssr');
const templatePath = path.resolve(distDir, 'index.html');

function escapeHtmlAttr(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function replaceOrThrow(html, pattern, replacement, label) {
  if (!pattern.test(html)) {
    throw new Error(`Prerender template mismatch: missing ${label}`);
  }
  return html.replace(pattern, () => replacement);
}

function injectRouteIntoTemplate(template, { html, seo }) {
  const safeTitle = seo.title.replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  const safeDesc = escapeHtmlAttr(seo.description);
  const safeRobots = escapeHtmlAttr(seo.robots);
  const safeCanonical = escapeHtmlAttr(seo.canonicalUrl);
  const safeOgType = escapeHtmlAttr(seo.ogType);
  const safeOgImage = escapeHtmlAttr(seo.ogImage);
  const safeOgAlt = escapeHtmlAttr(seo.ogImageAlt);
  const safeJsonLd = JSON.stringify(seo.jsonLd).replaceAll('<', '\\u003c');

  let out = template;
  out = replaceOrThrow(out, /<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`, '<title>');
  out = replaceOrThrow(
    out,
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${safeDesc}" />`,
    'meta[name="description"]'
  );
  out = replaceOrThrow(
    out,
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/,
    `<meta name="robots" content="${safeRobots}" />`,
    'meta[name="robots"]'
  );
  out = replaceOrThrow(
    out,
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${safeCanonical}" />`,
    'link[rel="canonical"]'
  );
  out = replaceOrThrow(
    out,
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:type" content="${safeOgType}" />`,
    'meta[property="og:type"]'
  );
  out = replaceOrThrow(
    out,
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${safeCanonical}" />`,
    'meta[property="og:url"]'
  );
  out = replaceOrThrow(
    out,
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${escapeHtmlAttr(seo.title)}" />`,
    'meta[property="og:title"]'
  );
  out = replaceOrThrow(
    out,
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${safeDesc}" />`,
    'meta[property="og:description"]'
  );
  out = replaceOrThrow(
    out,
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:image" content="${safeOgImage}" />`,
    'meta[property="og:image"]'
  );
  out = replaceOrThrow(
    out,
    /<meta\s+property="og:image:secure_url"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:image:secure_url" content="${safeOgImage}" />`,
    'meta[property="og:image:secure_url"]'
  );
  out = replaceOrThrow(
    out,
    /<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:image:alt" content="${safeOgAlt}" />`,
    'meta[property="og:image:alt"]'
  );
  out = replaceOrThrow(
    out,
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${escapeHtmlAttr(seo.title)}" />`,
    'meta[name="twitter:title"]'
  );
  out = replaceOrThrow(
    out,
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:description" content="${safeDesc}" />`,
    'meta[name="twitter:description"]'
  );
  out = replaceOrThrow(
    out,
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:image" content="${safeOgImage}" />`,
    'meta[name="twitter:image"]'
  );
  out = replaceOrThrow(
    out,
    /<meta\s+name="twitter:image:alt"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:image:alt" content="${safeOgAlt}" />`,
    'meta[name="twitter:image:alt"]'
  );
  out = replaceOrThrow(
    out,
    /<script\s+id="structured-data"\s+type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script id="structured-data" type="application/ld+json">${safeJsonLd}</script>`,
    'script#structured-data'
  );
  out = replaceOrThrow(
    out,
    /<div id="root"><\/div>/,
    `<div id="root">${html}</div>`,
    '<div id="root"></div>'
  );

  return out;
}

async function main() {
  if (!fs.existsSync(templatePath)) {
    throw new Error(`Client build missing at ${templatePath}`);
  }

  const ssrEntry = fs
    .readdirSync(ssrDir)
    .find((file) => /^entry-server\.(m?js|cjs)$/.test(file));
  if (!ssrEntry) {
    throw new Error(`SSR entry bundle not found in ${ssrDir}`);
  }

  const template = fs.readFileSync(templatePath, 'utf-8');
  const mod = await import(pathToFileURL(path.resolve(ssrDir, ssrEntry)).href);
  const routes = mod.getAllPrerenderRoutes();

  for (const route of routes) {
    const rendered = mod.renderRoute(route);
    const fullHtml = injectRouteIntoTemplate(template, rendered);
    const outFile =
      rendered.path === '/'
        ? templatePath
        : path.resolve(distDir, rendered.path.replace(/^\/+/, ''), 'index.html');
    fs.mkdirSync(path.dirname(outFile), { recursive: true });
    fs.writeFileSync(outFile, fullHtml, 'utf-8');
  }

  const llmsFullPath = path.resolve(distDir, 'llms-full.txt');
  fs.writeFileSync(llmsFullPath, mod.getLlmsFullMarkdown(), 'utf-8');

  const sitemapXml = mod.getSitemapXml();
  fs.writeFileSync(path.resolve(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');
  const publicSitemapPath = path.resolve(rootDir, 'public/sitemap.xml');
  if (fs.existsSync(path.dirname(publicSitemapPath))) {
    fs.writeFileSync(publicSitemapPath, sitemapXml, 'utf-8');
  }

  console.log(`Prerendered ${routes.length} routes + llms-full.txt + sitemap.xml`);
}

try {
  await main();
} finally {
  fs.rmSync(ssrDir, { recursive: true, force: true });
}
