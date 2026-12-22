import { useMemo, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { SERVICES } from '../data/siteData';
import type { AppRoute, ServiceCategory, ServiceItem } from '../types/site';
import { getServiceCategoryPillClass } from '../utils/categoryTheme';
import { AppLink } from './AppLink';
import { SafeLineText } from './SafeLineText';
import { ScrollableTabs } from './ScrollableTabs';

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
  const gridColsClass =
    count === 1
      ? 'grid-cols-1'
      : count === 2 || count === 4
        ? 'grid-cols-1 md:grid-cols-2'
        : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3';

  return (
    <section
      id="servicios"
      aria-labelledby="servicios-heading"
      className="py-16 md:py-20 bg-white border-b border-[#E2E8F0]"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <h2
              id="servicios-heading"
              className="text-3xl md:text-4xl font-semibold tracking-tight text-[#0F172A]"
            >
              Catálogo de servicios informáticos
            </h2>
            <p className="mt-3 text-base text-[#475569] leading-relaxed">
              Soluciones integrales para empresas y particulares en Galapagar, la Sierra y
              Madrid. Presupuesto claro, asistencia remota con Splashtop e in situ sin coste de
              desplazamiento local.
            </p>
          </div>

          <search className="relative w-full lg:w-76 shrink-0">
            <Search
              className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar servicio (ej. redes, nube)"
              aria-label="Buscar servicio informático"
              className="w-full h-11 pl-10 pr-9 text-sm bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg text-[#0F172A] placeholder:text-[#64748B] focus:bg-white focus:border-[#2563EB] transition-colors"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Limpiar búsqueda"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#64748B] hover:text-[#0F172A] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </search>
        </div>

        <div className="mb-10">
          <ScrollableTabs
            items={CATEGORIES}
            activeItem={activeCategory}
            onSelect={setActiveCategory}
            ariaLabel="Filtrar servicios por categoría"
          />
        </div>

        {count === 0 ? (
          <div className="py-16 px-6 text-center border border-[#E2E8F0] rounded-xl bg-[#F8FAFC]">
            <p className="text-base font-medium text-[#0F172A]">
              No encontramos servicios que coincidan con “{query}”.
            </p>
            <p className="mt-1.5 text-sm text-[#475569]">
              Prueba con otro término o escríbenos directamente desde la sección de contacto.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setActiveCategory('Todos');
              }}
              className="mt-5 px-4 py-2.5 text-sm font-medium text-[#0F172A] bg-white border border-[#E2E8F0] rounded-lg hover:bg-[#F1F5F9] transition-colors cursor-pointer"
            >
              Mostrar todos los servicios
            </button>
          </div>
        ) : count === 1 ? (
          <article className="border border-[#E2E8F0] rounded-2xl bg-[#F8FAFC] p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-sm text-[#475569]">
                <span className="font-mono tabular-nums font-semibold text-[#2563EB]">
                  {filteredServices[0].number}
                </span>
                <span
                  className={`px-2.5 py-0.5 text-xs font-semibold rounded-full ${getServiceCategoryPillClass(
                    filteredServices[0].category
                  )}`}
                >
                  {filteredServices[0].category}
                </span>
                <span aria-hidden="true">·</span>
                <span>{filteredServices[0].turnaround}</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-semibold tracking-tight text-[#0F172A]">
                <AppLink
                  route={{ page: 'service', slug: filteredServices[0].id }}
                  onNavigate={onNavigate}
                  className="hover:text-[#2563EB] transition-colors"
                >
                  <SafeLineText text={filteredServices[0].title} />
                </AppLink>
              </h3>
              <p className="text-base text-[#334155] leading-relaxed max-w-[60ch]">
                {filteredServices[0].fullDescription}
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onRequestService(filteredServices[0])}
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Solicitar este servicio
                </button>
                <AppLink
                  route={{ page: 'service', slug: filteredServices[0].id }}
                  onNavigate={onNavigate}
                  className="px-4 py-2.5 text-sm font-medium text-[#0F172A] bg-white border border-[#CBD5E1] hover:border-[#2563EB] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  Ver página del servicio
                </AppLink>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-4">
              <div className="text-sm font-semibold text-[#0F172A]">Qué incluye</div>
              <ul className="space-y-2.5 text-sm text-[#334155] leading-relaxed">
                {filteredServices[0].includes.map((item) => (
                  <li key={item}>— {item}</li>
                ))}
              </ul>
              <div className="pt-4 border-t border-[#E2E8F0] flex items-baseline justify-between gap-3">
                <span className="text-lg font-semibold text-[#0F172A] tabular-nums">
                  {filteredServices[0].priceLabel}
                </span>
                <span className="text-sm text-[#475569] text-right">
                  {filteredServices[0].warranty}
                </span>
              </div>
            </div>
          </article>
        ) : (
          <div className={`grid ${gridColsClass} gap-6 items-stretch`}>
            {filteredServices.map((service) => (
              <article
                key={service.id}
                className="p-6 md:p-7 border border-[#E2E8F0] rounded-2xl bg-[#F8FAFC] hover:bg-white hover:border-[#2563EB] flex flex-col justify-between gap-5 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-sm">
                    <span className="font-mono tabular-nums font-semibold text-[#2563EB]">
                      {service.number}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 text-xs font-semibold rounded-full ${getServiceCategoryPillClass(
                        service.category
                      )}`}
                    >
                      {service.category}
                    </span>
                  </div>
                  <h3 className="mt-3 text-xl font-semibold tracking-tight text-[#0F172A] leading-snug">
                    <AppLink
                      route={{ page: 'service', slug: service.id }}
                      onNavigate={onNavigate}
                      className="hover:text-[#2563EB] transition-colors"
                    >
                      <SafeLineText text={service.title} />
                    </AppLink>
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-[15px] text-[#475569] leading-relaxed">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E2E8F0] space-y-4">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-base font-semibold text-[#0F172A] tabular-nums">
                      {service.priceLabel}
                    </span>
                    <span className="text-sm text-[#475569] text-right">
                      {service.turnaround}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <AppLink
                      route={{ page: 'service', slug: service.id }}
                      onNavigate={onNavigate}
                      className="text-sm font-medium text-[#334155] hover:text-[#0F172A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
                    >
                      Ver detalles
                    </AppLink>
                    <button
                      type="button"
                      onClick={() => onRequestService(service)}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Solicitar</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
