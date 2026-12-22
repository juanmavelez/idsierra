import { useMemo, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { SERVICES } from '../data/siteData';
import type { AppRoute, ServiceCategory, ServiceItem } from '../types/site';
import { getServiceCategoryPillClass } from '../utils/categoryTheme';
import { AppLink } from './AppLink';
import { ResilientImage } from './ResilientImage';
import { SafeLineText } from './SafeLineText';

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
  const showSpotlight =
    activeCategory === 'Todos' && !query.trim() && count > 0 && Boolean(filteredServices[0].featured);
  const gridCardCount = showSpotlight ? count - 1 : count;

  const gridColsClass =
    gridCardCount === 1
      ? 'grid-cols-1'
      : gridCardCount === 2 || gridCardCount === 4 || gridCardCount === 8
        ? 'grid-cols-1 md:grid-cols-2'
        : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3';

  const spotlightSpanClass =
    gridCardCount === 2 || gridCardCount === 4 || gridCardCount === 8
      ? 'md:col-span-2'
      : 'md:col-span-2 lg:col-span-3';

  return (
    <section
      id="servicios"
      aria-labelledby="servicios-heading"
      className="py-20 md:py-24 bg-white border-y border-[#DDE5F4]"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <h2
              id="servicios-heading"
              className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900"
            >
              Catálogo de servicios informáticos
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Soluciones integrales para empresas y particulares en Galapagar, la Sierra y
              Madrid. Presupuesto claro, asistencia remota con Splashtop e in situ sin coste de
              desplazamiento local.
            </p>
          </div>

          <search className="relative w-full lg:w-76 shrink-0">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar servicio (ej. redes, nube)"
              aria-label="Buscar servicio informático"
              className="w-full h-11 pl-10 pr-9 text-sm bg-[#F4F7FC] border border-[#DDE5F4] rounded-lg text-slate-900 placeholder:text-slate-500 focus:bg-white focus:border-[#4338CA] transition-colors"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Limpiar búsqueda"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </search>
        </div>

        <div
          role="tablist"
          aria-label="Filtrar servicios por categoría"
          className="flex items-center gap-1 p-1 bg-[#EEF2FF] rounded-lg overflow-x-auto max-w-full w-fit mb-10"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#4338CA] text-white shadow-xs'
                    : 'text-[#312E81] hover:bg-white/70'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {count === 0 ? (
          <div className="py-16 px-6 text-center border border-[#DDE5F4] rounded-xl bg-[#F4F7FC]">
            <p className="text-base font-medium text-slate-900">
              No encontramos servicios que coincidan con “{query}”.
            </p>
            <p className="mt-1.5 text-sm text-slate-600">
              Prueba con otro término o escríbenos directamente desde la sección de contacto.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setActiveCategory('Todos');
              }}
              className="mt-5 px-4 py-2.5 text-sm font-medium text-slate-900 bg-white border border-[#DDE5F4] rounded-lg hover:bg-[#F4F7FC] transition-colors cursor-pointer"
            >
              Mostrar todos los servicios
            </button>
          </div>
        ) : count === 1 ? (
          <article className="border border-[#C7D2FE] rounded-xl bg-[#EEF2FF] p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-sm text-slate-600">
                <span className="font-mono tabular-nums font-semibold text-[#4338CA]">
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
              <h3 className="text-2xl md:text-3xl font-semibold tracking-tight text-slate-900">
                <AppLink
                  route={{ page: 'service', slug: filteredServices[0].id }}
                  onNavigate={onNavigate}
                  className="hover:text-[#4338CA] transition-colors"
                >
                  <SafeLineText text={filteredServices[0].title} />
                </AppLink>
              </h3>
              <p className="text-base text-slate-700 leading-relaxed max-w-[60ch]">
                {filteredServices[0].fullDescription}
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onRequestService(filteredServices[0])}
                  className="px-5 py-2.5 text-sm font-medium text-white bg-[#4338CA] hover:bg-[#3730A3] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Solicitar este servicio
                </button>
                <AppLink
                  route={{ page: 'service', slug: filteredServices[0].id }}
                  onNavigate={onNavigate}
                  className="px-4 py-2.5 text-sm font-medium text-slate-800 bg-white border border-[#C7D2FE] hover:bg-[#F4F7FC] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  Ver página del servicio
                </AppLink>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white border border-[#C7D2FE] rounded-xl overflow-hidden">
              {filteredServices[0].image && (
                <div className="aspect-[16/9] bg-[#E8EEF9] border-b border-[#C7D2FE]">
                  <ResilientImage
                    src={filteredServices[0].image}
                    alt={filteredServices[0].imageAlt || filteredServices[0].title}
                    fallbackLabel={filteredServices[0].title}
                    width={1000}
                    height={746}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div className="p-6 space-y-4">
                <div className="text-sm font-semibold text-slate-900">Qué incluye</div>
                <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
                  {filteredServices[0].includes.map((item) => (
                    <li key={item}>— {item}</li>
                  ))}
                </ul>
                <div className="pt-4 border-t border-[#DDE5F4] flex items-baseline justify-between gap-3">
                  <span className="text-lg font-semibold text-slate-900 tabular-nums">
                    {filteredServices[0].priceLabel}
                  </span>
                  <span className="text-sm text-slate-500 text-right">
                    {filteredServices[0].warranty}
                  </span>
                </div>
              </div>
            </div>
          </article>
        ) : (
          <div className={`grid ${gridColsClass} gap-6 items-stretch`}>
            {filteredServices.map((service, index) => {
              if (showSpotlight && index === 0) {
                return (
                  <article
                    key={service.id}
                    className={`${spotlightSpanClass} grid grid-cols-1 lg:grid-cols-12 border border-[#DDE5F4] rounded-xl overflow-hidden bg-[#F4F7FC]`}
                  >
                    <div className="lg:col-span-5 min-h-[250px] lg:min-h-full bg-[#E8EEF9]">
                      <ResilientImage
                        src={service.image || ''}
                        alt={service.imageAlt || service.title}
                        fallbackLabel={service.title}
                        width={1000}
                        height={746}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="lg:col-span-7 p-6 md:p-8 flex flex-col justify-between gap-6">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-sm text-slate-500">
                          <span className="font-mono tabular-nums text-[#4338CA] font-medium">
                            {service.number}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{service.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{service.turnaround}</span>
                        </div>
                        <h3 className="mt-3 text-2xl font-semibold tracking-tight text-slate-900">
                          <AppLink
                            route={{ page: 'service', slug: service.id }}
                            onNavigate={onNavigate}
                            className="hover:text-[#4338CA] transition-colors"
                          >
                            <SafeLineText text={service.title} />
                          </AppLink>
                        </h3>
                        <p className="mt-3 text-base text-slate-600 leading-relaxed max-w-2xl">
                          {service.shortDescription}
                        </p>
                        <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-slate-700">
                          {service.includes.slice(0, 4).map((item) => (
                            <li key={item} className="leading-snug">
                              — {item}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-5 border-t border-[#DDE5F4] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                          <div className="text-xl font-semibold text-slate-900 tabular-nums">
                            {service.priceLabel}
                          </div>
                          <div className="text-sm text-slate-500">{service.priceNote}</div>
                        </div>
                        <div className="flex items-center gap-3">
                          <AppLink
                            route={{ page: 'service', slug: service.id }}
                            onNavigate={onNavigate}
                            className="px-4 py-2.5 text-sm font-medium text-slate-800 bg-white border border-[#DDE5F4] hover:bg-[#EEF2FF] rounded-lg transition-colors whitespace-nowrap shrink-0"
                          >
                            Ver detalles
                          </AppLink>
                          <button
                            type="button"
                            onClick={() => onRequestService(service)}
                            className="px-4 py-2.5 text-sm font-medium text-white bg-[#4338CA] hover:bg-[#3730A3] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            Solicitar servicio
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              }

              return (
                <article
                  key={service.id}
                  className="p-6 md:p-7 border border-[#DDE5F4] rounded-xl bg-[#F9FBFF] hover:bg-white hover:border-[#818CF8] flex flex-col justify-between gap-6 transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-sm">
                      <span className="font-mono tabular-nums font-semibold text-[#4338CA]">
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
                    <h3 className="mt-3 text-xl font-semibold tracking-tight text-slate-900 leading-snug">
                      <AppLink
                        route={{ page: 'service', slug: service.id }}
                        onNavigate={onNavigate}
                        className="hover:text-[#4338CA] transition-colors"
                      >
                        <SafeLineText text={service.title} />
                      </AppLink>
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                      {service.shortDescription}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E8EEF9] space-y-4">
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="text-base font-semibold text-slate-900 tabular-nums">
                        {service.priceLabel}
                      </span>
                      <span className="text-sm text-slate-600 text-right">
                        {service.turnaround}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <AppLink
                        route={{ page: 'service', slug: service.id }}
                        onNavigate={onNavigate}
                        className="text-sm font-medium text-slate-700 hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
                      >
                        Ver detalles
                      </AppLink>
                      <button
                        type="button"
                        onClick={() => onRequestService(service)}
                        className="inline-flex items-center gap-1 text-sm font-semibold text-[#4338CA] hover:text-[#3730A3] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>Solicitar</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
