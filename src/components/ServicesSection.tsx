import { useMemo, useState } from 'react';
import { Check, Search, X } from 'lucide-react';
import { SERVICES } from '../data/siteData';
import type { AppRoute, ServiceCategory, ServiceItem } from '../types/site';
import { getServiceCategoryTheme, getServiceIcon } from '../utils/categoryTheme';
import { AppLink } from './AppLink';
import { buttonClass } from './Button';
import { SafeLineText } from './SafeLineText';
import { ScrollableTabs } from './ScrollableTabs';
import { SectionHeader } from './SectionHeader';
import { ServiceCard } from './ServiceCard';

interface ServicesSectionProps {
  onNavigate: (route: AppRoute, sectionId?: string) => void;
  onRequestService: (service: ServiceItem) => void;
}

const CATEGORIES: ServiceCategory[] = [
  'Todos',
  'Reparación',
  'Empresas',
  'Redes y Seguridad',
  'Datos y Nube',
];

export function ServicesSection({ onNavigate, onRequestService }: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('Todos');
  const [query, setQuery] = useState('');

  const filteredServices = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return SERVICES.filter((service) => {
      const matchesCategory =
        activeCategory === 'Todos' || service.category === activeCategory;
      if (!matchesCategory) return false;
      if (!normalized) return true;
      return (
        service.title.toLowerCase().includes(normalized) ||
        service.shortDescription.toLowerCase().includes(normalized) ||
        service.category.toLowerCase().includes(normalized) ||
        service.includes.some((item) => item.toLowerCase().includes(normalized))
      );
    });
  }, [activeCategory, query]);

  const count = filteredServices.length;
  const single = count === 1 ? filteredServices[0] : null;
  const SingleIcon = getServiceIcon(single?.id ?? '');
  const gridColsClass =
    count === 2 || count === 4
      ? 'grid-cols-1 md:grid-cols-2'
      : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3';

  return (
    <section id="servicios" aria-labelledby="servicios-heading" className="bg-white">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 pt-6 pb-14 md:pb-24">
        <SectionHeader
          className="mb-8"
          label="Catálogo"
          id="servicios-heading"
          title="Catálogo de servicios informáticos"
          lead="Soluciones integrales para empresas y particulares en Galapagar, la Sierra y Madrid. Presupuesto claro, asistencia remota con Splashtop e in situ sin coste de desplazamiento local."
          action={
            <search className="relative w-full lg:w-80 shrink-0">
              <Search
                className="w-5 h-5 text-[#475569] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar servicio (ej. redes, nube)"
                aria-label="Buscar servicio informático"
                className="w-full min-h-12 pl-11 pr-11 text-base bg-white border-2 border-[#94A3B8] rounded-xl text-[#0F172A] placeholder:text-[#64748B] focus:border-[#2563EB] transition-colors"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Limpiar búsqueda"
                  className="absolute right-1 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center text-[#475569] hover:text-[#0F172A] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </search>
          }
        />

        <div className="mb-10">
          <ScrollableTabs
            items={CATEGORIES}
            activeItem={activeCategory}
            onSelect={setActiveCategory}
            ariaLabel="Filtrar servicios por categoría"
          />
        </div>

        {count === 0 ? (
          <div className="py-14 px-6 text-center rounded-3xl bg-[#F1F5F9]">
            <p className="text-lg font-bold text-[#0F172A]">
              No encontramos servicios que coincidan con “{query}”.
            </p>
            <p className="mt-1.5 text-base text-[#475569]">
              Prueba con otro término o escríbenos directamente desde la sección de contacto.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setActiveCategory('Todos');
              }}
              className={`mt-5 ${buttonClass({ kind: 'nav', size: 'md' })}`}
            >
              Mostrar todos los servicios
            </button>
          </div>
        ) : single ? (
          <article className="rounded-3xl bg-[#F1F5F9] p-7 md:p-10 flex flex-wrap items-start gap-x-12 gap-y-8">
            <div className="flex-[1.4_1_360px] min-w-0 space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <span
                  aria-hidden="true"
                  className={`inline-flex items-center justify-center w-12 h-12 rounded-[14px] text-white shrink-0 ${getServiceCategoryTheme(single.category).tile}`}
                >
                  <SingleIcon className="w-6 h-6" strokeWidth={2} />
                </span>
                <span
                  className={`text-[15px] font-bold ${getServiceCategoryTheme(single.category).label}`}
                >
                  {single.category}
                </span>
                <span aria-hidden="true" className="text-[#475569]">
                  ·
                </span>
                <span className="text-[15px] text-[#475569]">{single.turnaround}</span>
              </div>
              <h3 className="text-[clamp(24px,2.6vw,32px)] leading-[1.15] tracking-[-0.02em] font-bold">
                <AppLink
                  route={{ page: 'service', slug: single.id }}
                  onNavigate={onNavigate}
                  className="hover:text-[#1D4ED8] transition-colors"
                >
                  <SafeLineText text={single.title} />
                </AppLink>
              </h3>
              <p className="max-w-[60ch] text-[17px] leading-relaxed text-[#334155]">
                {single.fullDescription}
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onRequestService(single)}
                  className={buttonClass({ kind: 'primary', size: 'lg' })}
                >
                  Solicitar este servicio
                </button>
                <AppLink
                  route={{ page: 'service', slug: single.id }}
                  onNavigate={onNavigate}
                  className={buttonClass({ kind: 'nav', size: 'lg' })}
                >
                  Ver página del servicio
                </AppLink>
              </div>
            </div>

            <div className="flex-[1_1_320px] min-w-0">
              <div className="text-[17px] font-bold">Qué incluye</div>
              <ul className="mt-2 divide-y-2 divide-[#CBD5E1]">
                {single.includes.map((item) => (
                  <li key={item} className="flex gap-3 py-3 text-base leading-snug">
                    <Check
                      className="w-5 h-5 shrink-0 mt-0.5 text-[#047857]"
                      strokeWidth={2.6}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-4 border-t-2 border-[#CBD5E1] flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <span className="font-display text-xl font-extrabold tabular-nums">
                  {single.priceLabel}
                </span>
                <span className="text-[15px] text-[#475569]">{single.warranty}</span>
              </div>
            </div>
          </article>
        ) : (
          <div className={`grid ${gridColsClass} gap-6 items-stretch`}>
            {filteredServices.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                onNavigate={onNavigate}
                onRequest={onRequestService}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
