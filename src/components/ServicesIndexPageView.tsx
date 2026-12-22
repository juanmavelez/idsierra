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
      <section className="bg-gradient-to-br from-[#1E1B4B] via-[#252262] to-[#17153B] text-white">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-12 md:py-16">
          <nav
            aria-label="Migas de pan"
            className="text-sm text-indigo-200/80 mb-6 flex flex-wrap items-center gap-2"
          >
            <AppLink
              route={{ page: 'home' }}
              onNavigate={onNavigate}
              className="hover:text-white hover:underline underline-offset-4"
            >
              Inicio
            </AppLink>
            <span aria-hidden="true">/</span>
            <span className="text-white font-medium">Servicios</span>
          </nav>

          <h1 className="text-[clamp(2rem,3.6vw,3rem)] font-bold tracking-tight text-white leading-[1.1] max-w-3xl">
            Servicios informáticos para empresas y particulares en la Sierra y Madrid
          </h1>
          <p className="mt-4 text-base md:text-lg text-indigo-100/90 leading-relaxed max-w-[60ch]">
            {BUSINESS_INFO.brandFullName} ({BUSINESS_INFO.name}) cubre reparación de ordenadores,
            redes Wi-Fi, cableado estructurado, igualas de mantenimiento IT, copias de seguridad y
            recuperación de datos desde Galapagar y por remoto con {BUSINESS_INFO.remoteToolName}.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <AppLink
              route={{ page: 'particulares' }}
              onNavigate={onNavigate}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#0F172A] bg-[#38BDF8] hover:bg-[#7DD3FC] rounded-lg transition-colors"
            >
              <Home className="w-4 h-4" aria-hidden="true" />
              <span>Servicios para particulares</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </AppLink>
            <AppLink
              route={{ page: 'empresas' }}
              onNavigate={onNavigate}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-white/10 hover:bg-white/15 border border-white/25 rounded-lg transition-colors"
            >
              <Building2 className="w-4 h-4" aria-hidden="true" />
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
