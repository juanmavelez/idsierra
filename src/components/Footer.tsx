import { BUSINESS_INFO, SERVICES } from '../data/siteData';
import type { AppRoute } from '../types/site';
import { AppLink } from './AppLink';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onNavigate: (route: AppRoute, sectionId?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#1E1B4B] text-indigo-100/85 border-t border-[#312E81]">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div className="space-y-3">
          <BrandLogo variant="dark" />
          <p className="text-sm text-indigo-200/80 leading-relaxed max-w-xs">
            {BUSINESS_INFO.brandFullName} ({BUSINESS_INFO.name}): servicios informáticos y soporte
            técnico con más de 20 años de experiencia en Galapagar, la Sierra y Madrid.
          </p>
          <p className="text-xs text-indigo-200/75 leading-relaxed">
            {BUSINESS_INFO.hoursSummary}
            <br />
            {BUSINESS_INFO.weekendHoursNote}
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white mb-3">Navegación</h3>
          <ul className="space-y-2 text-sm text-indigo-200/80">
            <li>
              <AppLink
                route={{ page: 'about' }}
                onNavigate={onNavigate}
                className="hover:text-white transition-colors"
              >
                Sobre nosotros
              </AppLink>
            </li>
            <li>
              <AppLink
                route={{ page: 'particulares' }}
                onNavigate={onNavigate}
                className="hover:text-white transition-colors"
              >
                Soporte para particulares
              </AppLink>
            </li>
            <li>
              <AppLink
                route={{ page: 'empresas' }}
                onNavigate={onNavigate}
                className="hover:text-white transition-colors"
              >
                Mantenimiento para empresas
              </AppLink>
            </li>
            <li>
              <AppLink
                route={{ page: 'services' }}
                onNavigate={onNavigate}
                className="hover:text-white transition-colors"
              >
                Todos los servicios
              </AppLink>
            </li>
            <li>
              <AppLink
                route={{ page: 'zones' }}
                onNavigate={onNavigate}
                className="hover:text-white transition-colors"
              >
                Zonas de cobertura
              </AppLink>
            </li>
            <li>
              <AppLink
                route={{ page: 'blog' }}
                onNavigate={onNavigate}
                className="hover:text-white transition-colors"
              >
                Blog de soporte técnico
              </AppLink>
            </li>
            <li>
              <AppLink
                route={{ page: 'contacto' }}
                onNavigate={onNavigate}
                className="hover:text-white transition-colors"
              >
                Contacto y soporte remoto
              </AppLink>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white mb-3">Servicios principales</h3>
          <ul className="space-y-2 text-sm text-indigo-200/80">
            {SERVICES.slice(0, 6).map((service) => (
              <li key={service.id}>
                <AppLink
                  route={{ page: 'service', slug: service.id }}
                  onNavigate={onNavigate}
                  className="hover:text-white transition-colors"
                >
                  {service.title}
                </AppLink>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-2 text-[15px] text-indigo-200/85">
          <h3 className="text-[15px] font-semibold text-white mb-3">Contacto local</h3>
          <p>{BUSINESS_INFO.address}</p>
          <p>{BUSINESS_INFO.cityLine}</p>
          <p className="pt-1">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="text-white hover:text-[#38BDF8] font-medium tabular-nums transition-colors"
            >
              Tel: +34 {BUSINESS_INFO.phoneDisplay}
            </a>
          </p>
          <p>
            <a
              href={BUSINESS_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#6EE7B7] hover:text-emerald-200 font-medium tabular-nums transition-colors"
            >
              WhatsApp: {BUSINESS_INFO.whatsappDisplay}
            </a>
          </p>
          <p>
            <a
              href={BUSINESS_INFO.secondaryPhones[0].href}
              className="hover:text-white tabular-nums transition-colors"
            >
              Fijo: {BUSINESS_INFO.secondaryPhones[0].display}
            </a>
          </p>
          <p>
            <a href={BUSINESS_INFO.emailHref} className="hover:text-white transition-colors">
              {BUSINESS_INFO.email}
            </a>
          </p>
          <p className="text-sm">
            <a href={BUSINESS_INFO.directEmailHref} className="hover:text-white transition-colors">
              {BUSINESS_INFO.directEmail}
            </a>
          </p>
          <p className="pt-1">
            <a
              href={BUSINESS_INFO.remoteToolUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Soporte remoto: {BUSINESS_INFO.remoteToolName}
            </a>
          </p>
        </div>
      </div>

      <div className="border-t border-[#312E81]">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-indigo-200/75">
          <p>
            © 2026 {BUSINESS_INFO.legalName} · Galapagar, Madrid. Todos los derechos reservados.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <AppLink
              route={{ page: 'legal', topic: 'aviso' }}
              onNavigate={onNavigate}
              className="hover:text-white transition-colors"
            >
              Aviso legal
            </AppLink>
            <AppLink
              route={{ page: 'legal', topic: 'privacidad' }}
              onNavigate={onNavigate}
              className="hover:text-white transition-colors"
            >
              Política de privacidad
            </AppLink>
            <span className="hidden md:inline text-indigo-400/50">·</span>
            <span>Desplazamiento gratuito local · Soporte 7 días</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
