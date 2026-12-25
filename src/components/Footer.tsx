import { BUSINESS_INFO, SERVICES } from '../data/siteData';
import type { AppRoute } from '../types/site';
import { AppLink } from './AppLink';
import { BrandLogo } from './BrandLogo';
import { RidgeEdge } from './RidgeEdge';

interface FooterProps {
  onNavigate: (route: AppRoute, sectionId?: string) => void;
}

const LINK =
  'inline-flex items-center min-h-11 py-1.5 leading-snug hover:text-white transition-colors';
const HEADING = 'text-base font-bold text-white mb-2';

const NAV_LINKS: { label: string; route: AppRoute }[] = [
  { label: 'Sobre nosotros', route: { page: 'about' } },
  { label: 'Servicios para particulares', route: { page: 'particulares' } },
  { label: 'Mantenimiento para empresas', route: { page: 'empresas' } },
  { label: 'Todos los servicios', route: { page: 'services' } },
  { label: 'Zonas a las que vamos', route: { page: 'zones' } },
  { label: 'Blog de soporte técnico', route: { page: 'blog' } },
  { label: 'Contacto y soporte remoto', route: { page: 'contacto' } },
];

/** Concise footer labels; canonical `service.title` stays on service pages and SEO. */
const SERVICE_FOOTER_LABELS: Record<string, string> = {
  'soporte-in-situ-remoto': 'Soporte a domicilio y remoto',
  'reparacion-mantenimiento': 'Reparación de ordenadores',
  'igualas-mantenimiento': 'Mantenimiento para empresas',
  'redes-cableado-estructurado': 'Redes Wi-Fi y cableado',
  'internet-comunicaciones': 'Internet y comunicaciones',
  'nube-copias-seguridad': 'Nube y copias de seguridad',
};

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="text-[#CBD5E1]">
      <div className="bg-[#0F172A] -mt-px">
        <RidgeEdge variant="footer" />
      </div>

      <div className="bg-[#090E17]">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 pt-8 pb-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.2fr_1.08fr_1.12fr_1.05fr] gap-x-10 lg:gap-x-6 gap-y-8 sm:gap-y-10 text-[15px] leading-relaxed">
          <div>
            <BrandLogo variant="dark" />
            <p className="mt-4 leading-snug">
              Informático a domicilio y soporte técnico en Galapagar, la Sierra y Madrid
              desde 2004.
            </p>
            <p className="mt-3 text-[#94A3B8] leading-snug">
              {BUSINESS_INFO.hoursSummary}
              <br />
              <span className="sm:hidden">Fuera de horario, escríbenos por WhatsApp</span>
              <span className="hidden sm:inline">
                Fuera de horario,
                <br />
                escríbenos por WhatsApp
              </span>
            </p>
            <p className="mt-3 text-[#94A3B8] leading-snug">
              Desplazamiento gratis · Soporte 7 días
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
                    {SERVICE_FOOTER_LABELS[service.id] ?? service.title}
                  </AppLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className={HEADING}>Contacto</h3>
            <p className="leading-snug text-pretty">{BUSINESS_INFO.publicServiceArea}</p>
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
              {BUSINESS_INFO.secondaryPhones.map((phone) => (
                <li key={phone.href}>
                  <a href={phone.href} className={`${LINK} tabular-nums`}>
                    {phone.label}: {phone.display}
                  </a>
                </li>
              ))}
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
                <a href={BUSINESS_INFO.remoteToolUrl} className={LINK}>
                  Soporte remoto: {BUSINESS_INFO.remoteToolName}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="max-w-[1200px] mx-auto px-5 md:px-8">
          <div className="pt-5 pb-6 border-t border-[#1E293B] flex flex-col md:flex-row md:items-center justify-between gap-x-6 gap-y-3 text-[15px] text-[#94A3B8]">
            <p className="leading-snug">
              © 2026 {BUSINESS_INFO.brandFullName} · Galapagar, Madrid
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
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
