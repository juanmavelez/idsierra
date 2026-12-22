import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteData';
import type { AppRoute } from '../types/site';
import { AppLink } from './AppLink';
import { BrandLogo } from './BrandLogo';
import { buttonClass } from './Button';

interface HeaderProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute, sectionId?: string) => void;
}

export function Header({ currentRoute, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: { label: string; route: AppRoute; active: boolean }[] = [
    {
      label: 'Servicios',
      route: { page: 'services' },
      active: currentRoute.page === 'services' || currentRoute.page === 'service',
    },
    {
      label: 'Zonas',
      route: { page: 'zones' },
      active: currentRoute.page === 'zones' || currentRoute.page === 'zone',
    },
    {
      label: 'Nosotros',
      route: { page: 'about' },
      active: currentRoute.page === 'about',
    },
    {
      label: 'Blog',
      route: { page: 'blog' },
      active: currentRoute.page === 'blog' || currentRoute.page === 'article',
    },
    {
      label: 'Contacto',
      route: { page: 'contacto' },
      active: currentRoute.page === 'contacto',
    },
  ];

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#E2E8F0]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#2563EB] focus:text-white focus:text-sm focus:font-semibold"
      >
        Saltar al contenido principal
      </a>

      <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-2.5 flex items-center justify-between gap-6 lg:gap-8">
        <AppLink
          route={{ page: 'home' }}
          onNavigate={onNavigate}
          onClick={handleNavClick}
          aria-label="Informática de la Sierra (ID Sierra) — Inicio"
          aria-current={currentRoute.page === 'home' ? 'page' : undefined}
          className="inline-flex items-center min-h-11 whitespace-nowrap shrink-0"
        >
          <BrandLogo variant="light" compact />
        </AppLink>

        <nav
          aria-label="Principal"
          className="hidden md:flex items-center gap-x-5 lg:gap-x-7 text-base font-semibold"
        >
          {navItems.map((item) => (
            <AppLink
              key={item.label}
              route={item.route}
              onNavigate={onNavigate}
              aria-current={item.active ? 'page' : undefined}
              className={`inline-flex items-center min-h-11 whitespace-nowrap transition-colors hover:text-[#1D4ED8] ${
                item.active
                  ? 'text-[#0F172A] font-bold shadow-[inset_0_-3px_0_#2563EB]'
                  : 'text-[#334155]'
              }`}
            >
              {item.label}
            </AppLink>
          ))}
        </nav>

        <div className="flex items-center gap-5 shrink-0">
          <a
            href={BUSINESS_INFO.phoneHref}
            className="hidden lg:inline-flex items-center gap-2 min-h-11 text-base font-bold text-[#0F172A] hover:text-[#1D4ED8] tabular-nums whitespace-nowrap transition-colors"
          >
            <span aria-hidden="true" className="w-[9px] h-[9px] rounded-full bg-[#059669]" />
            <span>{BUSINESS_INFO.phoneDisplay}</span>
          </a>
          <AppLink
            route={{ page: 'contacto' }}
            onNavigate={onNavigate}
            className={`hidden sm:inline-flex whitespace-nowrap ${buttonClass({ kind: 'primary', size: 'md' })}`}
          >
            Pedir soporte
          </AppLink>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#0F172A] bg-[#F1F5F9] hover:bg-[#E2E8F0] rounded-xl transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-[22px] h-[22px]" /> : <Menu className="w-[22px] h-[22px]" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-[#E2E8F0] px-5 pb-5 pt-2">
          <nav aria-label="Móvil" className="flex flex-col divide-y divide-[#F1F5F9]">
            {navItems.map((item) => (
              <AppLink
                key={item.label}
                route={item.route}
                onNavigate={onNavigate}
                onClick={handleNavClick}
                aria-current={item.active ? 'page' : undefined}
                className={`flex items-center min-h-12 text-left text-lg transition-colors ${
                  item.active
                    ? 'text-[#1D4ED8] font-bold'
                    : 'text-[#0F172A] font-semibold hover:text-[#1D4ED8]'
                }`}
              >
                {item.label}
              </AppLink>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-3">
            <AppLink
              route={{ page: 'contacto' }}
              onNavigate={onNavigate}
              onClick={handleNavClick}
              className={`w-full ${buttonClass({ kind: 'primary', size: 'md' })}`}
            >
              Pedir soporte
            </AppLink>
          </div>
        </div>
      )}
    </header>
  );
}
