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
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick({ page: 'home' });
          }}
          className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
        >
          {BUSINESS_INFO.name}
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
              className={`hover:text-slate-900 hover:underline underline-offset-8 decoration-slate-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                item.active ? 'text-slate-900 underline decoration-[#1D4ED8]' : ''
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
            className="hidden lg:inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-slate-700 hover:text-[#1D4ED8] tabular-nums whitespace-nowrap shrink-0 transition-colors"
          >
            <Phone className="w-4 h-4 text-[#1D4ED8]" aria-hidden="true" />
            <span>{BUSINESS_INFO.phoneDisplay}</span>
          </a>
          <button
            type="button"
            onClick={() => handleLinkClick({ page: 'contacto' })}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-[15px] font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Pedir soporte
          </button>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-5 pb-5 pt-2">
          <nav aria-label="Navegación móvil" className="flex flex-col divide-y divide-slate-100">
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleLinkClick(item.route, item.sectionId)}
                className="py-3 text-left text-base font-medium text-slate-800 hover:text-[#1D4ED8] transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="w-full py-2.5 px-4 inline-flex items-center justify-center gap-2 text-sm font-medium text-slate-900 bg-slate-50 border border-slate-300 rounded-lg tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#1D4ED8]" aria-hidden="true" />
              <span>Llamar: {BUSINESS_INFO.phoneDisplay}</span>
            </a>
            <button
              type="button"
              onClick={() => handleLinkClick({ page: 'contacto' })}
              className="w-full py-2.5 px-4 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors cursor-pointer"
            >
              Pedir soporte
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
