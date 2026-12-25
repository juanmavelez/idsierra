import { GBP_PRIORITY_MUNICIPALITIES, SERVICE_ZONES } from '../data/locationsData';
import { BLOG_ARTICLES, BUSINESS_INFO, FAQ_ITEMS, SERVICES } from '../data/siteData';
import type { AppRoute } from '../types/site';
import { buildPath } from './router';

export const SITE_ORIGIN = 'https://www.idsierra.net';
const DEFAULT_OG_IMAGE = `${SITE_ORIGIN}/og-image.png`;
const DEFAULT_OG_ALT =
  'ID Sierra (Informática de la Sierra): informático a domicilio y reparación de ordenadores en Galapagar y la Sierra de Madrid';
const ORG_ID = `${SITE_ORIGIN}/#organization`;
const WEBSITE_ID = `${SITE_ORIGIN}/#website`;

export interface RouteSeoData {
  title: string;
  description: string;
  canonicalUrl: string;
  robots: string;
  ogType: 'website' | 'article';
  ogImage: string;
  ogImageAlt: string;
  jsonLd: Record<string, unknown>;
}

function toMadridIso(date: string): string {
  const offset = new Intl.DateTimeFormat('en', {
    timeZone: 'Europe/Madrid',
    timeZoneName: 'longOffset',
  })
    .formatToParts(new Date(`${date}T12:00:00Z`))
    .find((part) => part.type === 'timeZoneName')
    ?.value.replace('GMT', '');
  return `${date}T00:00:00${offset}`;
}

function resolveAssetUrl(assetPath?: string): string {
  if (!assetPath) return DEFAULT_OG_IMAGE;
  if (assetPath.startsWith('http://') || assetPath.startsWith('https://')) {
    return assetPath;
  }
  return `${SITE_ORIGIN}${assetPath.startsWith('/') ? '' : '/'}${assetPath}`;
}

export function buildOrganizationJsonLd(): Record<string, unknown> {
  return {
    '@type': ['ComputerStore', 'ProfessionalService'],
    '@id': ORG_ID,
    name: 'ID Sierra — Informática de la Sierra',
    legalName: BUSINESS_INFO.brandFullName,
    alternateName: [
      'ID Sierra',
      'Informática de la Sierra',
      'ID Sierra Informática',
      'IDSIERRA',
    ],
    description:
      'Informática de la Sierra (ID Sierra): informático a domicilio y soporte técnico en Galapagar (Madrid), con más de 20 años de experiencia. Vamos a casas y oficinas sin cobrar el desplazamiento. Reparación de ordenadores, redes Wi-Fi y cableado, copias de seguridad y nube, recuperación de datos, equipos reacondicionados y montaje a medida, y planes de mantenimiento para empresas, con soporte remoto por Splashtop SOS.',
    url: `${SITE_ORIGIN}/`,
    foundingDate: BUSINESS_INFO.foundingDate,
    telephone: '+34616991741',
    email: BUSINESS_INFO.email,
    priceRange: '€€',
    logo: `${SITE_ORIGIN}/apple-touch-icon.png`,
    image: DEFAULT_OG_IMAGE,
    hasMap: BUSINESS_INFO.googleMapsUrl,
    sameAs: [BUSINESS_INFO.googleMapsUrl],
    address: {
      '@type': 'PostalAddress',
      streetAddress: BUSINESS_INFO.address,
      addressLocality: 'Galapagar',
      addressRegion: 'Madrid',
      postalCode: '28260',
      addressCountry: 'ES',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: BUSINESS_INFO.coordinates.lat,
      longitude: BUSINESS_INFO.coordinates.lng,
    },
    areaServed: [
      ...GBP_PRIORITY_MUNICIPALITIES.map((name) => ({ '@type': 'City', name })),
      { '@type': 'AdministrativeArea', name: 'Comunidad de Madrid' },
      { '@type': 'Country', name: 'España' },
    ],
    knowsAbout: [
      'Informático a domicilio',
      'Reparación de ordenadores y portátiles',
      'Planes de mantenimiento informático para empresas (igualas)',
      'Soporte técnico remoto con Splashtop SOS',
      'Instalación de redes Wi-Fi y cableado estructurado',
      'Copias de seguridad y servicios en la nube',
      'Equipos reacondicionados y montaje de PC a medida',
      'Recuperación avanzada de datos',
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '08:30',
        closes: '20:30',
      },
    ],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: '+34616991741',
        email: BUSINESS_INFO.email,
        contactType: 'customer service',
        areaServed: 'ES',
        availableLanguage: 'Spanish',
      },
      {
        '@type': 'ContactPoint',
        telephone: '+34918588204',
        email: BUSINESS_INFO.email,
        contactType: 'technical support',
        areaServed: 'ES',
        availableLanguage: 'Spanish',
      },
      {
        '@type': 'ContactPoint',
        telephone: '+34690828420',
        email: BUSINESS_INFO.directEmail,
        contactType: 'sales',
        areaServed: 'ES',
        availableLanguage: 'Spanish',
      },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Servicios informáticos de ID Sierra',
      itemListElement: SERVICES.map((service) => ({
        '@type': 'Offer',
        url: `${SITE_ORIGIN}/servicios/${service.id}`,
        itemOffered: {
          '@type': 'Service',
          name: service.title,
          url: `${SITE_ORIGIN}/servicios/${service.id}`,
        },
      })),
    },
  };
}

