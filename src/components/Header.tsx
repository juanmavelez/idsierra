import { useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteData';
import type { AppRoute } from '../types/site';
import { AppLink } from './AppLink';
import { BrandLogo } from './BrandLogo';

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

      <div className="max-w-[1200px] mx-auto px-5 md:px-8 h-16 flex items-center justify-between gap-8">
        <AppLink
          route={{ page: 'home' }}
          onNavigate={onNavigate}
          onClick={handleNavClick}
          aria-label="Informática de la Sierra (ID Sierra) — Inicio"
          aria-current={currentRoute.page === 'home' ? 'page' : undefined}
          className="inline-flex items-center whitespace-nowrap shrink-0"
        >
          <BrandLogo variant="light" compact />
        </AppLink>

        <nav
          aria-label="Principal"
          className="hidden md:flex items-center gap-5 lg:gap-7 text-[15px] font-medium text-[#475569]"
        >
          {navItems.map((item) => (
            <AppLink
              key={item.label}
              route={item.route}
              onNavigate={onNavigate}
              aria-current={item.active ? 'page' : undefined}
              className={`hover:text-[#2563EB] hover:underline underline-offset-8 decoration-[#93C5FD] transition-colors whitespace-nowrap shrink-0 ${
                item.active ? 'text-[#0F172A] font-semibold underline decoration-[#2563EB] decoration-2' : ''
              }`}
            >
              {item.label}
            </AppLink>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href={BUSINESS_INFO.phoneHref}
            className="hidden lg:inline-flex items-center gap-1.5 px-3 py-2 text-sm font-semibold text-[#334155] hover:text-[#2563EB] tabular-nums whitespace-nowrap shrink-0 transition-colors"
          >
            <Phone className="w-4 h-4 text-[#059669]" aria-hidden="true" />
            <span>{BUSINESS_INFO.phoneDisplay}</span>
          </a>
          <AppLink
            route={{ page: 'contacto' }}
            onNavigate={onNavigate}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-[15px] font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            Pedir soporte
          </AppLink>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-[#334155] hover:text-[#2563EB] hover:bg-[#F1F5F9] rounded-lg transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-white border-b border-[#E2E8F0] px-5 pb-5 pt-2">
          <nav aria-label="Móvil" className="flex flex-col divide-y divide-[#F1F5F9]">
            {navItems.map((item) => (
              <AppLink
                key={item.label}
                route={item.route}
                onNavigate={onNavigate}
                onClick={handleNavClick}
                aria-current={item.active ? 'page' : undefined}
                className={`py-3 text-left text-base font-medium transition-colors ${
                  item.active
                    ? 'text-[#2563EB] font-semibold underline underline-offset-4 decoration-[#2563EB]'
                    : 'text-[#0F172A] hover:text-[#2563EB]'
                }`}
              >
                {item.label}
              </AppLink>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="w-full py-2.5 px-4 inline-flex items-center justify-center gap-2 text-sm font-medium text-[#0F172A] bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#059669]" aria-hidden="true" />
              <span>Llamar: {BUSINESS_INFO.phoneDisplay}</span>
            </a>
            <AppLink
              route={{ page: 'contacto' }}
              onNavigate={onNavigate}
              onClick={handleNavClick}
              className="w-full py-2.5 px-4 text-center text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors"
            >
              Pedir soporte
            </AppLink>
          </div>
        </div>
      )}
    </header>
  );
}
