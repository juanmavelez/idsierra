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
    { page: 'soporteRemoto' },
    { page: 'legal', topic: 'aviso' },
    { page: 'legal', topic: 'privacidad' },
    { page: 'notFound' },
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
    `> ${BUSINESS_INFO.tagline}. Más de 20 años de experiencia, con taller en Galapagar (Madrid). Vamos a casas y oficinas sin cobrar el desplazamiento y damos soporte remoto en toda España con ${BUSINESS_INFO.remoteToolName}.`,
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
    '## Zonas a las que vamos',
    `Municipios a los que vamos a menudo: ${GBP_PRIORITY_MUNICIPALITIES.join(', ')}.`,
    '',
    '## Todos los servicios',
  ];

  for (const service of SERVICES) {
    lines.push(
      `### ${service.number} ${service.title}`,
      `- URL: ${BUSINESS_INFO.domain}/servicios/${service.id}`,
      `- Categoría: ${service.category} | Público: ${service.audience}`,
      `- Precio: ${service.priceLabel} (${service.priceNote}) | Plazo: ${service.turnaround} | Garantía: ${service.warranty}`,
      `- Resumen: ${service.fullDescription}`,
      `- Incluye:`,
      ...service.includes.map((item) => `  - ${item}`),
      ...service.faqs.map((item) => `- Pregunta frecuente: ${item.question} -> ${item.answer}`),
      ''
    );
  }

  lines.push('## Zonas a las que vamos, una a una');
  for (const zone of SERVICE_ZONES) {
    lines.push(
      `### ${zone.name} (${zone.region} · CP ${zone.postalCodes})`,
      `- URL: ${BUSINESS_INFO.domain}/zonas/${zone.slug}`,
      `- Desplazamiento: ${zone.travelNote} | Plazo habitual: ${zone.responseEstimate}`,
      `- Ejemplos: ${zone.includedTowns.join(', ')}`,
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

const STATIC_PAGE_UPDATED_AT = {
  '/': '2026-12-25',
  '/sobre-nosotros': '2026-12-25',
  '/particulares': '2026-12-25',
  '/empresas': '2026-12-25',
  '/servicios': '2026-12-25',
  '/zonas': '2026-12-25',
  '/blog': '2026-12-25',
  '/contacto': '2026-12-25',
  '/soporte-remoto': '2026-12-25',
};

export function getSitemapXml(): string {
  const staticEntry = (path: keyof typeof STATIC_PAGE_UPDATED_AT) => ({
    loc: `${BUSINESS_INFO.domain}${path}`,
    lastmod: STATIC_PAGE_UPDATED_AT[path],
  });
  const entries: { loc: string; lastmod: string }[] = [
    staticEntry('/'),
    staticEntry('/sobre-nosotros'),
    staticEntry('/particulares'),
    staticEntry('/empresas'),
    staticEntry('/servicios'),
    ...SERVICES.map((service) => ({
      loc: `${BUSINESS_INFO.domain}/servicios/${service.id}`,
      lastmod: service.updatedAt,
    })),
    staticEntry('/zonas'),
    ...SERVICE_ZONES.map((zone) => ({
      loc: `${BUSINESS_INFO.domain}/zonas/${zone.slug}`,
      lastmod: zone.updatedAt,
    })),
    staticEntry('/blog'),
    ...BLOG_ARTICLES.map((article) => ({
      loc: `${BUSINESS_INFO.domain}/blog/${article.slug}`,
      lastmod: article.updatedAt,
    })),
    staticEntry('/contacto'),
    staticEntry('/soporte-remoto'),
  ];

  // lastmod is hand-maintained: a build date on every URL teaches crawlers to ignore it
  const urlNodes = entries.map(
    (entry) =>
      `  <url>\n    <loc>${escapeXml(entry.loc)}</loc>\n    <lastmod>${entry.lastmod}</lastmod>\n  </url>`
  );

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlNodes.join('\n')}\n</urlset>\n`;
}
