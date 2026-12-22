import type { BlogArticle, ServiceItem } from '../types/site';

/**
 * Semantic pill badge styles per service category inside the clean
 * Blue / Green / Gray-Black palette.
 */
export function getServiceCategoryPillClass(
  category: ServiceItem['category']
): string {
  switch (category) {
    case 'Reparación':
      return 'bg-[#ECFDF5] text-[#065F46] border border-[#A7F3D0]';
    case 'Empresas':
      return 'bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE]';
    case 'Redes y Seguridad':
      return 'bg-[#E0F2FE] text-[#0369A1] border border-[#BAE6FD]';
    case 'Datos y Nube':
      return 'bg-[#F1F5F9] text-[#0F172A] border border-[#CBD5E1]';
  }
}

/**
 * Semantic pill badge styles per blog topic using Blue, Teal, Green, and Slate.
 */
export function getBlogTopicPillClass(topic: BlogArticle['topic']): string {
  switch (topic) {
    case 'Hardware':
      return 'bg-[#F1F5F9] text-[#0F172A] border border-[#CBD5E1]';
    case 'Redes Wi-Fi':
      return 'bg-[#E0F2FE] text-[#0369A1] border border-[#BAE6FD]';
    case 'Seguridad':
      return 'bg-[#ECFDF5] text-[#065F46] border border-[#A7F3D0]';
    case 'Windows':
      return 'bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE]';
    case 'Mantenimiento':
      return 'bg-[#F0FDFA] text-[#115E59] border border-[#99F6E4]';
  }
}
