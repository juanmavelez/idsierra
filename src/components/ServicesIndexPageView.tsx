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
        label="Qué hacemos"
        title="Servicios informáticos para particulares y empresas en la Sierra y Madrid"
        lead={`En ${BUSINESS_INFO.brandFullName} (${BUSINESS_INFO.name}) reparamos ordenadores, instalamos Wi-Fi y cableado, llevamos el mantenimiento informático de empresas, hacemos copias de seguridad y recuperamos datos. Vamos a tu casa u oficina desde Galapagar, o lo vemos en remoto con ${BUSINESS_INFO.remoteToolName}.`}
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
