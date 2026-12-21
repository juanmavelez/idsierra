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
    <div className="bg-[#F4F7FC]">
      {/* Unified Deep Indigo Hero with Breadcrumbs */}
      <section className="bg-gradient-to-br from-[#1E1B4B] via-[#252262] to-[#17153B] text-white">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-12 md:py-16">
          <nav
            aria-label="Migas de pan"
            className="text-sm text-indigo-200/80 mb-6 flex flex-wrap items-center gap-2"
          >
            <button
              type="button"
              onClick={() => onNavigate({ page: 'home' })}
              className="hover:text-white hover:underline underline-offset-4 cursor-pointer"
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
              className="hover:text-white hover:underline underline-offset-4 cursor-pointer"
            >
              Zonas
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-white font-medium">{zone.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7">
              <div className="inline-flex flex-wrap items-center gap-2 px-3 py-1 rounded-full text-xs sm:text-sm font-medium bg-white/10 text-indigo-100 border border-white/15">
                <MapPin className="w-4 h-4 text-[#38BDF8] shrink-0" aria-hidden="true" />
                <span>{zone.region}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">CP {zone.postalCodes}</span>
              </div>

              <h1 className="mt-4 text-[clamp(2rem,3.6vw,3rem)] font-bold tracking-tight text-white leading-[1.1]">
                {zone.h1}
              </h1>

              <p className="mt-4 text-base md:text-lg text-indigo-100/90 leading-relaxed max-w-[58ch]">
                {zone.localContext}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onRequestInZone(zone, 'Particular')}
                  className="px-5 py-2.5 text-[15px] font-semibold text-[#0F172A] bg-[#38BDF8] hover:bg-[#7DD3FC] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Pedir soporte en {zone.name}
                </button>
                <a
                  href={BUSINESS_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-[15px] font-medium text-white bg-[#047857] hover:bg-[#065F46] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-[15px] font-medium text-white bg-white/10 hover:bg-white/15 border border-white/25 rounded-lg transition-colors tabular-nums whitespace-nowrap shrink-0"
                >
                  <Phone className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 p-6 bg-white/10 border border-white/15 rounded-xl space-y-4">
              <h2 className="text-sm font-semibold text-white">
                Logística y cobertura local
              </h2>
              <dl className="divide-y divide-white/15 text-sm">
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-indigo-200/80">Desplazamiento</dt>
                  <dd className="font-medium text-white text-right">{zone.travelNote}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-indigo-200/80">Acceso</dt>
                  <dd className="font-medium text-white text-right">{zone.accessRoute}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-indigo-200/80">Plazo habitual</dt>
                  <dd className="font-medium text-white text-right">{zone.responseEstimate}</dd>
                </div>
              </dl>
              <div className="pt-2 text-sm text-indigo-100/85 leading-relaxed">
                <span className="font-medium text-white">Ejemplos habituales:</span>{' '}
                {zone.includedTowns.join(' · ')} y localidades cercanas. ¿Otro punto? Escríbenos y
                confirmamos visita o soporte remoto.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dual Entry: Unified White Cards */}
      <section className="py-16">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 md:p-8 bg-white border border-[#DDE5F4] rounded-xl flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-[15px] font-semibold text-slate-900">
                <Home className="w-4 h-4 text-[#4338CA]" aria-hidden="true" />
                <h2>Para particulares y hogares</h2>
              </div>
              <p className="mt-3 text-[15px] text-slate-600 leading-relaxed">{zone.homeTip}</p>
            </div>
            <button
              type="button"
              onClick={() => onRequestInZone(zone, 'Particular')}
              className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#4338CA] hover:text-[#3730A3] w-fit cursor-pointer"
            >
              <span>Solicitar asistencia doméstica</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="p-6 md:p-8 bg-white border border-[#DDE5F4] rounded-xl flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-[15px] font-semibold text-slate-900">
                <Building2 className="w-4 h-4 text-[#4338CA]" aria-hidden="true" />
                <h2>Para empresas y autónomos</h2>
              </div>
              <p className="mt-3 text-[15px] text-slate-700 leading-relaxed">{zone.businessTip}</p>
            </div>
            <button
              type="button"
              onClick={() => onRequestInZone(zone, 'Empresa')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4338CA] hover:text-[#3730A3] w-fit cursor-pointer"
            >
              <span>Pedir propuesta para negocio</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Common Needs & Honest Local Proof Note */}
      <section className="py-16 bg-white border-y border-[#DDE5F4]">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
              Servicios más solicitados en {zone.name}
            </h2>
            <ul className="mt-6 space-y-3.5">
              {zone.commonNeeds.map((need) => (
                <li key={need} className="flex items-start gap-3 text-base text-slate-700">
                  <Check
                    className="w-5 h-5 text-[#4338CA] mt-0.5 shrink-0"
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
            <div className="bg-[#F4F7FC] border border-[#DDE5F4] rounded-xl px-5 divide-y divide-[#E8EEF9]">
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
                        className={`w-4 h-4 shrink-0 transition-transform ${
                          isOpen ? 'rotate-180 text-[#4338CA]' : 'text-slate-400'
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
                  className="text-left p-5 bg-white border border-[#DDE5F4] hover:border-[#818CF8] rounded-xl transition-colors cursor-pointer"
                >
                  <div className="text-sm font-medium text-[#4338CA]">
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
                  className="w-full text-left p-4 bg-white border border-[#DDE5F4] hover:border-[#818CF8] rounded-lg flex items-center justify-between gap-3 transition-colors cursor-pointer group"
                >
                  <div>
                    <div className="text-[15px] font-semibold text-slate-900 group-hover:text-[#4338CA]">
                      {nearby.name}
                    </div>
                    <div className="text-sm text-slate-500">{nearby.travelNote}</div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#4338CA] shrink-0" />
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onNavigate({ page: 'home' })}
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[#4338CA] hover:text-[#3730A3] cursor-pointer"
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
