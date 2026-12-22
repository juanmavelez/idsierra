import { renderToString } from 'react-dom/server';
import App from './App';
import { GBP_PRIORITY_MUNICIPALITIES, SERVICE_ZONES } from './data/locationsData';
import { BLOG_ARTICLES, BUSINESS_INFO, FAQ_ITEMS, SERVICES } from './data/siteData';
import type { AppRoute } from './types/site';
import { buildPath } from './utils/router';
import { getRouteSeo, type RouteSeoData } from './utils/seo';

export interface PrerenderResult {
  route: AppRoute;
  path: string;
  html: string;
  seo: RouteSeoData;
}

export function getAllPrerenderRoutes(): AppRoute[] {
  return [
    { page: 'home' },
    { page: 'about' },
    { page: 'particulares' },
    { page: 'empresas' },
    { page: 'services' },
    ...SERVICES.map((service): AppRoute => ({ page: 'service', slug: service.id })),
    { page: 'zones' },
    ...SERVICE_ZONES.map((zone): AppRoute => ({ page: 'zone', slug: zone.slug })),
    { page: 'blog' },
    ...BLOG_ARTICLES.map((article): AppRoute => ({ page: 'article', slug: article.slug })),
    { page: 'contacto' },
    { page: 'legal', topic: 'aviso' },
    { page: 'legal', topic: 'privacidad' },
  ];
}

export function renderRoute(route: AppRoute): PrerenderResult {
  return {
    route,
    path: buildPath(route),
    html: renderToString(<App initialRoute={route} />),
    seo: getRouteSeo(route),
  };
}

