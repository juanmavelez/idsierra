import { useMemo, useState } from 'react';
import { ArrowUpRight, Check, Search, Wrench, X } from 'lucide-react';
import { SERVICES } from '../data/siteData';
import type { ServiceCategory, ServiceItem } from '../types/site';
import { getServiceCategoryPillClass } from '../utils/categoryTheme';
import { ResilientImage } from './ResilientImage';
import { SafeLineText } from './SafeLineText';

interface ServicesSectionProps {
  onSelectServiceForDetail: (service: ServiceItem) => void;
  onRequestService: (service: ServiceItem) => void;
}

const CATEGORIES: ServiceCategory[] = [
  'Todos',
  'Reparación',
  'Empresas',
  'Redes y Seguridad',
  'Datos y Nube',
];

const FLAGSHIP_IDS = new Set(['reparacion-mantenimiento', 'igualas-mantenimiento']);
const SPECIALTY_MID_IDS = new Set(['soporte-in-situ-remoto', 'redes-cableado-estructurado']);

export function ServicesSection({
  onSelectServiceForDetail,
  onRequestService,
}: ServicesSectionProps) {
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

  const isDefaultView = activeCategory === 'Todos' && !query.trim();
  const count = filteredServices.length;

  const flagshipServices = isDefaultView
    ? SERVICES.filter((s) => FLAGSHIP_IDS.has(s.id))
    : [];
  const midServices = isDefaultView
    ? SERVICES.filter((s) => SPECIALTY_MID_IDS.has(s.id))
    : [];
  const directoryServices = isDefaultView
    ? SERVICES.filter((s) => !FLAGSHIP_IDS.has(s.id) && !SPECIALTY_MID_IDS.has(s.id))
    : filteredServices;

  const renderDirectoryList = (items: ServiceItem[], headerTitle: string) => (
    <div className="border border-[#DDE5F4] rounded-xl bg-white overflow-hidden">
      <div className="px-5 py-3 bg-[#F4F7FC] border-b border-[#DDE5F4] flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm font-semibold text-slate-900">{headerTitle}</span>
        <span className="text-xs text-slate-500">
          Pulsa «Ver detalles» para ver todo lo que incluye cada servicio
        </span>
      </div>
      <ul className="divide-y divide-[#E8EEF9]">
        {items.map((service) => (
          <li
            key={service.id}
            className="p-5 md:px-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-[#F9FBFF] transition-colors"
          >
            <div className="flex items-start gap-4 min-w-0 flex-1">
              <span className="font-mono text-sm font-semibold text-[#4338CA] tabular-nums pt-1 shrink-0">
                {service.number}
              </span>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span
                    className={`px-2.5 py-0.5 font-semibold rounded-full ${getServiceCategoryPillClass(
                      service.category
                    )}`}
                  >
                    {service.category}
                  </span>
                  <span className="text-slate-500 font-medium">{service.turnaround}</span>
                </div>
                <h3 className="mt-1.5 text-lg font-semibold tracking-tight text-slate-900 leading-snug">
                  <SafeLineText text={service.title} />
                </h3>
                <p className="mt-1 text-sm sm:text-[15px] text-slate-600 leading-relaxed max-w-[66ch]">
                  {service.shortDescription}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap sm:flex-nowrap items-center justify-between lg:justify-end gap-4 pl-9 lg:pl-0 shrink-0">
              <span className="text-sm font-semibold text-slate-900 tabular-nums whitespace-nowrap">
                {service.priceLabel}
              </span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => onSelectServiceForDetail(service)}
                  className="px-3 py-1.5 text-sm font-medium text-slate-700 hover:text-slate-900 bg-[#F4F7FC] hover:bg-[#EEF2FF] border border-[#DDE5F4] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Ver detalles<span className="sr-only"> de {service.title}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onRequestService(service)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-sm font-semibold text-[#4338CA] hover:text-[#3730A3] hover:bg-[#EEF2FF] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>
                    Solicitar<span className="sr-only"> {service.title}</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <section
      id="servicios"
      aria-labelledby="servicios-heading"
      className="py-20 md:py-24 bg-white border-y border-[#DDE5F4]"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase bg-[#EEF2FF] text-[#4338CA] border border-[#C7D2FE]">
              <Wrench className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Qué hacemos · Servicios</span>
            </div>
            <h2
              id="servicios-heading"
              className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight text-slate-900"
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

        {/* Interactive Category Filter Buttons */}
        <div
          role="group"
          aria-label="Filtrar servicios por categoría"
          className="flex items-center gap-1 p-1 bg-[#EEF2FF] rounded-lg overflow-x-auto max-w-full w-fit mb-10"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 text-sm rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#4338CA] text-white font-semibold shadow-xs'
                    : 'text-[#312E81] font-medium hover:bg-white/70'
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
                <SafeLineText text={filteredServices[0].title} />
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
                <button
                  type="button"
                  onClick={() => onSelectServiceForDetail(filteredServices[0])}
                  className="px-4 py-2.5 text-sm font-medium text-slate-800 bg-white border border-[#C7D2FE] hover:bg-[#F4F7FC] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Ver todos los detalles
                </button>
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
        ) : isDefaultView ? (
          <div className="space-y-6">
            {/* Tier 1: Flagship Bento Duo */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
              {flagshipServices.map((service) => {
                const isBusiness = service.id === 'igualas-mantenimiento';
                return (
                  <article
                    key={service.id}
                    className={`rounded-xl overflow-hidden flex flex-col justify-between transition-colors ${
                      isBusiness
                        ? 'bg-gradient-to-br from-[#EEF2FF] via-[#F5F7FF] to-white border-2 border-[#818CF8]'
                        : 'bg-[#F9FBFF] border-2 border-[#C7D2FE]'
                    }`}
                  >
                    <div>
                      {service.image && (
                        <div className="h-40 sm:h-44 bg-[#E8EEF9] border-b border-[#C7D2FE] overflow-hidden">
                          <ResilientImage
                            src={service.image}
                            alt={service.imageAlt || service.title}
                            fallbackLabel={service.title}
                            width={1000}
                            height={746}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}
                      <div className="p-6 md:p-7">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                          <div className="flex items-center gap-2">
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
                          <span className="text-xs font-semibold text-slate-600">
                            {isBusiness ? 'Pymes y oficinas' : 'Hogar y empresa'}
                          </span>
                        </div>

                        <h3 className="mt-3 text-xl md:text-2xl font-semibold tracking-tight text-slate-900 leading-snug">
                          <SafeLineText text={service.title} />
                        </h3>
                        <p className="mt-2.5 text-[15px] text-slate-600 leading-relaxed">
                          {service.shortDescription}
                        </p>

                        <ul className="mt-4 space-y-2 text-sm text-slate-700">
                          {service.includes.slice(0, isBusiness ? 2 : 4).map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <Check
                                className="w-4 h-4 text-[#4338CA] mt-0.5 shrink-0"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>

                        {!isBusiness && (
                          <p className="mt-4 px-3.5 py-2.5 rounded-lg bg-white border border-[#DDE5F4] text-xs sm:text-sm text-slate-700">
                            <span className="font-semibold text-slate-900">Ideal para: </span>
                            {service.idealFor}
                          </p>
                        )}
                      </div>
                    </div>

                    <div
                      className={`px-6 md:px-7 py-4 border-t flex flex-wrap items-center justify-between gap-4 ${
                        isBusiness
                          ? 'border-[#C7D2FE] bg-white/70'
                          : 'border-[#DDE5F4] bg-white'
                      }`}
                    >
                      <div>
                        <div className="text-base font-semibold text-slate-900 tabular-nums">
                          {service.priceLabel}
                        </div>
                        <div className="text-xs text-slate-500">{service.turnaround}</div>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => onSelectServiceForDetail(service)}
                          className="px-3.5 py-2 text-sm font-medium text-slate-800 bg-white border border-[#DDE5F4] hover:bg-[#EEF2FF] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Ver detalles<span className="sr-only"> de {service.title}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onRequestService(service)}
                          className="px-4 py-2 text-sm font-medium text-white bg-[#4338CA] hover:bg-[#3730A3] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Solicitar<span className="sr-only"> {service.title}</span>
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Tier 2: High-Demand Mid Bento Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              {midServices.map((service) => (
                <article
                  key={service.id}
                  className="p-6 border border-[#DDE5F4] rounded-xl bg-[#F9FBFF] hover:bg-white hover:border-[#818CF8] flex flex-col justify-between gap-5 transition-colors"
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
                      <SafeLineText text={service.title} />
                    </h3>
                    <p className="mt-2 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                      {service.shortDescription}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E8EEF9] flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <span className="text-base font-semibold text-slate-900 tabular-nums">
                        {service.priceLabel}
                      </span>
                      <span className="text-xs text-slate-500 block">{service.turnaround}</span>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => onSelectServiceForDetail(service)}
                        className="text-sm font-medium text-slate-700 hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Ver detalles<span className="sr-only"> de {service.title}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onRequestService(service)}
                        className="inline-flex items-center gap-1 text-sm font-semibold text-[#4338CA] hover:text-[#3730A3] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>
                          Solicitar<span className="sr-only"> {service.title}</span>
                        </span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Tier 3: Scannable Directory Rows */}
            {renderDirectoryList(directoryServices, 'Más servicios especializados')}
          </div>
        ) : (
          renderDirectoryList(
            filteredServices,
            `${count} ${count === 1 ? 'servicio encontrado' : 'servicios encontrados'}`
          )
        )}
      </div>
    </section>
  );
}
