import { BUSINESS_INFO, SERVICES } from '../data/siteData';
import type { AppRoute } from '../types/site';
import type { LegalTopic } from './LegalModal';

interface FooterProps {
  onNavigate: (route: AppRoute, sectionId?: string) => void;
  onOpenLegal: (topic: Exclude<LegalTopic, null>) => void;
}

export function Footer({ onNavigate, onOpenLegal }: FooterProps) {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div className="space-y-3">
          <div className="font-display text-lg font-bold text-white tracking-tight">
            {BUSINESS_INFO.name}
          </div>
          <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
            Servicios informáticos y soporte técnico con más de 20 años de experiencia en
            Galapagar, la Sierra Norte, Noroeste y Madrid.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white mb-3">Navegación</h3>
          <ul className="space-y-2 text-sm text-slate-400">
            <li>
              <a
                href="/sobre-nosotros"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate({ page: 'about' });
                }}
                className="hover:text-white transition-colors"
              >
                Sobre nosotros
              </a>
            </li>
            <li>
              <a
                href="/particulares"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate({ page: 'particulares' });
                }}
                className="hover:text-white transition-colors"
              >
                Soporte para particulares
              </a>
            </li>
            <li>
              <a
                href="/empresas"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate({ page: 'empresas' });
                }}
                className="hover:text-white transition-colors"
              >
                Mantenimiento para empresas
              </a>
            </li>
            <li>
              <a
                href="/#zonas"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate({ page: 'home' }, 'zonas');
                }}
                className="hover:text-white transition-colors"
              >
                Zonas de cobertura
              </a>
            </li>
            <li>
              <a
                href="/blog"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate({ page: 'blog' });
                }}
                className="hover:text-white transition-colors"
              >
                Blog de soporte técnico
              </a>
            </li>
            <li>
              <a
                href="/contacto"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate({ page: 'contacto' });
                }}
                className="hover:text-white transition-colors"
              >
                Contacto y soporte remoto
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white mb-3">Servicios principales</h3>
          <ul className="space-y-2 text-sm text-slate-400">
            {SERVICES.slice(0, 5).map((service) => (
              <li key={service.id}>
                <a
                  href="/#servicios"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ page: 'home' }, 'servicios');
                  }}
                  className="hover:text-white transition-colors"
                >
                  {service.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-2 text-[15px] text-slate-400">
          <h3 className="text-[15px] font-semibold text-white mb-3">Contacto local</h3>
          <p>{BUSINESS_INFO.address}</p>
          <p>{BUSINESS_INFO.cityLine}</p>
          <p className="pt-1">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="hover:text-white tabular-nums transition-colors"
            >
              Tel: +34 {BUSINESS_INFO.phoneDisplay}
            </a>
          </p>
          <p>
            <a
              href={BUSINESS_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400 hover:text-emerald-300 font-medium tabular-nums transition-colors"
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

      <div className="border-t border-slate-800">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-slate-400">
          <p>
            © {new Date().getFullYear()} {BUSINESS_INFO.legalName} · Galapagar, Madrid. Todos
            los derechos reservados.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onOpenLegal('aviso')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Aviso legal
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('privacidad')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Política de privacidad
            </button>
            <span className="hidden md:inline text-slate-500">·</span>
            <span>Desplazamiento gratuito local · Soporte 7 días</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
