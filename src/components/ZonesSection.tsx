import { MapPin } from 'lucide-react';
import { SERVICE_ZONES } from '../data/locationsData';
import { BUSINESS_INFO } from '../data/siteData';
import type { AppRoute, ServiceZone, ZoneRegion } from '../types/site';
import { AppLink } from './AppLink';
import { ZoneCoverageChecker } from './ZoneCoverageChecker';

interface ZonesSectionProps {
  onNavigate: (route: AppRoute, sectionId?: string) => void;
  onSelectZone: (zone: ServiceZone) => void;
}

const CORRIDOR_GROUPS: { region: ZoneRegion; shortLabel: string }[] = [
  { region: 'Sierra Noroeste · A-6', shortLabel: 'Sierra Noroeste · A-6' },
  { region: 'Sierra Norte · M-607 / A-1', shortLabel: 'Sierra Norte · M-607 / A-1' },
  { region: 'Madrid Capital · Eje Norte / A-6', shortLabel: 'Madrid Capital' },
];

export function ZonesSection({ onNavigate }: ZonesSectionProps) {
  return (
    <section
      id="zonas"
      aria-labelledby="zonas-heading"
      className="py-12 md:py-14 bg-[#F1F5F9] border-t border-[#E2E8F0]"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-2 pb-5 mb-5 border-b border-[#CBD5E1]">
          <div>
            <h2
              id="zonas-heading"
              className="text-lg md:text-xl font-semibold tracking-tight text-[#0F172A] flex items-center gap-2"
            >
              <MapPin className="w-4 h-4 text-[#059669] shrink-0" aria-hidden="true" />
              <span>Áreas de servicio habituales en la Sierra y Madrid</span>
            </h2>
            <p className="mt-1 text-sm text-[#475569]">
              Desplazamiento gratuito en Galapagar y entorno cercano; soporte remoto con{' '}
              {BUSINESS_INFO.remoteToolName} en cualquier ubicación.
            </p>
          </div>
          <AppLink
            route={{ page: 'zones' }}
            onNavigate={onNavigate}
            className="text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8] hover:underline underline-offset-4 shrink-0"
          >
            Ver todas las zonas →
          </AppLink>
        </div>

        <ZoneCoverageChecker onNavigate={onNavigate} />

        <div className="space-y-3.5">
          {CORRIDOR_GROUPS.map(({ region, shortLabel }) => {
            const zones = SERVICE_ZONES.filter((z) => z.region === region);
            return (
              <div
                key={region}
                className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-4"
              >
                <span className="text-xs font-semibold uppercase tracking-wide text-[#475569] md:w-52 shrink-0">
                  {shortLabel}
                </span>
                <ul className="flex flex-wrap gap-2">
                  {zones.map((zone) => (
                    <li key={zone.slug}>
                      <AppLink
                        route={{ page: 'zone', slug: zone.slug }}
                        onNavigate={onNavigate}
                        className="inline-flex items-center min-h-[36px] px-3 py-1.5 text-sm font-medium text-[#0F172A] bg-white border border-[#CBD5E1] hover:border-[#2563EB] hover:text-[#2563EB] rounded-lg transition-colors"
                      >
                        {zone.name}
                      </AppLink>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <p className="mt-5 pt-4 border-t border-[#CBD5E1] text-xs text-[#475569] leading-relaxed">
          También atendemos urbanizaciones y localidades próximas como Parquelagos, La Navata,
          Colmenarejo, Valdemorillo, Becerril de la Sierra, Cercedilla, Miraflores de la Sierra,
          El Molar y Venturada.
        </p>
      </div>
    </section>
  );
}
