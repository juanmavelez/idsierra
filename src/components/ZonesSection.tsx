import { SERVICE_ZONES } from '../data/locationsData';
import { BUSINESS_INFO } from '../data/siteData';
import type { AppRoute, ServiceZone, ZoneRegion } from '../types/site';
import { AppLink } from './AppLink';
import { TextLink } from './Button';
import { SectionHeader } from './SectionHeader';
import { ZoneCoverageChecker } from './ZoneCoverageChecker';

interface ZonesSectionProps {
  onNavigate: (route: AppRoute, sectionId?: string) => void;
  onSelectZone: (zone: ServiceZone) => void;
}

const CORRIDOR_GROUPS: { region: ZoneRegion; shortLabel: string }[] = [
  { region: 'Sierra Noroeste · A-6', shortLabel: 'Sierra Noroeste · A-6' },
  { region: 'Sierra Norte · M-607 / A-1', shortLabel: 'Sierra Norte · M-607 / A-1' },
  { region: 'Madrid capital · zona norte / A-6', shortLabel: 'Madrid capital' },
];

function ServiceAreaMap() {
  return (
    <svg
      viewBox="0 0 560 300"
      role="img"
      aria-label="Mapa esquemático de las zonas a las que vamos: taller en Galapagar y carreteras A-6, M-607 y A-1 hasta Madrid"
      className="hidden md:block w-full h-auto bg-white rounded-3xl"
    >
      <path d="M470 280 L250 150 L60 60" fill="none" stroke="#BFDBFE" strokeWidth="10" strokeLinecap="round" />
      <path d="M470 280 L400 150 L370 40" fill="none" stroke="#A7F3D0" strokeWidth="10" strokeLinecap="round" />
      <path d="M470 280 L505 150 L530 30" fill="none" stroke="#CBD5E1" strokeWidth="10" strokeLinecap="round" />
      <g fontFamily="Plus Jakarta Sans, sans-serif" fontSize="13" fontWeight="700">
        <text x="150" y="132" fill="#1D4ED8">A-6</text>
        <text x="330" y="100" fill="#047857">M-607</text>
        <text x="528" y="100" fill="#475569">A-1</text>
      </g>
      <circle cx="470" cy="280" r="7" fill="#0F172A" />
      <g fontFamily="DM Sans, sans-serif" fontSize="13" fill="#334155">
        <text x="484" y="285" fontSize="14" fontWeight="700" fill="#0F172A">Madrid</text>
        <circle cx="335" cy="200" r="5" fill="#2563EB" />
        <text x="347" y="205">Las Rozas</text>
        <circle cx="250" cy="150" r="5" fill="#2563EB" />
        <text x="262" y="170">Torrelodones</text>
        <circle cx="140" cy="98" r="5" fill="#2563EB" />
        <text x="152" y="92">Collado Villalba</text>
        <circle cx="70" cy="190" r="5" fill="#2563EB" />
        <text x="30" y="214">El Escorial</text>
        <circle cx="400" cy="150" r="5" fill="#059669" />
        <text x="412" y="155">Tres Cantos</text>
        <circle cx="378" cy="70" r="5" fill="#059669" />
        <text x="392" y="66">Colmenar Viejo</text>
        <circle cx="530" cy="30" r="5" fill="#64748B" />
        <text x="452" y="24">Buitrago</text>
      </g>
      <circle cx="170" cy="168" r="22" fill="#10B981" fillOpacity="0.22" />
      <circle cx="170" cy="168" r="9" fill="#047857" />
      <rect x="88" y="222" width="164" height="34" rx="10" fill="#0F172A" />
      <text
        x="170"
        y="244"
        textAnchor="middle"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontSize="14"
        fontWeight="700"
        fill="#ffffff"
      >
        Taller · Galapagar
      </text>
    </svg>
  );
}

export function ZonesSection({ onNavigate }: ZonesSectionProps) {
  return (
    <section id="zonas" aria-labelledby="zonas-heading" className="bg-[#ECFDF5]">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-14 md:py-24 flex flex-wrap items-start gap-x-12 gap-y-10">
        <div className="flex-[1_1_440px] min-w-0">
          <SectionHeader
            accent="green"
            label="A dónde vamos"
            id="zonas-heading"
            title="Zonas a las que vamos en la Sierra y Madrid"
            lead={`No cobramos el desplazamiento en Galapagar y alrededores. Con ${BUSINESS_INFO.remoteToolName} te atendemos en remoto estés donde estés.`}
          />
          <div className="mt-8">
            <ZoneCoverageChecker onNavigate={onNavigate} />
          </div>
        </div>

        <div className="flex-[1_1_480px] min-w-0">
          <ServiceAreaMap />
          <div className="md:mt-6 flex flex-col gap-3.5 text-base leading-relaxed">
            {CORRIDOR_GROUPS.map(({ region, shortLabel }) => {
              const zones = SERVICE_ZONES.filter((z) => z.region === region);
              return (
                <div key={region}>
                  <span className="font-bold text-[#065F46]">{shortLabel}</span>
                  <ul className="mt-0.5 flex flex-wrap gap-x-5">
                    {zones.map((zone) => (
                      <li key={zone.slug}>
                        <AppLink
                          route={{ page: 'zone', slug: zone.slug }}
                          onNavigate={onNavigate}
                          className="inline-flex items-center min-h-11 text-[#334155] hover:text-[#047857] underline underline-offset-4 decoration-[#6EE7B7] transition-colors"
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
          <p className="mt-4 text-[15px] leading-relaxed text-[#334155]">
            También vamos a urbanizaciones y pueblos cercanos como Parquelagos, La Navata,
            Colmenarejo, Valdemorillo, Becerril de la Sierra, Cercedilla, Miraflores de la Sierra,
            El Molar y Venturada.
          </p>
          <TextLink route={{ page: 'zones' }} onNavigate={onNavigate} tone="green" className="mt-2">
            Ver todas las zonas
          </TextLink>
        </div>
      </div>
    </section>
  );
}
