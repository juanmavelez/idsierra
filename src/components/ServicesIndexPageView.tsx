import { ArrowRight, Building2, Home } from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteData';
import type { AppRoute, ServiceItem } from '../types/site';
import { AppLink } from './AppLink';
import { ServicesSection } from './ServicesSection';

interface ServicesIndexPageViewProps {
  onNavigate: (route: AppRoute, sectionId?: string) => void;
  onRequestService: (service: ServiceItem, clientType: 'Particular' | 'Empresa') => void;
}

export function ServicesIndexPageView({
  onNavigate,
  onRequestService,
}: ServicesIndexPageViewProps) {
  return (
    <div className="bg-white">
      <section className="bg-[#F1F5F9] text-[#0F172A] border-b border-[#E2E8F0] sierra-topo-light">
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
            <span className="text-[#0F172A] font-medium">Servicios</span>
          </nav>

          <h1 className="text-[clamp(2rem,3.6vw,3rem)] font-bold tracking-tight text-[#0F172A] leading-[1.1] max-w-3xl">
            Servicios informáticos para empresas y particulares en la Sierra y Madrid
          </h1>
          <p className="mt-4 text-base md:text-lg text-[#334155] leading-relaxed max-w-[60ch]">
            {BUSINESS_INFO.brandFullName} ({BUSINESS_INFO.name}) cubre reparación de ordenadores,
            redes Wi-Fi, cableado estructurado, igualas de mantenimiento IT, copias de seguridad y
            recuperación de datos desde Galapagar y por remoto con {BUSINESS_INFO.remoteToolName}.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <AppLink
              route={{ page: 'particulares' }}
              onNavigate={onNavigate}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors"
            >
              <Home className="w-4 h-4" aria-hidden="true" />
              <span>Servicios para particulares</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </AppLink>
            <AppLink
              route={{ page: 'empresas' }}
              onNavigate={onNavigate}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#0F172A] hover:bg-[#1E293B] rounded-lg transition-colors"
            >
              <Building2 className="w-4 h-4 text-[#6EE7B7]" aria-hidden="true" />
              <span>Mantenimiento para empresas</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </AppLink>
          </div>
        </div>
      </section>

      <ServicesSection
        onNavigate={onNavigate}
        onRequestService={(service) =>
          onRequestService(service, service.audience === 'Empresa' ? 'Empresa' : 'Particular')
        }
      />
    </div>
  );
}