export function getRouteSeo(route: AppRoute): RouteSeoData {
  const path = buildPath(route);
  const canonicalUrl = `${SITE_ORIGIN}${path}`;
  const defaultRobots = 'index, follow, max-image-preview:large';

  switch (route.page) {
    case 'home': {
      return {
        title: 'Reparación de ordenadores en Galapagar y Sierra | ID Sierra',
        description:
          'Informático a domicilio en Galapagar y la Sierra de Madrid. Reparación de ordenadores, Wi-Fi, recuperación de datos y mantenimiento para empresas.',
        canonicalUrl: `${SITE_ORIGIN}/`,
        robots: defaultRobots,
        ogType: 'website',
        ogImage: DEFAULT_OG_IMAGE,
        ogImageAlt: DEFAULT_OG_ALT,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            buildOrganizationJsonLd(),
            {
              '@type': 'WebSite',
              '@id': WEBSITE_ID,
              url: `${SITE_ORIGIN}/`,
              name: 'ID Sierra — Informática de la Sierra',
              inLanguage: 'es-ES',
              publisher: { '@id': ORG_ID },
            },
            {
              '@type': 'FAQPage',
              mainEntity: FAQ_ITEMS.map((item) => ({
                '@type': 'Question',
                name: item.question,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: item.answer,
                },
              })),
            },
          ],
        },
      };
    }

    case 'about': {
      const description =
        'Conoce a Informática de la Sierra (ID Sierra), en Galapagar: más de 20 años reparando ordenadores a domicilio, sin cobrar el desplazamiento.';
      return {
        title: 'Sobre nosotros: más de 20 años en Galapagar | ID Sierra',
        description,
        canonicalUrl,
        robots: defaultRobots,
        ogType: 'website',
        ogImage: DEFAULT_OG_IMAGE,
        ogImageAlt: DEFAULT_OG_ALT,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            buildOrganizationJsonLd(),
            {
              '@type': 'AboutPage',
              name: 'Sobre ID Sierra — Informática de la Sierra',
              description,
              url: canonicalUrl,
              inLanguage: 'es-ES',
              mainEntity: { '@id': ORG_ID },
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITE_ORIGIN}/` },
                { '@type': 'ListItem', position: 2, name: 'Sobre nosotros', item: canonicalUrl },
              ],
            },
          ],
        },
      };
    }

    case 'particulares': {
      const description =
        'Informático a domicilio en Galapagar, El Escorial, Villalba, Torrelodones y Madrid norte. Reparamos PC y portátiles, quitamos virus y arreglamos el Wi-Fi.';
      return {
        title: 'Reparación de ordenadores a domicilio | ID Sierra',
        description,
        canonicalUrl,
        robots: defaultRobots,
        ogType: 'website',
        ogImage: DEFAULT_OG_IMAGE,
        ogImageAlt: DEFAULT_OG_ALT,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            buildOrganizationJsonLd(),
            {
              '@type': 'Service',
              name: 'Reparación de ordenadores y portátiles a domicilio para particulares',
              description,
              url: canonicalUrl,
              provider: { '@id': ORG_ID },
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITE_ORIGIN}/` },
                { '@type': 'ListItem', position: 2, name: 'Particulares', item: canonicalUrl },
              ],
            },
          ],
        },
      };
    }

    case 'empresas': {
      const description =
        'Planes de mantenimiento informático, redes, copias de seguridad 3-2-1 y soporte prioritario 7 días para pymes en Galapagar, Villalba, Las Rozas y Madrid.';
      return {
        title: 'Mantenimiento informático para empresas | ID Sierra',
        description,
        canonicalUrl,
        robots: defaultRobots,
        ogType: 'website',
        ogImage: DEFAULT_OG_IMAGE,
        ogImageAlt: DEFAULT_OG_ALT,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            buildOrganizationJsonLd(),
            {
              '@type': 'Service',
              name: 'Mantenimiento y soporte informático para empresas',
              description,
              url: canonicalUrl,
              provider: { '@id': ORG_ID },
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITE_ORIGIN}/` },
                { '@type': 'ListItem', position: 2, name: 'Empresas', item: canonicalUrl },
              ],
            },
          ],
        },
      };
    }

    case 'services': {
      const description =
        'Servicios informáticos a domicilio de ID Sierra en Galapagar y Madrid: reparación de PC, planes de mantenimiento, Wi-Fi, recuperación de datos y nube.';
      return {
        title: 'Servicios informáticos en Galapagar y Madrid | ID Sierra',
        description,
        canonicalUrl,
        robots: defaultRobots,
        ogType: 'website',
        ogImage: DEFAULT_OG_IMAGE,
        ogImageAlt: DEFAULT_OG_ALT,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            buildOrganizationJsonLd(),
            {
              '@type': 'CollectionPage',
              name: 'Servicios informáticos',
              description,
              url: canonicalUrl,
              inLanguage: 'es-ES',
              mainEntity: {
                '@type': 'ItemList',
                itemListElement: SERVICES.map((service, index) => ({
                  '@type': 'ListItem',
                  position: index + 1,
                  name: service.title,
                  url: `${SITE_ORIGIN}/servicios/${service.id}`,
                })),
              },
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITE_ORIGIN}/` },
                { '@type': 'ListItem', position: 2, name: 'Servicios', item: canonicalUrl },
              ],
            },
          ],
        },
      };
    }

    case 'service': {
      const service = SERVICES.find((s) => s.id === route.slug) || SERVICES[0];
      const serviceUrl = `${SITE_ORIGIN}/servicios/${service.id}`;
      return {
        title: service.seoTitle,
        description: service.shortDescription,
        canonicalUrl: serviceUrl,
        robots: defaultRobots,
        ogType: 'website',
        ogImage: resolveAssetUrl(service.image),
        ogImageAlt: service.imageAlt || service.title,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            buildOrganizationJsonLd(),
            {
              '@type': 'Service',
              name: service.title,
              serviceType: service.category,
              description: service.fullDescription,
              url: serviceUrl,
              provider: { '@id': ORG_ID },
              areaServed: GBP_PRIORITY_MUNICIPALITIES.map((name) => ({
                '@type': 'City',
                name,
              })),
            },
            {
              '@type': 'FAQPage',
              mainEntity: service.faqs.map((item) => ({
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
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: 'Servicios',
                  item: `${SITE_ORIGIN}/servicios`,
                },
                { '@type': 'ListItem', position: 3, name: service.title, item: serviceUrl },
              ],
            },
          ],
        },
      };
    }

    case 'zones': {
      const description =
        'Zonas a las que va ID Sierra a domicilio: Galapagar, Villalba, El Escorial, Torrelodones, Las Rozas, Majadahonda, Tres Cantos, Sierra Norte y Madrid.';
      return {
        title: 'Zonas de servicio a domicilio: Sierra y Madrid | ID Sierra',
        description,
        canonicalUrl,
        robots: defaultRobots,
        ogType: 'website',
        ogImage: DEFAULT_OG_IMAGE,
        ogImageAlt: DEFAULT_OG_ALT,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            buildOrganizationJsonLd(),
            {
              '@type': 'CollectionPage',
              name: 'Zonas a las que va ID Sierra',
              description,
              url: canonicalUrl,
              inLanguage: 'es-ES',
              mainEntity: {
                '@type': 'ItemList',
                itemListElement: SERVICE_ZONES.map((zone, index) => ({
                  '@type': 'ListItem',
                  position: index + 1,
                  name: zone.name,
                  url: `${SITE_ORIGIN}/zonas/${zone.slug}`,
                })),
              },
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITE_ORIGIN}/` },
                { '@type': 'ListItem', position: 2, name: 'Zonas', item: canonicalUrl },
              ],
            },
          ],
        },
      };
    }

    case 'zone': {
      const zone = SERVICE_ZONES.find((z) => z.slug === route.slug) || SERVICE_ZONES[0];
      const zoneUrl = `${SITE_ORIGIN}/zonas/${zone.slug}`;
      return {
        title: zone.seoTitle,
        description: zone.seoDescription,
        canonicalUrl: zoneUrl,
        robots: defaultRobots,
        ogType: 'website',
        ogImage: DEFAULT_OG_IMAGE,
        ogImageAlt: DEFAULT_OG_ALT,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            buildOrganizationJsonLd(),
            {
              '@type': 'Service',
              name: zone.h1,
              serviceType: 'Reparación de ordenadores y soporte informático a domicilio',
              description: zone.seoDescription,
              url: zoneUrl,
              provider: { '@id': ORG_ID },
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
                { '@type': 'ListItem', position: 2, name: 'Zonas', item: `${SITE_ORIGIN}/zonas` },
                { '@type': 'ListItem', position: 3, name: zone.name, item: zoneUrl },
              ],
            },
          ],
        },
      };
    }

    case 'blog': {
      const description =
        'Guías prácticas escritas por técnicos de ID Sierra para resolver problemas de Windows, SSD, redes Wi-Fi, copias de seguridad y seguridad en casa o empresa.';
      return {
        title: 'Blog de soporte técnico y guías paso a paso | ID Sierra',
        description,
        canonicalUrl,
        robots: defaultRobots,
        ogType: 'website',
        ogImage: DEFAULT_OG_IMAGE,
        ogImageAlt: DEFAULT_OG_ALT,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            buildOrganizationJsonLd(),
            {
              '@type': 'Blog',
              name: 'Blog de soporte técnico de ID Sierra',
              description,
              url: canonicalUrl,
              inLanguage: 'es-ES',
              publisher: { '@id': ORG_ID },
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITE_ORIGIN}/` },
                { '@type': 'ListItem', position: 2, name: 'Blog', item: canonicalUrl },
              ],
            },
          ],
        },
      };
    }

    case 'article': {
      const article = BLOG_ARTICLES.find((a) => a.slug === route.slug) || BLOG_ARTICLES[0];
      const articleUrl = `${SITE_ORIGIN}/blog/${article.slug}`;
      const imageUrl = resolveAssetUrl(article.image);
      return {
        title: article.seoTitle,
        description: article.seoDescription,
        canonicalUrl: articleUrl,
        robots: defaultRobots,
        ogType: 'article',
        ogImage: imageUrl,
        ogImageAlt: article.imageAlt || article.title,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            buildOrganizationJsonLd(),
            {
              '@type': 'BlogPosting',
              headline: article.title,
              description: article.seoDescription,
              image: imageUrl,
              datePublished: toMadridIso(article.isoDate),
              dateModified: toMadridIso(article.updatedAt),
              inLanguage: 'es-ES',
              mainEntityOfPage: articleUrl,
              author: { '@id': ORG_ID },
              publisher: { '@id': ORG_ID },
              articleSection: article.topic,
              timeRequired: `PT${article.readingMinutes}M`,
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITE_ORIGIN}/` },
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: 'Blog',
                  item: `${SITE_ORIGIN}/blog`,
                },
                { '@type': 'ListItem', position: 3, name: article.title, item: articleUrl },
              ],
            },
          ],
        },
      };
    }

    case 'soporteRemoto': {
      const description =
        'Descarga el soporte remoto de ID Sierra en español. Abre el programa, danos el código de 9 dígitos y te ayudamos en tu ordenador.';
      return {
        title: 'Soporte remoto en español | Informática de la Sierra',
        description,
        canonicalUrl,
        robots: defaultRobots,
        ogType: 'website',
        ogImage: DEFAULT_OG_IMAGE,
        ogImageAlt: DEFAULT_OG_ALT,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            buildOrganizationJsonLd(),
            {
              '@type': 'WebPage',
              name: 'Soporte remoto de ID Sierra',
              description,
              url: canonicalUrl,
              inLanguage: 'es-ES',
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITE_ORIGIN}/` },
                { '@type': 'ListItem', position: 2, name: 'Soporte remoto', item: canonicalUrl },
              ],
            },
          ],
        },
      };
    }

    case 'contacto': {
      const description = `Llama a ID Sierra en Galapagar: ${BUSINESS_INFO.phoneDisplay} o ${BUSINESS_INFO.email}. Pide una visita a domicilio, soporte remoto o un presupuesto para tu empresa.`;
      return {
        title: 'Contacto y soporte remoto en Galapagar | ID Sierra',
        description,
        canonicalUrl,
        robots: defaultRobots,
        ogType: 'website',
        ogImage: DEFAULT_OG_IMAGE,
        ogImageAlt: DEFAULT_OG_ALT,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            buildOrganizationJsonLd(),
            {
              '@type': 'ContactPage',
              name: 'Contacto y soporte remoto de ID Sierra',
              description,
              url: canonicalUrl,
              inLanguage: 'es-ES',
              mainEntity: { '@id': ORG_ID },
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITE_ORIGIN}/` },
                { '@type': 'ListItem', position: 2, name: 'Contacto', item: canonicalUrl },
              ],
            },
          ],
        },
      };
    }

    case 'legal': {
      const isPrivacy = route.topic === 'privacidad';
      const title = isPrivacy
        ? 'Política de privacidad (RGPD) | ID Sierra'
        : 'Aviso legal (LSSI-CE) | ID Sierra';
      const description = isPrivacy
        ? 'Política de privacidad y protección de datos de Informática de la Sierra (ID Sierra) en idsierra.net.'
        : 'Aviso legal e información del titular de Informática de la Sierra (ID Sierra) en idsierra.net.';
      return {
        title,
        description,
        canonicalUrl,
        robots: 'noindex, follow',
        ogType: 'website',
        ogImage: DEFAULT_OG_IMAGE,
        ogImageAlt: DEFAULT_OG_ALT,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            buildOrganizationJsonLd(),
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITE_ORIGIN}/` },
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: isPrivacy ? 'Política de privacidad' : 'Aviso legal',
                  item: canonicalUrl,
                },
              ],
            },
          ],
        },
      };
    }

    case 'notFound': {
      return {
        title: 'Página no encontrada | ID Sierra',
        description: 'La página que buscas no existe o ha cambiado de dirección.',
        canonicalUrl,
        robots: 'noindex, follow',
        ogType: 'website',
        ogImage: DEFAULT_OG_IMAGE,
        ogImageAlt: DEFAULT_OG_ALT,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [buildOrganizationJsonLd()],
        },
      };
    }
  }
}

