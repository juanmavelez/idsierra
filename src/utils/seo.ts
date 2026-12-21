import type { BlogArticle, ServiceZone } from '../types/site';

const SITE_ORIGIN = 'https://www.idsierra.com';
const DEFAULT_TITLE =
  'ID Sierra – Reparación de Ordenadores y Soporte Técnico en Galapagar y Sierra de Madrid';
const DEFAULT_DESCRIPTION =
  'ID Sierra: reparación de ordenadores, mantenimiento informático, redes Wi-Fi, recuperación de datos, equipos reacondicionados y soporte remoto con Splashtop SOS en Galapagar, la Sierra y toda la Comunidad de Madrid.';
const DYNAMIC_LD_ID = 'dynamic-seo-ld';

function setMetaContent(selector: string, content: string) {
  const tag = document.querySelector(selector);
  if (tag) {
    tag.setAttribute('content', content);
  }
}

function setCanonical(url: string) {
  let link = document.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
  setMetaContent('meta[property="og:url"]', url);
}

function setHeadMeta(title: string, description: string, canonicalPath: string) {
  const fullUrl = `${SITE_ORIGIN}${canonicalPath}`;
  document.title = title;
  setMetaContent('meta[name="description"]', description);
  setMetaContent('meta[property="og:title"]', title);
  setMetaContent('meta[property="og:description"]', description);
  setMetaContent('meta[name="twitter:title"]', title);
  setMetaContent('meta[name="twitter:description"]', description);
  setCanonical(fullUrl);
}

function injectJsonLd(data: unknown) {
  const existing = document.getElementById(DYNAMIC_LD_ID);
  if (existing) existing.remove();
  const script = document.createElement('script');
  script.id = DYNAMIC_LD_ID;
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(data);
  document.head.appendChild(script);
}

export function clearDynamicSeo() {
  const existing = document.getElementById(DYNAMIC_LD_ID);
  if (existing) existing.remove();
  setHeadMeta(DEFAULT_TITLE, DEFAULT_DESCRIPTION, '/');
}

export function updateSeoForAbout() {
  const title = 'Sobre nosotros · Más de 20 años en Galapagar y Sierra de Madrid | ID Sierra';
  const desc =
    'Conoce a ID Sierra en Galapagar (Calle Ónice, 24): más de 20 años reparando ordenadores y dando soporte técnico cercano a particulares y empresas sin desplazamiento local.';
  setHeadMeta(title, desc, '/sobre-nosotros');
  injectJsonLd({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AboutPage',
        name: 'Sobre ID Sierra',
        description: desc,
        url: `${SITE_ORIGIN}/sobre-nosotros`,
        inLanguage: 'es-ES',
        mainEntity: {
          '@id': `${SITE_ORIGIN}/#organization`,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITE_ORIGIN}/` },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Sobre nosotros',
            item: `${SITE_ORIGIN}/sobre-nosotros`,
          },
        ],
      },
    ],
  });
}

export function updateSeoForAudience(audience: 'particulares' | 'empresas') {
  if (audience === 'particulares') {
    const title = 'Reparación de ordenadores para particulares en la Sierra y Madrid | ID Sierra';
    const desc =
      'Informático a domicilio en Galapagar, El Escorial, Villalba, Torrelodones y Madrid Norte. Reparación de PC y portátiles, cambio a SSD, virus y Wi-Fi en casa.';
    setHeadMeta(title, desc, '/particulares');
    injectJsonLd({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          name: 'Reparación de ordenadores e informática a domicilio para particulares',
          description: desc,
          provider: {
            '@type': 'ComputerStore',
            name: 'ID Sierra',
            telephone: '+34616991741',
            url: SITE_ORIGIN,
          },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITE_ORIGIN}/` },
            { '@type': 'ListItem', position: 2, name: 'Particulares', item: `${SITE_ORIGIN}/particulares` },
          ],
        },
      ],
    });
    return;
  }

  const title = 'Mantenimiento informático para empresas en la Sierra y Madrid | ID Sierra';
  const desc =
    'Igualas de mantenimiento informático, redes, cableado estructurado, copias de seguridad 3-2-1 y soporte prioritario 7 días para pymes en Galapagar, Villalba, Las Rozas, Tres Cantos y Madrid.';
  setHeadMeta(title, desc, '/empresas');
  injectJsonLd({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: 'Mantenimiento informático y soporte IT para empresas',
        description: desc,
        provider: {
          '@type': 'ComputerStore',
          name: 'ID Sierra',
          telephone: '+34616991741',
          url: SITE_ORIGIN,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITE_ORIGIN}/` },
          { '@type': 'ListItem', position: 2, name: 'Empresas', item: `${SITE_ORIGIN}/empresas` },
        ],
      },
    ],
  });
}

export function updateSeoForBlogIndex() {
  setHeadMeta(
    'Blog de soporte técnico informático y guías paso a paso | ID Sierra',
    'Guías prácticas escritas por técnicos de ID Sierra para resolver problemas de Windows, SSD, redes Wi-Fi, copias de seguridad y seguridad en casa o empresa.',
    '/blog'
  );
  injectJsonLd({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITE_ORIGIN}/` },
      { '@type': 'ListItem', position: 2, name: 'Blog técnico', item: `${SITE_ORIGIN}/blog` },
    ],
  });
}

