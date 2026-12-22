import { Layers } from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteData';
import type { AppRoute, ServiceItem } from '../types/site';
import { AppLink } from './AppLink';
import { buttonClass, ForwardArrow } from './Button';
import { PageHeader } from './PageHeader';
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
    <>
      <PageHeader
        crumbs={[{ label: 'Inicio', route: { page: 'home' } }, { label: 'Servicios' }]}
        onNavigate={onNavigate}
        icon={Layers}
        label="Catálogo"
        title="Servicios informáticos para empresas y particulares en la Sierra y Madrid"
        lead={`${BUSINESS_INFO.brandFullName} (${BUSINESS_INFO.name}) cubre reparación de ordenadores, redes Wi-Fi, cableado estructurado, igualas de mantenimiento IT, copias de seguridad y recuperación de datos desde Galapagar y por remoto con ${BUSINESS_INFO.remoteToolName}.`}
        actions={
          <>
            <AppLink
              route={{ page: 'particulares' }}
              onNavigate={onNavigate}
              className={buttonClass({ kind: 'nav', size: 'lg' })}
            >
              <span>Servicios para particulares</span>
              <ForwardArrow />
            </AppLink>
            <AppLink
              route={{ page: 'empresas' }}
              onNavigate={onNavigate}
              className={buttonClass({ kind: 'nav', size: 'lg' })}
            >
              <span>Mantenimiento para empresas</span>
              <ForwardArrow />
            </AppLink>
          </>
        }
      />
      <ServicesSection
        onNavigate={onNavigate}
        onRequestService={(service) =>
          onRequestService(service, service.audience === 'Empresa' ? 'Empresa' : 'Particular')
        }
      />
    </>
  );
}