export function getLlmsFullMarkdown(): string {
  const lines: string[] = [
    `# ${BUSINESS_INFO.name} (${BUSINESS_INFO.brandFullName}) — Guía completa`,
    '',
    `> Web oficial: ${BUSINESS_INFO.domain}/`,
    `> ${BUSINESS_INFO.tagline}. Más de 20 años de experiencia con sede en Galapagar (Madrid), asistencia presencial sin coste de desplazamiento local y soporte remoto en toda España mediante ${BUSINESS_INFO.remoteToolName}.`,
    '',
    '## Datos de contacto y horario',
    `- Nombre comercial: ${BUSINESS_INFO.brandFullName} / ${BUSINESS_INFO.name}`,
    `- Dirección física: ${BUSINESS_INFO.address}, ${BUSINESS_INFO.cityLine}, España`,
    `- Teléfono principal y WhatsApp: +34 ${BUSINESS_INFO.phoneDisplay} (${BUSINESS_INFO.whatsappHref})`,
    ...BUSINESS_INFO.secondaryPhones.map((p) => `- ${p.label}: +34 ${p.display}`),
    `- Correo principal de soporte: ${BUSINESS_INFO.email}`,
    `- Correo directo: ${BUSINESS_INFO.directEmail}`,
    `- Horario: ${BUSINESS_INFO.hoursSummary}. ${BUSINESS_INFO.weekendHoursNote}.`,
    `- Herramienta de soporte remoto: ${BUSINESS_INFO.remoteToolName} (${BUSINESS_INFO.remoteToolUrl})`,
    '',
    '## Cobertura geográfica',
    `Municipios prioritarios: ${GBP_PRIORITY_MUNICIPALITIES.join(', ')}.`,
    '',
    '## Catálogo completo de servicios',
  ];

  for (const service of SERVICES) {
    lines.push(
      `### ${service.number} ${service.title}`,
      `- URL: ${BUSINESS_INFO.domain}/servicios/${service.id}`,
      `- Categoría: ${service.category} | Público: ${service.audience}`,
      `- Tarifa: ${service.priceLabel} (${service.priceNote}) | Plazo: ${service.turnaround} | Garantía: ${service.warranty}`,
      `- Resumen: ${service.fullDescription}`,
      `- Incluye:`,
      ...service.includes.map((item) => `  - ${item}`),
      `- Pregunta frecuente: ${service.faq.question} -> ${service.faq.answer}`,
      ''
    );
  }

  lines.push('## Zonas de cobertura detalladas');
  for (const zone of SERVICE_ZONES) {
    lines.push(
      `### ${zone.name} (${zone.region} · CP ${zone.postalCodes})`,
      `- URL: ${BUSINESS_INFO.domain}/zonas/${zone.slug}`,
      `- Desplazamiento: ${zone.travelNote} | Plazo habitual: ${zone.responseEstimate}`,
      `- Localidades ejemplo: ${zone.includedTowns.join(', ')}`,
      `- Contexto: ${zone.localContext}`,
      ''
    );
  }

  lines.push('## Preguntas frecuentes generales');
  for (const faq of FAQ_ITEMS) {
    lines.push(`- **${faq.question}** ${faq.answer}`);
  }

  lines.push('', '## Guías técnicas publicadas');
  for (const article of BLOG_ARTICLES) {
    lines.push(
      `- [${article.title}](${BUSINESS_INFO.domain}/blog/${article.slug}) (${article.topic}, ${article.publishedDate}): ${article.excerpt}`
    );
  }

  return `${lines.join('\n')}\n`;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function getSitemapXml(lastmodDate = new Date().toISOString().slice(0, 10)): string {
  const entries: { loc: string; lastmod: string; changefreq: string; priority: string }[] = [
    { loc: `${BUSINESS_INFO.domain}/`, lastmod: lastmodDate, changefreq: 'weekly', priority: '1.0' },
    {
      loc: `${BUSINESS_INFO.domain}/sobre-nosotros`,
      lastmod: lastmodDate,
      changefreq: 'monthly',
      priority: '0.9',
    },
    {
      loc: `${BUSINESS_INFO.domain}/particulares`,
      lastmod: lastmodDate,
      changefreq: 'monthly',
      priority: '0.9',
    },
    {
      loc: `${BUSINESS_INFO.domain}/empresas`,
      lastmod: lastmodDate,
      changefreq: 'monthly',
      priority: '0.9',
    },
    {
      loc: `${BUSINESS_INFO.domain}/servicios`,
      lastmod: lastmodDate,
      changefreq: 'monthly',
      priority: '0.9',
    },
    ...SERVICES.map((service) => ({
      loc: `${BUSINESS_INFO.domain}/servicios/${service.id}`,
      lastmod: lastmodDate,
      changefreq: 'monthly',
      priority: '0.8',
    })),
    {
      loc: `${BUSINESS_INFO.domain}/zonas`,
      lastmod: lastmodDate,
      changefreq: 'monthly',
      priority: '0.9',
    },
    ...SERVICE_ZONES.map((zone) => ({
      loc: `${BUSINESS_INFO.domain}/zonas/${zone.slug}`,
      lastmod: lastmodDate,
      changefreq: 'monthly',
      priority: '0.8',
    })),
    {
      loc: `${BUSINESS_INFO.domain}/blog`,
      lastmod: lastmodDate,
      changefreq: 'weekly',
      priority: '0.9',
    },
    ...BLOG_ARTICLES.map((article) => ({
      loc: `${BUSINESS_INFO.domain}/blog/${article.slug}`,
      lastmod: article.isoDate || lastmodDate,
      changefreq: 'yearly',
      priority: '0.7',
    })),
    {
      loc: `${BUSINESS_INFO.domain}/contacto`,
      lastmod: lastmodDate,
      changefreq: 'monthly',
      priority: '0.9',
    },
  ];

  const urlNodes = entries.map(
    (entry) =>
      `  <url>\n    <loc>${escapeXml(entry.loc)}</loc>\n    <lastmod>${escapeXml(entry.lastmod)}</lastmod>\n    <changefreq>${entry.changefreq}</changefreq>\n    <priority>${entry.priority}</priority>\n  </url>`
  );

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlNodes.join('\n')}\n</urlset>\n`;
}