function setMetaContent(selector: string, content: string) {
  const tag = document.querySelector(selector);
  if (tag) {
    tag.setAttribute('content', content);
  }
}

export function applySeoToDocument(route: AppRoute): void {
  if (typeof document === 'undefined') return;
  const seo = getRouteSeo(route);

  document.title = seo.title;
  setMetaContent('meta[name="description"]', seo.description);
  setMetaContent('meta[name="robots"]', seo.robots);
  setMetaContent('meta[property="og:type"]', seo.ogType);
  setMetaContent('meta[property="og:url"]', seo.canonicalUrl);
  setMetaContent('meta[property="og:title"]', seo.title);
  setMetaContent('meta[property="og:description"]', seo.description);
  setMetaContent('meta[property="og:image"]', seo.ogImage);
  setMetaContent('meta[property="og:image:secure_url"]', seo.ogImage);
  setMetaContent('meta[property="og:image:alt"]', seo.ogImageAlt);
  setMetaContent('meta[name="twitter:title"]', seo.title);
  setMetaContent('meta[name="twitter:description"]', seo.description);
  setMetaContent('meta[name="twitter:image"]', seo.ogImage);
  setMetaContent('meta[name="twitter:image:alt"]', seo.ogImageAlt);

  let canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', seo.canonicalUrl);

  const legacyDynamic = document.getElementById('dynamic-seo-ld');
  if (legacyDynamic) legacyDynamic.remove();

  let script = document.getElementById('structured-data');
  if (!script) {
    script = document.createElement('script');
    script.id = 'structured-data';
    script.setAttribute('type', 'application/ld+json');
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(seo.jsonLd);
}
