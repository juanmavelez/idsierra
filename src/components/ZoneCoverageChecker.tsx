import { useId, useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Laptop, MapPin, MessageCircle, Search, X } from 'lucide-react';
import { SERVICE_ZONES } from '../data/locationsData';
import { BUSINESS_INFO } from '../data/siteData';
import type { AppRoute, ServiceZone } from '../types/site';
import { AppLink } from './AppLink';

interface ZoneCoverageCheckerProps {
  onNavigate: (route: AppRoute, sectionId?: string) => void;
}

const LOCALITY_ALIASES: Record<string, string[]> = {
  galapagar: ['La Navata', 'Parquelagos', 'El Guijo', 'Colmenarejo', 'San Gregorio', 'El Dorado', '28260', '28270', '28229'],
  torrelodones: ['Los Peñascales', 'La Berzosa', 'Hoyo de Manzanares', 'Torrelodones Colonia', '28250'],
  'collado-villalba': ['Polígono P-29', 'P-29', 'Los Negrales', 'Fontenebro', 'Villalba Estación', '28400'],
  'las-rozas-majadahonda': ['Európolis', 'Parque Empresarial', 'Las Matas', 'Monte Rozas', 'Majadahonda', '28230', '28220'],
  'el-escorial-san-lorenzo': ['Los Arroyos', 'Las Zorreras', 'Navalquejigo', 'Valdemorillo', 'San Lorenzo', '28280', '28200', '28210'],
  madrid: ['Moncloa', 'Aravaca', 'Mirasierra', 'Las Tablas', 'Sanchinarro', 'Fuencarral', 'Chamartín', 'Chamberí', 'Pozuelo'],
  'moralzarzal-alpedrete-guadarrama': ['Becerril de la Sierra', 'Cercedilla', 'Navacerrada', 'Collado Mediano', 'Los Molinos', '28411', '28430', '28440'],
  'colmenar-viejo-tres-cantos': ['Manzanares el Real', 'Parque Tecnológico', '28770', '28760'],
  'soto-del-real-guadalix': ['Miraflores de la Sierra', 'Guadalix de la Sierra', '28791', '28794'],
  'buitrago-sierra-norte': ['El Molar', 'Venturada', 'Lozoyuela', 'Torrelaguna', '28730'],
};

const QUICK_PICKS = [
  'Parquelagos',
  'La Navata',
  'Colmenarejo',
  'Los Arroyos',
  'P-29 Villalba',
  'Los Peñascales',
  'Las Rozas',
  'Tres Cantos',
];

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

