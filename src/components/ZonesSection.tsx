import { useState } from 'react';
import { ArrowRight, ArrowUpRight, MapPin, MessageCircle } from 'lucide-react';
import { SERVICE_ZONES } from '../data/locationsData';
import { BUSINESS_INFO } from '../data/siteData';
import type { ServiceZone, ZoneRegion } from '../types/site';

interface ZonesSectionProps {
  onSelectZone: (zone: ServiceZone) => void;
}

type RegionFilter = 'Todas' | ZoneRegion;

const REGIONS: RegionFilter[] = [
  'Todas',
  'Sierra Noroeste · A-6',
  'Sierra Norte · M-607 / A-1',
  'Madrid Capital · Eje Norte / A-6',
];

export function ZonesSection({ onSelectZone }: ZonesSectionProps) {
  const [regionFilter, setRegionFilter] = useState<RegionFilter>('Todas');

  const filteredZones = SERVICE_ZONES.filter(
    (zone) => regionFilter === 'Todas' || zone.region === regionFilter
  );

  const count = filteredZones.length;
  const gridColsClass =
    count === 1
      ? 'grid-cols-1'
      : count === 2 || count === 4
        ? 'grid-cols-1 md:grid-cols-2'
        : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3';

  return (
    <section
      id="zonas"
      aria-labelledby="zonas-heading"
      className="py-20 md:py-24 bg-[#F4F7FC] border-b border-[#DDE5F4]"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div className="flex flex-col gap-6 mb-10">
          <div className="max-w-3xl">
            <h2
              id="zonas-heading"
              className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900"
            >
              Ejemplos de zonas donde trabajamos habitualmente
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Estas páginas recogen algunos de los municipios más habituales en la Sierra y
              Madrid, pero no limitan nuestra cobertura: si estás en una localidad cercana o
              necesitas soporte remoto con Splashtop SOS, escríbenos igualmente.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar zonas de cobertura por corredor"
            className="flex items-center gap-1 p-1 bg-[#EEF2FF] border border-[#DDE5F4] rounded-lg overflow-x-auto max-w-full w-fit"
          >
            {REGIONS.map((region) => {
              const isActive = regionFilter === region;
              const label =
                region === 'Todas'
                  ? 'Todas (10 ejemplos)'
                  : region === 'Madrid Capital · Eje Norte / A-6'
                    ? 'Madrid Capital'
                    : region;
              return (
                <button
                  key={region}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setRegionFilter(region)}
                  className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#4338CA] text-white shadow-xs'
                      : 'text-[#312E81] hover:bg-white/70'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {count === 1 ? (
          <article className="p-6 md:p-10 bg-white border border-[#DDE5F4] rounded-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center gap-2 text-sm text-[#4338CA] font-medium">
                <MapPin className="w-4 h-4 text-[#4338CA] shrink-0" aria-hidden="true" />
                <span>{filteredZones[0].region}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{filteredZones[0].postalCodes}</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-semibold tracking-tight text-slate-900">
                <a
                  href={`/zonas/${filteredZones[0].slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectZone(filteredZones[0]);
                  }}
                  className="hover:text-[#4338CA] transition-colors"
                >
                  {filteredZones[0].name}
                </a>
              </h3>
              <p className="text-base text-slate-600 leading-relaxed max-w-[60ch]">
                {filteredZones[0].localContext}
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <a
                  href={`/zonas/${filteredZones[0].slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectZone(filteredZones[0]);
                  }}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-medium text-white bg-[#4338CA] hover:bg-[#3730A3] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Abrir página de {filteredZones[0].name}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
            <div className="lg:col-span-5 p-6 bg-[#EEF2FF] border border-[#C7D2FE] rounded-xl space-y-3 text-sm">
              <div className="font-semibold text-slate-900">Ejemplos de distritos y zonas</div>
              <p className="text-slate-600 leading-relaxed">
                {filteredZones[0].includedTowns.join(' · ')} y zonas próximas
              </p>
              <div className="pt-3 border-t border-[#C7D2FE] text-slate-700">
                <div className="text-slate-500">Acceso</div>
                <div className="font-medium mt-0.5">{filteredZones[0].accessRoute}</div>
              </div>
            </div>
          </article>
        ) : (
          <div className={`grid ${gridColsClass} gap-6`}>
            {filteredZones.map((zone) => (
              <article
                key={zone.slug}
                className="p-6 md:p-7 bg-white border border-[#DDE5F4] rounded-xl hover:border-[#818CF8] transition-colors flex flex-col justify-between gap-5"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold px-2.5 py-1 rounded-full bg-[#EEF2FF] text-[#3730A3] border border-[#C7D2FE] w-fit">
                    <MapPin className="w-3.5 h-3.5 text-[#4338CA] shrink-0" aria-hidden="true" />
                    <span className="truncate">{zone.region}</span>
                  </div>
                  <h3 className="mt-3 text-xl font-semibold tracking-tight text-slate-900 leading-snug">
                    <a
                      href={`/zonas/${zone.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectZone(zone);
                      }}
                      className="hover:text-[#4338CA] transition-colors"
                    >
                      {zone.name}
                    </a>
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                    {zone.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E8EEF9] space-y-3">
                  <div className="text-sm text-slate-500 leading-relaxed">
                    {zone.includedTowns.join(' · ')}
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-medium text-slate-700 truncate">
                      {zone.travelNote}
                    </span>
                    <a
                      href={`/zonas/${zone.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectZone(zone);
                      }}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-[#4338CA] hover:text-[#3730A3] whitespace-nowrap shrink-0"
                    >
                      <span>Ver página</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Open-ended coverage reassurance banner */}
        <div className="mt-8 p-6 md:p-8 bg-[#EEF2FF] border border-[#C7D2FE] rounded-xl flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h3 className="text-lg font-semibold text-slate-900">
              ¿Tu pueblo o barrio no aparece en la lista?
            </h3>
            <p className="mt-1.5 text-[15px] text-slate-700 leading-relaxed">
              Los anteriores son solo ejemplos de zonas frecuentes. También nos desplazamos a
              urbanizaciones, pueblos cercanos y otros puntos de la Comunidad de Madrid, y
              atendemos cualquier ubicación en remoto mediante {BUSINESS_INFO.remoteToolName}.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={BUSINESS_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-[15px] font-medium text-white bg-[#047857] hover:bg-[#065F46] rounded-lg transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Preguntar por WhatsApp</span>
            </a>
            <a
              href="#contacto"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-[15px] font-medium text-[#312E81] bg-white hover:bg-[#F4F7FC] border border-[#C7D2FE] rounded-lg transition-colors whitespace-nowrap"
            >
              <span>Consultar mi zona</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
