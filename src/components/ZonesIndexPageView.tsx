import { ArrowRight, MapPin } from 'lucide-react';
import { GBP_PRIORITY_MUNICIPALITIES } from '../data/locationsData';
import { BUSINESS_INFO } from '../data/siteData';
import type { AppRoute, ServiceZone } from '../types/site';
import { AppLink } from './AppLink';
import { ZonesSection } from './ZonesSection';

interface ZonesIndexPageViewProps {
  onNavigate: (route: AppRoute, sectionId?: string) => void;
  onSelectZone: (zone: ServiceZone) => void;
}

export function ZonesIndexPageView({ onNavigate, onSelectZone }: ZonesIndexPageViewProps) {
  return (
    <div className="bg-[#F8FAFC]">
      <section className="bg-[#F8FAFC] text-[#0F172A] border-b border-[#E2E8F0] sierra-topo-light">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-12 md:py-16">
          <nav
            aria-label="Migas de pan"
            className="text-sm text-[#475569] mb-6 flex flex-wrap items-center gap-2"
          >
            <AppLink
              route={{ page: 'home' }}
              onNavigate={onNavigate}
              className="hover:text-[#0F172A] hover:underline underline-offset-4"
            >
              Inicio
            </AppLink>
            <span aria-hidden="true">/</span>
            <span className="text-[#0F172A] font-medium">Zonas de cobertura</span>
          </nav>

          <h1 className="text-[clamp(2rem,3.6vw,3rem)] font-bold tracking-tight text-[#0F172A] leading-[1.1] max-w-3xl">
            Cobertura técnica presencial en la Sierra de Madrid y soporte remoto en toda España
          </h1>
          <p className="mt-4 text-base md:text-lg text-[#334155] leading-relaxed max-w-[60ch]">
            Con taller y base operativa en Galapagar ({BUSINESS_INFO.address}), nos desplazamos sin
            coste adicional por nuestra zona habitual de la Sierra Noroeste y atendemos por conexión
            remota segura con {BUSINESS_INFO.remoteToolName}.
          </p>
        </div>
      </section>

      <ZonesSection onNavigate={onNavigate} onSelectZone={onSelectZone} />

      <section className="py-14 bg-white border-t border-[#E2E8F0]">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 space-y-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-semibold tracking-tight text-[#0F172A]">
              Municipios atendidos habitualmente
            </h2>
            <p className="mt-2 text-[15px] text-[#475569] leading-relaxed">
              Además de las páginas principales por comarca, acudimos regularmente a localidades
              vecinas y urbanizaciones de los corredores A-6, M-505, M-607 y A-1:
            </p>
          </div>

          <ul className="flex flex-wrap gap-2.5">
            {GBP_PRIORITY_MUNICIPALITIES.map((town) => (
              <li
                key={town}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-[#334155] bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg"
              >
                <MapPin className="w-3.5 h-3.5 text-[#059669]" aria-hidden="true" />
                <span>{town}</span>
              </li>
            ))}
          </ul>

          <div className="pt-2">
            <AppLink
              route={{ page: 'contacto' }}
              onNavigate={onNavigate}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors"
            >
              <span>Consultar visita en tu localidad</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </AppLink>
          </div>
        </div>
      </section>
    </div>
  );
}
