import { useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteData';
import type { AppRoute } from '../types/site';

interface HeaderProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute, sectionId?: string) => void;
}

export function Header({ currentRoute, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: { label: string; route: AppRoute; sectionId?: string; active: boolean }[] = [
    {
      label: 'Servicios',
      route: { page: 'home' },
      sectionId: 'servicios',
      active: currentRoute.page === 'particulares' || currentRoute.page === 'empresas',
    },
    {
      label: 'Zonas',
      route: { page: 'home' },
      sectionId: 'zonas',
      active: currentRoute.page === 'zone',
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

  const handleLinkClick = (route: AppRoute, sectionId?: string) => {
    setMobileOpen(false);
    onNavigate(route, sectionId);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#DDE5F4]">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark with unified Indigo mark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick({ page: 'home' });
          }}
          className="inline-flex items-center gap-2 font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
        >
          <span
            aria-hidden="true"
            className="w-2.5 h-2.5 rounded-xs bg-[#4338CA] shrink-0"
          />
          <span>{BUSINESS_INFO.name}</span>
        </a>

        {/* Zone 2: 5 clean single-line navigation links */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-5 lg:gap-7 text-[15px] font-medium text-slate-600"
        >
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleLinkClick(item.route, item.sectionId)}
              className={`hover:text-[#4338CA] hover:underline underline-offset-8 decoration-[#A5B4FC] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                item.active ? 'text-[#312E81] underline decoration-[#4338CA] decoration-2' : ''
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: Direct Phone & Primary CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={BUSINESS_INFO.phoneHref}
            className="hidden lg:inline-flex items-center gap-1.5 px-3 py-2 text-sm font-semibold text-slate-700 hover:text-[#4338CA] tabular-nums whitespace-nowrap shrink-0 transition-colors"
          >
            <Phone className="w-4 h-4 text-[#4338CA]" aria-hidden="true" />
            <span>{BUSINESS_INFO.phoneDisplay}</span>
          </a>
          <button
            type="button"
            onClick={() => handleLinkClick({ page: 'contacto' })}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-[15px] font-medium text-white bg-[#4338CA] hover:bg-[#3730A3] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Pedir soporte
          </button>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-slate-700 hover:text-[#4338CA] hover:bg-[#EEF2FF] rounded-lg transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-b border-[#DDE5F4] px-5 pb-5 pt-2">
          <nav aria-label="Navegación móvil" className="flex flex-col divide-y divide-[#E8EEF9]">
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleLinkClick(item.route, item.sectionId)}
                className="py-3 text-left text-base font-medium text-slate-800 hover:text-[#4338CA] transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="w-full py-2.5 px-4 inline-flex items-center justify-center gap-2 text-sm font-medium text-slate-900 bg-[#F4F7FC] border border-[#DDE5F4] rounded-lg tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#4338CA]" aria-hidden="true" />
              <span>Llamar: {BUSINESS_INFO.phoneDisplay}</span>
            </a>
            <button
              type="button"
              onClick={() => handleLinkClick({ page: 'contacto' })}
              className="w-full py-2.5 px-4 text-sm font-medium text-white bg-[#4338CA] hover:bg-[#3730A3] rounded-lg transition-colors cursor-pointer"
            >
              Pedir soporte
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
