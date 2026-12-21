import type { BlogArticle, ServiceItem } from '../types/site';

/**
 * Unified Indigo pill badge styles across service categories and blog topics
 * so cards stay visually cohesive without competing pastel colors.
 */
export function getServiceCategoryPillClass(
  _category: ServiceItem['category']
): string {
  return 'bg-[#EEF2FF] text-[#3730A3] border border-[#C7D2FE]';
}

export function getBlogTopicPillClass(_topic: BlogArticle['topic']): string {
  return 'bg-[#EEF2FF] text-[#3730A3] border border-[#C7D2FE]';
}
