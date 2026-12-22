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
      return 'bg-[#FEF3C7] text-[#92400E] border border-[#FDE68A]';
    case 'Empresas':
      return 'bg-[#DBEAFE] text-[#1E40AF] border border-[#BFDBFE]';
    case 'Redes y Seguridad':
      return 'bg-[#E0F2FE] text-[#075985] border border-[#BAE6FD]';
    case 'Datos y Nube':
      return 'bg-[#D1FAE5] text-[#065F46] border border-[#A7F3D0]';
  }
}

/**
 * Semantic pill badge styles per blog topic so users immediately distinguish
 * hardware, networking, security, Windows, and preventive maintenance guides.
 */
export function getBlogTopicPillClass(topic: BlogArticle['topic']): string {
  switch (topic) {
    case 'Hardware':
      return 'bg-[#FFEDD5] text-[#9A3412] border border-[#FED7AA]';
    case 'Redes Wi-Fi':
      return 'bg-[#E0F2FE] text-[#075985] border border-[#BAE6FD]';
    case 'Seguridad':
      return 'bg-[#D1FAE5] text-[#065F46] border border-[#A7F3D0]';
    case 'Windows':
      return 'bg-[#DBEAFE] text-[#1E40AF] border border-[#BFDBFE]';
    case 'Mantenimiento':
      return 'bg-[#FEF3C7] text-[#92400E] border border-[#FDE68A]';
  }
}