export function ZoneCoverageChecker({ onNavigate }: ZoneCoverageCheckerProps) {
  const inputId = useId();
  const hintId = useId();
  const [query, setQuery] = useState('');

  const searchableZones = useMemo(
    () =>
      SERVICE_ZONES.map((zone) => {
        const aliases = LOCALITY_ALIASES[zone.slug] ?? [];
        const allTerms = [
          zone.name,
          zone.region,
          zone.postalCodes,
          ...zone.includedTowns,
          ...aliases,
        ];
        return {
          zone,
          terms: allTerms,
          haystack: normalizeText(allTerms.join(' ')),
        };
      }),
    []
  );

  const normalizedQuery = normalizeText(query);

  const matches = useMemo(() => {
    if (!normalizedQuery) return [];
    const tokens = normalizedQuery.split(/\s+/).filter(Boolean);
    return searchableZones
      .filter((entry) => tokens.every((token) => entry.haystack.includes(token)))
      .map((entry) => {
        const exactPlace = entry.terms.find((term) => normalizeText(term).includes(normalizedQuery));
        return { zone: entry.zone, matchedTerm: exactPlace };
      });
  }, [normalizedQuery, searchableZones]);

  const buildZoneWhatsAppUrl = (zone?: ServiceZone) => {
    const label = zone ? `${query.trim() || zone.name} (${zone.name})` : query.trim();
    const message = zone
      ? `Hola ID Sierra, consulto disponibilidad de soporte en ${label}.`
      : `Hola ID Sierra, consulto cobertura de asistencia técnica o soporte remoto para ${label}.`;
    return `https://wa.me/34616991741?text=${encodeURIComponent(message)}`;
  };

  return (
    <div className="mb-6 p-4 sm:p-5 bg-white border border-[#CBD5E1] rounded-2xl shadow-xs space-y-3.5">
      <search>
        <div className="flex flex-col md:flex-row md:items-end gap-3">
          <div className="flex-1 space-y-1">
            <label htmlFor={inputId} className="block text-sm font-semibold text-[#0F172A]">
              Comprobar cobertura en tu urbanización, municipio o código postal
            </label>
            <p id={hintId} className="text-xs text-[#475569]">
              Escribe tu zona (por ejemplo, Parquelagos, La Navata, P-29, 28260 o Valdemorillo) para
              ver desplazamiento y plazo de respuesta.
            </p>
          </div>
          <div className="relative md:w-80 shrink-0">
            <Search
              className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id={inputId}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-describedby={hintId}
              placeholder="Ej. Parquelagos, 28400..."
              className="w-full min-h-[42px] pl-9 pr-9 py-2 text-sm text-[#0F172A] bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg focus:outline-none focus:border-[#2563EB] focus:bg-white transition-colors [&::-webkit-search-cancel-button]:appearance-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Limpiar búsqueda de zona"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-md flex items-center justify-center text-[#64748B] hover:text-[#0F172A] hover:bg-[#E2E8F0] transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </search>

      <div className="flex flex-wrap items-center gap-1.5">
        <span className="text-[11px] font-semibold uppercase tracking-wide text-[#64748B] mr-1">
          Búsquedas rápidas:
        </span>
        {QUICK_PICKS.map((pick) => {
          const isActive = normalizeText(query) === normalizeText(pick);
          return (
            <button
              key={pick}
              type="button"
              onClick={() => setQuery(isActive ? '' : pick)}
              aria-pressed={isActive}
              className={`min-h-[30px] px-2.5 py-1 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#0F172A] text-white border-[#0F172A]'
                  : 'bg-[#F8FAFC] text-[#334155] border-[#E2E8F0] hover:border-[#2563EB] hover:text-[#2563EB]'
              }`}
            >
              {pick}
            </button>
          );
        })}
      </div>

      <div role="status" aria-live="polite" className="pt-0.5">
        {normalizedQuery && matches.length > 0 && (
          <div className="pt-3 border-t border-[#E2E8F0] space-y-2.5">
            <p className="text-xs font-medium text-[#047857] flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>
                {matches.length === 1
                  ? 'Cobertura directa confirmada en esta zona:'
                  : `${matches.length} corredores con cobertura para "${query.trim()}":`}
              </span>
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {matches.slice(0, 4).map(({ zone, matchedTerm }) => (
                <div
                  key={zone.slug}
                  className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] flex flex-col justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F172A]">
                        <MapPin className="w-3.5 h-3.5 text-[#059669] shrink-0" aria-hidden="true" />
                        <span>{zone.name}</span>
                      </span>
                      <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-[#ECFDF5] text-[#065F46] border border-[#A7F3D0]">
                        {zone.travelNote}
                      </span>
                    </div>
                    {matchedTerm && normalizeText(matchedTerm) !== normalizeText(zone.name) && (
                      <p className="text-xs text-[#334155]">
                        Coincidencia incluida: <strong className="font-semibold">{matchedTerm}</strong>
                      </p>
                    )}
                    <p className="text-xs text-[#475569]">
                      {zone.accessRoute} · {zone.responseEstimate}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <AppLink
                      route={{ page: 'zone', slug: zone.slug }}
                      onNavigate={onNavigate}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors"
                    >
                      <span>Ver zona</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </AppLink>
                    <a
                      href={buildZoneWhatsAppUrl(zone)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#047857] bg-white border border-[#A7F3D0] hover:bg-[#ECFDF5] rounded-lg transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Consultar WhatsApp</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {normalizedQuery && matches.length === 0 && (
          <div className="pt-3 border-t border-[#E2E8F0]">
            <div className="p-3.5 rounded-xl bg-[#0F172A] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-sm font-semibold text-white">
                  <Laptop className="w-4 h-4 text-[#38BDF8] shrink-0" aria-hidden="true" />
                  <span>Soporte remoto inmediato con {BUSINESS_INFO.remoteToolName}</span>
                </div>
                <p className="text-xs text-[#CBD5E1]">
                  No listamos “{query.trim()}” en los corredores habituales, pero resolvemos en toda
                  España por remoto o consultamos desplazamiento si estás cerca de la Sierra.
                </p>
              </div>
              <a
                href={buildZoneWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#047857] hover:bg-[#065F46] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Preguntar por tu zona</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
