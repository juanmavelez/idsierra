import { BUSINESS_INFO, SERVICES } from '../data/siteData';
import type { AppRoute } from '../types/site';
import { AppLink } from './AppLink';
import { BrandLogo } from './BrandLogo';
import { RidgeEdge } from './RidgeEdge';

interface FooterProps {
  onNavigate: (route: AppRoute, sectionId?: string) => void;
}

const LINK = 'inline-flex items-center min-h-11 hover:text-white transition-colors';
const HEADING = 'text-base font-bold text-white mb-2';

const NAV_LINKS: { label: string; route: AppRoute }[] = [
  { label: 'Sobre nosotros', route: { page: 'about' } },
  { label: 'Soporte para particulares', route: { page: 'particulares' } },
  { label: 'Mantenimiento para empresas', route: { page: 'empresas' } },
  { label: 'Todos los servicios', route: { page: 'services' } },
  { label: 'Zonas de cobertura', route: { page: 'zones' } },
  { label: 'Blog de soporte técnico', route: { page: 'blog' } },
  { label: 'Contacto y soporte remoto', route: { page: 'contacto' } },
];

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="text-[#CBD5E1]">
      <div className="bg-[#0F172A] -mt-px">
        <RidgeEdge variant="footer" />
      </div>

      <div className="bg-[#090E17]">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 pt-8 pb-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-10 text-[15px] leading-relaxed">
          <div>
            <BrandLogo variant="dark" />
            <p className="mt-4 max-w-xs">
              {BUSINESS_INFO.brandFullName} ({BUSINESS_INFO.name}): servicios informáticos y soporte
              técnico con más de 20 años de experiencia en Galapagar, la Sierra y Madrid.
            </p>
            <p className="mt-3 text-[#94A3B8]">
              {BUSINESS_INFO.hoursSummary}
              <br />
              {BUSINESS_INFO.weekendHoursNote}
            </p>
          </div>

          <div>
            <h3 className={HEADING}>Navegación</h3>
            <ul>
              {NAV_LINKS.map((item) => (
                <li key={item.label}>
                  <AppLink route={item.route} onNavigate={onNavigate} className={LINK}>
                    {item.label}
                  </AppLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className={HEADING}>Servicios principales</h3>
            <ul>
              {SERVICES.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <AppLink
                    route={{ page: 'service', slug: service.id }}
                    onNavigate={onNavigate}
                    className={LINK}
                  >
                    {service.title}
                  </AppLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className={HEADING}>Contacto local</h3>
            <p>{BUSINESS_INFO.address}</p>
            <p>{BUSINESS_INFO.cityLine}</p>
            <ul className="mt-2">
              <li>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className={`${LINK} text-white font-bold tabular-nums`}
                >
                  Tel: +34 {BUSINESS_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${LINK} text-[#6EE7B7] font-semibold tabular-nums`}
                >
                  WhatsApp: {BUSINESS_INFO.whatsappDisplay}
                </a>
              </li>
              <li>
                <a href={BUSINESS_INFO.secondaryPhones[0].href} className={`${LINK} tabular-nums`}>
                  Fijo: {BUSINESS_INFO.secondaryPhones[0].display}
                </a>
              </li>
              <li>
                <a href={BUSINESS_INFO.emailHref} className={LINK}>
                  {BUSINESS_INFO.email}
                </a>
              </li>
              <li>
                <a href={BUSINESS_INFO.directEmailHref} className={LINK}>
                  {BUSINESS_INFO.directEmail}
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.remoteToolUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${LINK} text-[#7DD3FC] font-semibold`}
                >
                  Soporte remoto: {BUSINESS_INFO.remoteToolName}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="max-w-[1200px] mx-auto px-5 md:px-8">
          <div className="pt-5 pb-6 border-t border-[#1E293B] flex flex-col md:flex-row md:items-center justify-between gap-x-6 gap-y-1 text-[15px] text-[#94A3B8]">
            <p>
              © 2026 {BUSINESS_INFO.legalName} · Galapagar, Madrid. Todos los derechos reservados.
            </p>
            <div className="flex flex-wrap items-center gap-x-6">
              <AppLink
                route={{ page: 'legal', topic: 'aviso' }}
                onNavigate={onNavigate}
                className={LINK}
              >
                Aviso legal
              </AppLink>
              <AppLink
                route={{ page: 'legal', topic: 'privacidad' }}
                onNavigate={onNavigate}
                className={LINK}
              >
                Política de privacidad
              </AppLink>
              <span>Desplazamiento gratuito local · Soporte 7 días</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
