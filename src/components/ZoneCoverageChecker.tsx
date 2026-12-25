import { useId, useMemo, useState } from 'react';
import { CheckCircle2, Laptop, MapPin, Search, X } from 'lucide-react';
import { SERVICE_ZONES } from '../data/locationsData';
import { BUSINESS_INFO } from '../data/siteData';
import type { AppRoute, ServiceZone } from '../types/site';
import { AppLink } from './AppLink';
import { buttonClass, ForwardArrow, WhatsAppButton } from './Button';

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

const QUERY_STOPWORDS = new Set(['de', 'del', 'la', 'las', 'el', 'los', 'y']);

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function containsWholePhrase(text: string, phrase: string): boolean {
  if (!phrase) return false;
  return new RegExp(`(?:^|[^a-z0-9])${escapeRegExp(phrase)}(?:[^a-z0-9]|$)`).test(text);
}

function significantTokens(query: string): string[] {
  return query.split(/\s+/).filter((token) => token && !QUERY_STOPWORDS.has(token));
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

    const tokens = significantTokens(normalizedQuery);
    const scored = searchableZones
      .map((entry) => {
        const containedTerms = entry.terms.filter((term) => {
          const normalizedTerm = normalizeText(term);
          return (
            normalizedTerm.length >= 4 && containsWholePhrase(normalizedQuery, normalizedTerm)
          );
        });
        const tokenMatch =
          tokens.length > 0 && tokens.every((token) => entry.haystack.includes(token));
        if (!containedTerms.length && !tokenMatch) return null;

        const exactPlace =
          containedTerms.sort((a, b) => normalizeText(b).length - normalizeText(a).length)[0] ??
          entry.terms.find((term) => normalizeText(term).includes(normalizedQuery));
        const score = exactPlace ? normalizeText(exactPlace).length : 0;
        return { zone: entry.zone, matchedTerm: exactPlace, score, contained: containedTerms.length > 0 };
      })
      .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry));

    const containedMatches = scored.filter((entry) => entry.contained);
    const queryHasExtraWords = containedMatches.some(
      (entry) => entry.matchedTerm && normalizeText(entry.matchedTerm) !== normalizedQuery
    );
    const selected =
      queryHasExtraWords && containedMatches.length > 0
        ? containedMatches.filter(
            (entry) => entry.score === Math.max(...containedMatches.map((item) => item.score))
          )
        : scored;

    return selected.map(({ zone, matchedTerm }) => ({ zone, matchedTerm }));
  }, [normalizedQuery, searchableZones]);

  const buildZoneWhatsAppUrl = (zone?: ServiceZone) => {
    const label = zone ? `${query.trim() || zone.name} (${zone.name})` : query.trim();
    const message = zone
      ? `Hola, ID Sierra. ¿Podéis venir a ${label}?`
      : `Hola, ID Sierra. ¿Vais a ${label} o me podéis atender en remoto?`;
    return `https://wa.me/34616991741?text=${encodeURIComponent(message)}`;
  };

  return (
    <div className="bg-white text-[#0F172A] rounded-3xl p-6 sm:p-7">
      <search>
        <label htmlFor={inputId} className="block text-[17px] font-bold leading-snug">
          ¿Vamos a tu urbanización, pueblo o código postal?
        </label>
        <p id={hintId} className="mt-1.5 text-[15px] leading-relaxed text-[#475569]">
          Escribe, por ejemplo, Parquelagos, La Navata, P-29, 28260 o Valdemorillo. Verás cómo
          llegamos y cuánto solemos tardar.
        </p>
        <div className="relative mt-3.5">
          <Search
            className="w-5 h-5 text-[#475569] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            id={inputId}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-describedby={hintId}
            placeholder="Ej. Parquelagos, 28400..."
            className="w-full min-h-[52px] pl-11 pr-11 text-base text-[#0F172A] placeholder:text-[#64748B] bg-white border-2 border-[#94A3B8] rounded-xl focus:border-[#2563EB] transition-colors [&::-webkit-search-cancel-button]:appearance-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Limpiar búsqueda de zona"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-lg flex items-center justify-center text-[#475569] hover:text-[#0F172A] hover:bg-[#F1F5F9] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </search>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="text-[15px] text-[#475569] mr-1">Prueba con:</span>
        {QUICK_PICKS.map((pick) => {
          const isActive = normalizeText(query) === normalizeText(pick);
          return (
            <button
              key={pick}
              type="button"
              onClick={() => setQuery(isActive ? '' : pick)}
              aria-pressed={isActive}
              className={`min-h-11 px-4 text-[15px] font-semibold rounded-full transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#0F172A] text-white'
                  : 'bg-[#F1F5F9] text-[#0F172A] hover:bg-[#E2E8F0]'
              }`}
            >
              {pick}
            </button>
          );
        })}
      </div>

      <div role="status" aria-live="polite">
        {normalizedQuery && matches.length > 0 && (
          <div className="mt-5 pt-4 border-t-2 border-[#E2E8F0]">
            <p className="flex items-center gap-2 text-[15px] font-bold text-[#047857]">
              <CheckCircle2 className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
              <span>
                {matches.length === 1
                  ? 'Sí, vamos a esta zona:'
                  : `Vamos a ${matches.length} zonas que coinciden con "${query.trim()}":`}
              </span>
            </p>
            <ul className="divide-y-2 divide-[#E2E8F0]">
              {matches.slice(0, 4).map(({ zone, matchedTerm }) => (
                <li key={zone.slug} className="py-4 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                    <span className="inline-flex items-center gap-2 text-base font-bold">
                      <MapPin className="w-[18px] h-[18px] text-[#047857] shrink-0" aria-hidden="true" />
                      <span>{zone.name}</span>
                    </span>
                    <span className="text-[15px] font-semibold text-[#065F46]">
                      {zone.travelNote}
                    </span>
                  </div>
                  {matchedTerm && normalizeText(matchedTerm) !== normalizeText(zone.name) && (
                    <p className="text-[15px] text-[#334155]">
                      Incluye: <strong className="font-bold">{matchedTerm}</strong>
                    </p>
                  )}
                  <p className="text-[15px] text-[#475569]">
                    {zone.accessRoute} · {zone.responseEstimate}
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <AppLink
                      route={{ page: 'zone', slug: zone.slug }}
                      onNavigate={onNavigate}
                      className={buttonClass({ kind: 'nav', size: 'md' })}
                    >
                      <span>Ver zona</span>
                      <ForwardArrow className="w-4 h-4" />
                    </AppLink>
                    <WhatsAppButton href={buildZoneWhatsAppUrl(zone)} size="md">
                      Preguntar por WhatsApp
                    </WhatsAppButton>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}

        {normalizedQuery && matches.length === 0 && (
          <div className="mt-5 pt-4 border-t-2 border-[#E2E8F0] space-y-3">
            <div className="flex items-center gap-2 text-base font-bold">
              <Laptop className="w-5 h-5 text-[#1D4ED8] shrink-0" aria-hidden="true" />
              <span>Te atendemos en remoto con {BUSINESS_INFO.remoteToolName}</span>
            </div>
            <p className="text-[15px] leading-relaxed text-[#334155]">
              “{query.trim()}” no está entre nuestras zonas habituales. Atendemos en remoto en toda
              España y, si estás cerca de la Sierra, pregúntanos si podemos ir.
            </p>
            <WhatsAppButton href={buildZoneWhatsAppUrl()} size="md">
              Preguntar por tu zona
            </WhatsAppButton>
          </div>
        )}
      </div>
    </div>
  );
}
