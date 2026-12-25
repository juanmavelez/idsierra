import { SERVICE_ZONES } from '../data/locationsData';
import { BLOG_ARTICLES, SERVICES } from '../data/siteData';
import type { AppRoute } from '../types/site';

export function parseRoute(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';

  if (clean === '/' || clean === '/es') {
    return { page: 'home' };
  }
  if (clean === '/sobre-nosotros' || clean === '/es/sobre-nosotros') {
    return { page: 'about' };
  }
  if (clean === '/particulares' || clean === '/es/particulares') {
    return { page: 'particulares' };
  }
  if (clean === '/empresas' || clean === '/es/empresas') {
    return { page: 'empresas' };
  }
  if (clean === '/servicios' || clean === '/es/servicios') {
    return { page: 'services' };
  }
  if (clean === '/zonas' || clean === '/es/zonas') {
    return { page: 'zones' };
  }
  if (clean === '/blog' || clean === '/es/blog') {
    return { page: 'blog' };
  }
  if (clean === '/contacto' || clean === '/es/contacto') {
    return { page: 'contacto' };
  }
  if (clean === '/soporte-remoto' || clean === '/es/soporte-remoto') {
    return { page: 'soporteRemoto' };
  }
  if (clean === '/aviso-legal' || clean === '/es/aviso-legal') {
    return { page: 'legal', topic: 'aviso' };
  }
  if (clean === '/politica-de-privacidad' || clean === '/es/politica-de-privacidad') {
    return { page: 'legal', topic: 'privacidad' };
  }

  const serviceMatch = clean.match(/^(?:\/es)?\/servicios\/([a-z0-9-]+)$/);
  if (serviceMatch && SERVICES.some((service) => service.id === serviceMatch[1])) {
    return { page: 'service', slug: serviceMatch[1] };
  }

  const zoneMatch = clean.match(/^(?:\/es)?\/zonas\/([a-z0-9-]+)$/);
  if (zoneMatch && SERVICE_ZONES.some((zone) => zone.slug === zoneMatch[1])) {
    return { page: 'zone', slug: zoneMatch[1] };
  }

  const articleMatch = clean.match(/^(?:\/es)?\/blog\/([a-z0-9-]+)$/);
  if (articleMatch && BLOG_ARTICLES.some((article) => article.slug === articleMatch[1])) {
    return { page: 'article', slug: articleMatch[1] };
  }

  return { page: 'notFound' };
}

export function buildPath(route: AppRoute, sectionId?: string): string {
  let base: string;
  switch (route.page) {
    case 'home':
      base = '/';
      break;
    case 'about':
      base = '/sobre-nosotros';
      break;
    case 'particulares':
      base = '/particulares';
      break;
    case 'empresas':
      base = '/empresas';
      break;
    case 'services':
      base = '/servicios';
      break;
    case 'service':
      base = `/servicios/${route.slug}`;
      break;
    case 'zones':
      base = '/zonas';
      break;
    case 'zone':
      base = `/zonas/${route.slug}`;
      break;
    case 'blog':
      base = '/blog';
      break;
    case 'article':
      base = `/blog/${route.slug}`;
      break;
    case 'contacto':
      base = '/contacto';
      break;
    case 'soporteRemoto':
      base = '/soporte-remoto';
      break;
    case 'legal':
      base = route.topic === 'privacidad' ? '/politica-de-privacidad' : '/aviso-legal';
      break;
    case 'notFound':
      base = '/404';
      break;
  }

  if (!sectionId) return base;
  return base === '/' ? `/#${sectionId}` : `${base}#${sectionId}`;
}
