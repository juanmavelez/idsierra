import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  ChevronDown,
  Home,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { SERVICE_ZONES } from '../data/locationsData';
import { BLOG_ARTICLES, BUSINESS_INFO } from '../data/siteData';
import type { AppRoute, ServiceZone } from '../types/site';

interface ZonePageViewProps {
  zone: ServiceZone;
  onNavigate: (route: AppRoute) => void;
  onRequestInZone: (zone: ServiceZone, clientType: 'Particular' | 'Empresa') => void;
}

export function ZonePageView({
  zone,
  onNavigate,
  onRequestInZone,
}: ZonePageViewProps) {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const nearbyZones = zone.nearbyZoneSlugs
    .map((slug) => SERVICE_ZONES.find((z) => z.slug === slug))
    .filter((item): item is ServiceZone => Boolean(item));

  const relatedArticles = zone.relatedArticleSlugs
    .map((slug) => BLOG_ARTICLES.find((a) => a.slug === slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <div className="bg-[#F8FAFC]">
      {/* Hero with Breadcrumbs */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-12 md:py-16">
          <nav
            aria-label="Migas de pan"
            className="text-sm text-slate-500 mb-6 flex flex-wrap items-center gap-2"
          >
            <button
              type="button"
              onClick={() => onNavigate({ page: 'home' })}
              className="hover:text-slate-900 hover:underline underline-offset-4 cursor-pointer"
            >
              Inicio
            </button>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              onClick={() => {
                onNavigate({ page: 'home' });
                window.setTimeout(() => {
                  document.getElementById('zonas')?.scrollIntoView({ behavior: 'smooth' });
                }, 80);
              }}
              className="hover:text-slate-900 hover:underline underline-offset-4 cursor-pointer"
            >
              Zonas
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-slate-900 font-medium">{zone.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2 text-sm text-slate-500">
                <MapPin className="w-4 h-4 text-[#1D4ED8] shrink-0" aria-hidden="true" />
                <span>{zone.region}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">CP {zone.postalCodes}</span>
              </div>

              <h1 className="mt-3 text-[clamp(2rem,3.6vw,3rem)] font-bold tracking-tight text-slate-900 leading-[1.1]">
                {zone.h1}
              </h1>

              <p className="mt-4 text-base md:text-lg text-slate-600 leading-relaxed max-w-[58ch]">
                {zone.localContext}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onRequestInZone(zone, 'Particular')}
                  className="px-5 py-2.5 text-[15px] font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Pedir soporte en {zone.name}
                </button>
                <a
                  href={BUSINESS_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-[15px] font-medium text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-[15px] font-medium text-slate-800 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors tabular-nums whitespace-nowrap shrink-0"
                >
                  <Phone className="w-4 h-4 text-[#1D4ED8]" aria-hidden="true" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 p-6 bg-slate-50 border border-slate-200 rounded-xl space-y-4">
              <h2 className="text-sm font-semibold text-slate-900">
                Logística y cobertura local
              </h2>
              <dl className="divide-y divide-slate-200 text-sm">
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-slate-500">Desplazamiento</dt>
                  <dd className="font-medium text-slate-900 text-right">{zone.travelNote}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-slate-500">Acceso</dt>
                  <dd className="font-medium text-slate-900 text-right">{zone.accessRoute}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-slate-500">Plazo habitual</dt>
                  <dd className="font-medium text-slate-900 text-right">{zone.responseEstimate}</dd>
                </div>
              </dl>
              <div className="pt-2 text-sm text-slate-600 leading-relaxed">
                <span className="font-medium text-slate-900">Ejemplos habituales:</span>{' '}
                {zone.includedTowns.join(' · ')} y localidades cercanas. ¿Otro punto? Escríbenos y
                confirmamos visita o soporte remoto.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dual Entry: Particulares vs Empresas in this Zone */}
      <section className="py-16">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 md:p-8 bg-white border border-slate-200 rounded-xl flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-[15px] font-semibold text-slate-900">
                <Home className="w-4 h-4 text-[#1D4ED8]" aria-hidden="true" />
                <h2>Para particulares y hogares</h2>
              </div>
              <p className="mt-3 text-[15px] text-slate-600 leading-relaxed">{zone.homeTip}</p>
            </div>
            <button
              type="button"
              onClick={() => onRequestInZone(zone, 'Particular')}
              className="inline-flex items-center gap-1.5 text-[15px] font-medium text-[#1D4ED8] hover:text-[#1E40AF] w-fit cursor-pointer"
            >
              <span>Solicitar asistencia doméstica</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="p-6 md:p-8 bg-white border border-slate-200 rounded-xl flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-[15px] font-semibold text-slate-900">
                <Building2 className="w-4 h-4 text-[#1D4ED8]" aria-hidden="true" />
                <h2>Para empresas y autónomos</h2>
              </div>
              <p className="mt-3 text-[15px] text-slate-600 leading-relaxed">{zone.businessTip}</p>
            </div>
            <button
              type="button"
              onClick={() => onRequestInZone(zone, 'Empresa')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1D4ED8] hover:text-[#1E40AF] w-fit cursor-pointer"
            >
              <span>Pedir propuesta para negocio</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Common Needs & Honest Local Proof Note */}
      <section className="py-16 bg-white border-y border-slate-200">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
              Servicios más solicitados en {zone.name}
            </h2>
            <ul className="mt-6 space-y-3.5">
              {zone.commonNeeds.map((need) => (
                <li key={need} className="flex items-start gap-3 text-base text-slate-700">
                  <Check
                    className="w-5 h-5 text-[#1D4ED8] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{need}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <h2 className="text-lg font-semibold text-slate-900">
              Preguntas frecuentes en {zone.name}
            </h2>
            <div className="border-t border-slate-200 divide-y divide-slate-200">
              {zone.localFaq.map((item, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div key={item.question}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      className="w-full py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="text-[15px] font-semibold text-slate-900">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${
                          isOpen ? 'rotate-180 text-slate-700' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <p className="pb-4 text-[15px] text-slate-600 leading-relaxed">
                        {item.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Related Guides & Neighboring Zones (Internal Link Mesh) */}
      <section className="py-16">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">
              Guías técnicas útiles para usuarios de {zone.name}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {relatedArticles.map((article) => (
                <button
                  key={article.slug}
                  type="button"
                  onClick={() => onNavigate({ page: 'article', slug: article.slug })}
                  className="text-left p-5 bg-white border border-slate-200 hover:border-slate-300 rounded-xl transition-colors cursor-pointer"
                >
                  <div className="text-sm text-slate-500">
                    {article.topic} · {article.readingMinutes} min
                  </div>
                  <div className="mt-1.5 text-[15px] font-semibold text-slate-900 leading-snug">
                    {article.title}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">
              Zonas cercanas donde también trabajamos
            </h2>
            <div className="space-y-2.5">
              {nearbyZones.map((nearby) => (
                <button
                  key={nearby.slug}
                  type="button"
                  onClick={() => onNavigate({ page: 'zone', slug: nearby.slug })}
                  className="w-full text-left p-4 bg-white border border-slate-200 hover:border-slate-300 rounded-lg flex items-center justify-between gap-3 transition-colors cursor-pointer group"
                >
                  <div>
                    <div className="text-[15px] font-semibold text-slate-900 group-hover:text-[#1D4ED8]">
                      {nearby.name}
                    </div>
                    <div className="text-sm text-slate-500">{nearby.travelNote}</div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#1D4ED8] shrink-0" />
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onNavigate({ page: 'home' })}
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Volver a portada</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
