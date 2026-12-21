import type { BlogArticle, ServiceItem } from '../types/site';

/**
 * Semantic pill badge styles per service category so Repair, Business,
 * Networks, and Data services are scannable at a glance.
 */
export function getServiceCategoryPillClass(
  category: ServiceItem['category']
): string {
  switch (category) {
    case 'Reparación':
      return 'bg-emerald-50 text-emerald-800 border border-emerald-200';
    case 'Empresas':
      return 'bg-[#EEF2FF] text-[#3730A3] border border-[#C7D2FE]';
    case 'Redes y Seguridad':
      return 'bg-sky-50 text-sky-800 border border-sky-200';
    case 'Datos y Nube':
      return 'bg-amber-50 text-amber-900 border border-amber-200';
  }
}

export function getBlogTopicPillClass(_topic: BlogArticle['topic']): string {
  return 'bg-[#EEF2FF] text-[#3730A3] border border-[#C7D2FE]';
}
