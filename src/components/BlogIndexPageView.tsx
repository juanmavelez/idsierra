import { BookOpen } from 'lucide-react';
import type { AppRoute } from '../types/site';
import { BlogSection } from './BlogSection';
import { PageHeader } from './PageHeader';

interface BlogIndexPageViewProps {
  onNavigate: (route: AppRoute, sectionId?: string) => void;
}

export function BlogIndexPageView({ onNavigate }: BlogIndexPageViewProps) {
  return (
    <>
      <PageHeader
        crumbs={[{ label: 'Inicio', route: { page: 'home' } }, { label: 'Blog técnico' }]}
        onNavigate={onNavigate}
        icon={BookOpen}
        label="Guías técnicas del taller"
        headingId="blog-heading"
        title="Blog de soporte técnico"
        lead="Guías paso a paso escritas por nuestro equipo técnico para resolver incidencias frecuentes de Windows, redes Wi-Fi, copias de seguridad y mantenimiento."
      />
      <BlogSection variant="full" onNavigate={onNavigate} />
    </>
  );
}
