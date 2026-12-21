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
  if (clean === '/blog' || clean === '/es/blog') {
    return { page: 'blog' };
  }
  if (clean === '/contacto' || clean === '/es/contacto') {
    return { page: 'contacto' };
  }

  const zoneMatch = clean.match(/^(?:\/es)?\/zonas\/([a-z0-9-]+)$/);
  if (zoneMatch) {
    return { page: 'zone', slug: zoneMatch[1] };
  }

  const articleMatch = clean.match(/^(?:\/es)?\/blog\/([a-z0-9-]+)$/);
  if (articleMatch) {
    return { page: 'article', slug: articleMatch[1] };
  }

  return { page: 'home' };
}

export function buildPath(route: AppRoute): string {
  switch (route.page) {
    case 'home':
      return '/';
    case 'about':
      return '/sobre-nosotros';
    case 'particulares':
      return '/particulares';
    case 'empresas':
      return '/empresas';
    case 'blog':
      return '/blog';
    case 'contacto':
      return '/contacto';
    case 'zone':
      return `/zonas/${route.slug}`;
    case 'article':
      return `/blog/${route.slug}`;
  }
}
