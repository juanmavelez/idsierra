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
import { AppLink } from './AppLink';
import { ZoneCorridorVisual } from './TechnicalVisuals';

interface ZonePageViewProps {
  zone: ServiceZone;
  onNavigate: (route: AppRoute, sectionId?: string) => void;
  onRequestInZone: (zone: ServiceZone, clientType: 'Particular' | 'Empresa') => void;
}

export function ZonePageView({
  zone,
  onNavigate,
  onRequestInZone,
}: ZonePageViewProps) {
  const nearbyZones = zone.nearbyZoneSlugs
    .map((slug) => SERVICE_ZONES.find((z) => z.slug === slug))
    .filter((item): item is ServiceZone => Boolean(item));

  const relatedArticles = zone.relatedArticleSlugs
    .map((slug) => BLOG_ARTICLES.find((a) => a.slug === slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <div className="bg-[#F8FAFC]">
      <section className="bg-[#F8FAFC] text-[#0F172A] border-b border-[#E2E8F0] sierra-topo-light">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-12 md:py-16">
          <nav
            aria-label="Migas de pan"
            className="text-sm text-[#475569] mb-6 flex flex-wrap items-center gap-2"
          >
            <AppLink
              route={{ page: 'home' }}
              onNavigate={onNavigate}
              className="hover:text-[#0F172A] hover:underline underline-offset-4"
            >
              Inicio
            </AppLink>
            <span aria-hidden="true">/</span>
            <AppLink
              route={{ page: 'zones' }}
              onNavigate={onNavigate}
              className="hover:text-[#0F172A] hover:underline underline-offset-4"
            >
              Zonas
            </AppLink>
            <span aria-hidden="true">/</span>
            <span className="text-[#0F172A] font-medium">{zone.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7">
              <div className="inline-flex flex-wrap items-center gap-2 px-3 py-1 rounded-full text-xs sm:text-sm font-medium bg-[#ECFDF5] text-[#065F46] border border-[#A7F3D0]">
                <MapPin className="w-4 h-4 text-[#059669] shrink-0" aria-hidden="true" />
                <span>{zone.region}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">CP {zone.postalCodes}</span>
              </div>

              <h1 className="mt-4 text-[clamp(2rem,3.6vw,3rem)] font-bold tracking-tight text-[#0F172A] leading-[1.1]">
                {zone.h1}
              </h1>

              <p className="mt-4 text-base md:text-lg text-[#334155] leading-relaxed max-w-[58ch]">
                {zone.localContext}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onRequestInZone(zone, 'Particular')}
                  className="px-5 py-2.5 text-[15px] font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Pedir soporte en {zone.name}
                </button>
                <a
                  href={BUSINESS_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-[15px] font-semibold text-white bg-[#047857] hover:bg-[#065F46] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-[15px] font-medium text-[#0F172A] bg-white hover:bg-[#F1F5F9] border border-[#CBD5E1] rounded-lg transition-colors tabular-nums whitespace-nowrap shrink-0"
                >
                  <Phone className="w-4 h-4 text-[#059669]" aria-hidden="true" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 p-6 bg-[#0F172A] text-white border border-[#1E293B] rounded-2xl space-y-4 shadow-md">
              <h2 className="text-sm font-semibold text-[#6EE7B7] uppercase tracking-wider font-mono">
                Logística y cobertura local
              </h2>
              <ZoneCorridorVisual zone={zone} />
              <dl className="divide-y divide-white/15 text-sm">
                <div className="py-2.5 space-y-0.5">
                  <dt className="text-xs font-mono uppercase tracking-wide text-[#94A3B8]">
                    Desplazamiento
                  </dt>
                  <dd className="font-medium text-white">{zone.travelNote}</dd>
                </div>
                <div className="py-2.5 space-y-0.5">
                  <dt className="text-xs font-mono uppercase tracking-wide text-[#94A3B8]">
                    Acceso
                  </dt>
                  <dd className="font-medium text-white">{zone.accessRoute}</dd>
                </div>
                <div className="py-2.5 space-y-0.5">
                  <dt className="text-xs font-mono uppercase tracking-wide text-[#94A3B8]">
                    Plazo habitual
                  </dt>
                  <dd className="font-medium text-white">{zone.responseEstimate}</dd>
                </div>
              </dl>
              <div className="pt-2 text-sm text-[#CBD5E1] leading-relaxed">
                <span className="font-medium text-white">Ejemplos habituales:</span>{' '}
                {zone.includedTowns.join(' · ')} y localidades cercanas. ¿Otro punto? Escríbenos y
                confirmamos visita o soporte remoto.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 md:p-8 bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-[15px] font-semibold text-[#0F172A]">
                <Home className="w-4 h-4 text-[#059669]" aria-hidden="true" />
                <h2>Para particulares y hogares</h2>
              </div>
              <p className="mt-3 text-[15px] text-[#475569] leading-relaxed">{zone.homeTip}</p>
            </div>
            <button
              type="button"
              onClick={() => onRequestInZone(zone, 'Particular')}
              className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#2563EB] hover:text-[#1D4ED8] w-fit cursor-pointer"
            >
              <span>Solicitar asistencia doméstica</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="p-6 md:p-8 bg-[#0F172A] text-white border border-[#1E293B] rounded-2xl flex flex-col justify-between gap-6 sierra-topo-dark">
            <div>
              <div className="flex items-center gap-2 text-[15px] font-semibold text-white">
                <Building2 className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
                <h2>Para empresas y autónomos</h2>
              </div>
              <p className="mt-3 text-[15px] text-[#CBD5E1] leading-relaxed">{zone.businessTip}</p>
            </div>
            <button
              type="button"
              onClick={() => onRequestInZone(zone, 'Empresa')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#38BDF8] hover:text-[#7DD3FC] w-fit cursor-pointer"
            >
              <span>Pedir propuesta para negocio</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#F1F5F9] border-y border-[#E2E8F0]">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <h2 className="text-2xl font-semibold tracking-tight text-[#0F172A]">
              Servicios más solicitados en {zone.name}
            </h2>
            <ul className="mt-6 space-y-3.5">
              {zone.commonNeeds.map((need) => (
                <li key={need} className="flex items-start gap-3 text-base text-[#334155]">
                  <Check
                    className="w-5 h-5 text-[#059669] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{need}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <h2 className="text-lg font-semibold text-[#0F172A]">
              Preguntas frecuentes en {zone.name}
            </h2>
            <div className="bg-white border border-[#E2E8F0] rounded-2xl px-5 divide-y divide-[#E2E8F0]">
              {zone.localFaq.map((item, idx) => (
                <details key={item.question} open={idx === 0} className="group">
                  <summary className="list-none [&::-webkit-details-marker]:hidden w-full py-4 flex items-center justify-between gap-4 text-left cursor-pointer text-[15px] font-semibold text-[#0F172A]">
                    <span>{item.question}</span>
                    <ChevronDown
                      className="w-4 h-4 shrink-0 text-[#64748B] transition-transform group-open:rotate-180 group-open:text-[#2563EB]"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="pb-4 text-[15px] text-[#475569] leading-relaxed">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <h2 className="text-lg font-semibold text-[#0F172A] mb-4">
              Guías técnicas útiles para usuarios de {zone.name}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {relatedArticles.map((article) => (
                <AppLink
                  key={article.slug}
                  route={{ page: 'article', slug: article.slug }}
                  onNavigate={onNavigate}
                  className="block text-left p-5 bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#2563EB] rounded-xl transition-colors"
                >
                  <div className="text-sm font-medium text-[#047857]">
                    {article.topic} · {article.readingMinutes} min
                  </div>
                  <div className="mt-1.5 text-[15px] font-semibold text-[#0F172A] leading-snug">
                    {article.title}
                  </div>
                </AppLink>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <h2 className="text-lg font-semibold text-[#0F172A] mb-4">
              Zonas cercanas donde también trabajamos
            </h2>
            <div className="space-y-2.5">
              {nearbyZones.map((nearby) => (
                <AppLink
                  key={nearby.slug}
                  route={{ page: 'zone', slug: nearby.slug }}
                  onNavigate={onNavigate}
                  className="w-full text-left p-4 bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#2563EB] rounded-xl flex items-center justify-between gap-3 transition-colors group"
                >
                  <div>
                    <div className="text-[15px] font-semibold text-[#0F172A] group-hover:text-[#2563EB]">
                      {nearby.name}
                    </div>
                    <div className="text-sm text-[#475569]">{nearby.travelNote}</div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#64748B] group-hover:text-[#2563EB] shrink-0" />
                </AppLink>
              ))}
            </div>

            <AppLink
              route={{ page: 'home' }}
              onNavigate={onNavigate}
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[#2563EB] hover:text-[#1D4ED8]"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Volver a portada</span>
            </AppLink>
          </div>
        </div>
      </section>
    </div>
  );
}