export function updateSeoForContact() {
  setHeadMeta(
    'Contacto y soporte remoto en Galapagar y Sierra de Madrid | ID Sierra',
    'Contacta con ID Sierra en Galapagar (tel. 616 99 17 41). Asistencia técnica a domicilio sin desplazamiento en la Sierra, soporte remoto y presupuesto para empresas en Madrid.',
    '/contacto'
  );
  injectJsonLd({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITE_ORIGIN}/` },
      { '@type': 'ListItem', position: 2, name: 'Contacto', item: `${SITE_ORIGIN}/contacto` },
    ],
  });
}

export function updateSeoForArticle(article: BlogArticle) {
  const path = `/blog/${article.slug}`;
  setHeadMeta(`${article.title} | ID Sierra`, article.seoDescription, path);
  injectJsonLd({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        headline: article.title,
        description: article.seoDescription,
        datePublished: article.isoDate,
        dateModified: article.isoDate,
        inLanguage: 'es-ES',
        mainEntityOfPage: `${SITE_ORIGIN}${path}`,
        author: {
          '@type': 'Organization',
          name: article.author,
        },
        publisher: {
          '@type': 'Organization',
          name: 'ID Sierra',
          url: SITE_ORIGIN,
        },
        articleSection: article.topic,
        timeRequired: `PT${article.readingMinutes}M`,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITE_ORIGIN}/` },
          { '@type': 'ListItem', position: 2, name: 'Blog técnico', item: `${SITE_ORIGIN}/blog` },
          { '@type': 'ListItem', position: 3, name: article.title, item: `${SITE_ORIGIN}${path}` },
        ],
      },
    ],
  });
}

export function updateSeoForZone(zone: ServiceZone) {
  const path = `/zonas/${zone.slug}`;
  setHeadMeta(zone.seoTitle, zone.seoDescription, path);
  injectJsonLd({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: zone.h1,
        serviceType: 'Reparación de ordenadores y soporte técnico informático',
        description: zone.seoDescription,
        provider: {
          '@type': 'ComputerStore',
          name: 'ID Sierra',
          telephone: '+34616991741',
          url: SITE_ORIGIN,
        },
        areaServed: zone.includedTowns.map((town) => ({
          '@type': 'City',
          name: town,
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: zone.localFaq.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITE_ORIGIN}/` },
          { '@type': 'ListItem', position: 2, name: 'Zonas', item: `${SITE_ORIGIN}/#zonas` },
          { '@type': 'ListItem', position: 3, name: zone.name, item: `${SITE_ORIGIN}${path}` },
        ],
      },
    ],
  });
}
