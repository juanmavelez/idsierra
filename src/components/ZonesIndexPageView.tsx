import { MapPin } from 'lucide-react';
import { GBP_PRIORITY_MUNICIPALITIES } from '../data/locationsData';
import { BUSINESS_INFO } from '../data/siteData';
import type { AppRoute, ServiceZone } from '../types/site';
import { AppLink } from './AppLink';
import { buttonClass, ForwardArrow } from './Button';
import { PageHeader } from './PageHeader';
import { SectionHeader } from './SectionHeader';
import { ZonesSection } from './ZonesSection';

interface ZonesIndexPageViewProps {
  onNavigate: (route: AppRoute, sectionId?: string) => void;
  onSelectZone: (zone: ServiceZone) => void;
}

export function ZonesIndexPageView({ onNavigate, onSelectZone }: ZonesIndexPageViewProps) {
  return (
    <>
      <PageHeader
        crumbs={[{ label: 'Inicio', route: { page: 'home' } }, { label: 'Zonas de cobertura' }]}
        onNavigate={onNavigate}
        icon={MapPin}
        tileClass="bg-[#047857]"
        accent="green"
        label="Cobertura presencial y remota"
        title="Cobertura técnica presencial en la Sierra de Madrid y soporte remoto en toda España"
        lead={`Con taller y base operativa en Galapagar (${BUSINESS_INFO.address}), nos desplazamos sin coste adicional por nuestra zona habitual de la Sierra Noroeste y atendemos por conexión remota segura con ${BUSINESS_INFO.remoteToolName}.`}
        ridgeTo="green"
      />

      <ZonesSection onNavigate={onNavigate} onSelectZone={onSelectZone} />

      <section aria-labelledby="municipios-heading" className="bg-white">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-14 md:py-24">
          <SectionHeader
            accent="green"
            label="Municipios"
            id="municipios-heading"
            title="Municipios atendidos habitualmente"
            lead="Además de las páginas principales por comarca, acudimos regularmente a localidades vecinas y urbanizaciones de los corredores A-6, M-505, M-607 y A-1:"
          />

          <ul className="mt-8 flex flex-wrap gap-x-7 gap-y-3 text-base font-semibold text-[#334155]">
            {GBP_PRIORITY_MUNICIPALITIES.map((town) => (
              <li key={town} className="inline-flex items-center gap-2">
                <MapPin
                  className="w-[18px] h-[18px] text-[#047857]"
                  strokeWidth={2.2}
                  aria-hidden="true"
                />
                <span>{town}</span>
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <AppLink
              route={{ page: 'contacto' }}
              onNavigate={onNavigate}
              className={buttonClass({ kind: 'primary', size: 'lg' })}
            >
              <span>Consultar visita en tu localidad</span>
              <ForwardArrow />
            </AppLink>
          </div>
        </div>
      </section>
    </>
  );
}
