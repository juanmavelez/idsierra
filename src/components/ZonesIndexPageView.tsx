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
        crumbs={[{ label: 'Inicio', route: { page: 'home' } }, { label: 'Zonas' }]}
        onNavigate={onNavigate}
        icon={MapPin}
        tileClass="bg-[#047857]"
        accent="green"
        label="A domicilio y en remoto"
        title="Servicio a domicilio en la Sierra de Madrid y soporte remoto en toda España"
        lead={`Nuestro taller está en Galapagar (${BUSINESS_INFO.address}). Vamos a tu casa u oficina sin cobrar el desplazamiento en nuestra zona habitual de la Sierra Noroeste, y atendemos en remoto, de forma segura, con ${BUSINESS_INFO.remoteToolName}.`}
        ridgeTo="green"
      />

      <ZonesSection onNavigate={onNavigate} onSelectZone={onSelectZone} />

      <section aria-labelledby="municipios-heading" className="bg-white">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-14 md:py-24">
          <SectionHeader
            accent="green"
            label="Municipios"
            id="municipios-heading"
            title="Municipios a los que vamos a menudo"
            lead="Además de las zonas de arriba, vamos a menudo a pueblos y urbanizaciones de la A-6, la M-505, la M-607 y la A-1:"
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
              <span>Preguntar por tu zona</span>
              <ForwardArrow />
            </AppLink>
          </div>
        </div>
      </section>
    </>
  );
}
