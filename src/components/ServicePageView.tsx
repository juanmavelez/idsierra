import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { SERVICE_ZONES } from '../data/locationsData';
import { BLOG_ARTICLES, BUSINESS_INFO, SERVICES } from '../data/siteData';
import type { AppRoute, ServiceItem } from '../types/site';
import { getServiceCategoryPillClass } from '../utils/categoryTheme';
import { AppLink } from './AppLink';
import { SafeLineText } from './SafeLineText';
import { ServiceScopeCard } from './TechnicalVisuals';

interface ServicePageViewProps {
  service: ServiceItem;
  onNavigate: (route: AppRoute, sectionId?: string) => void;
  onRequestService: (service: ServiceItem, clientType: 'Particular' | 'Empresa') => void;
}

export function ServicePageView({
  service,
  onNavigate,
  onRequestService,
}: ServicePageViewProps) {
  const defaultClientType: 'Particular' | 'Empresa' =
    service.audience === 'Empresa' ? 'Empresa' : 'Particular';

  const relatedArticles = BLOG_ARTICLES.filter(
    (article) => article.relatedServiceId === service.id
  );
  const siblingServices = SERVICES.filter((item) => item.id !== service.id).slice(0, 3);
  const keyZones = SERVICE_ZONES.slice(0, 6);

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
              route={{ page: 'services' }}
              onNavigate={onNavigate}
              className="hover:text-[#0F172A] hover:underline underline-offset-4"
            >
              Servicios
            </AppLink>
            <span aria-hidden="true">/</span>
            <span className="text-[#0F172A] font-medium">{service.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7">
              <div className="inline-flex flex-wrap items-center gap-2 px-3 py-1 rounded-full text-xs sm:text-sm font-medium bg-white text-[#334155] border border-[#E2E8F0]">
                <span className="font-mono tabular-nums text-[#2563EB] font-semibold">
                  {service.number}
                </span>
                <span>{service.category}</span>
                <span aria-hidden="true">·</span>
                <span>
                  {service.audience === 'Ambos'
                    ? 'Particulares y empresas'
                    : service.audience === 'Empresa'
                      ? 'Empresas y pymes'
                      : 'Particulares y hogar'}
                </span>
              </div>

              <h1 className="mt-4 text-[clamp(2rem,3.6vw,3rem)] font-bold tracking-tight text-[#0F172A] leading-[1.1]">
                <SafeLineText text={service.title} />
              </h1>

              <p className="mt-4 text-base md:text-lg text-[#334155] leading-relaxed max-w-[58ch]">
                {service.fullDescription}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onRequestService(service, defaultClientType)}
                  className="px-5 py-2.5 text-[15px] font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Solicitar este servicio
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
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-sm font-semibold text-white">Condiciones del servicio</h2>
                <span
                  className={`px-2.5 py-0.5 text-xs font-semibold rounded-full ${getServiceCategoryPillClass(
                    service.category
                  )}`}
                >
                  {service.category}
                </span>
              </div>
              <dl className="divide-y divide-white/15 text-sm">
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#94A3B8]">Tarifa / presupuesto</dt>
                  <dd className="font-medium text-white text-right">
                    {service.priceLabel} ({service.priceNote})
                  </dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#94A3B8]">Plazo habitual</dt>
                  <dd className="font-medium text-white text-right">{service.turnaround}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#94A3B8]">Garantía</dt>
                  <dd className="font-medium text-white text-right">{service.warranty}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#94A3B8]">Cobertura</dt>
                  <dd className="font-medium text-white text-right">
                    Galapagar, Sierra de Madrid y remoto
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl p-6 md:p-8 space-y-6">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-[#0F172A]">
                Qué incluye este servicio en {BUSINESS_INFO.name}
              </h2>
              <p className="mt-2 text-[15px] text-[#475569] leading-relaxed">
                Trabajamos con presupuesto previo y contacto directo por teléfono, WhatsApp o en
                nuestra base de {BUSINESS_INFO.address}, {BUSINESS_INFO.cityLine}.
              </p>
            </div>

            <ul className="space-y-3.5">
              {service.includes.map((item) => (
                <li key={item} className="flex items-start gap-3 text-base text-[#0F172A]">
                  <Check className="w-5 h-5 text-[#059669] mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="p-4 bg-white border border-[#E2E8F0] rounded-xl flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#2563EB] mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <div className="text-sm font-semibold text-[#0F172A]">Recomendado para</div>
                <p className="mt-1 text-[15px] text-[#475569] leading-relaxed">
                  {service.idealFor}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <ServiceScopeCard service={service} />

            <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl p-6 space-y-3">
              <h2 className="text-lg font-semibold text-[#0F172A]">Pregunta frecuente</h2>
              <details open className="group border border-[#E2E8F0] rounded-xl bg-white px-4">
                <summary className="list-none [&::-webkit-details-marker]:hidden py-3.5 flex items-center justify-between gap-4 cursor-pointer text-[15px] font-semibold text-[#0F172A]">
                  <span>{service.faq.question}</span>
                  <ChevronDown
                    className="w-4 h-4 shrink-0 text-[#64748B] transition-transform group-open:rotate-180 group-open:text-[#2563EB]"
                    aria-hidden="true"
                  />
                </summary>
                <p className="pb-4 text-[15px] text-[#475569] leading-relaxed">
                  {service.faq.answer}
                </p>
              </details>
            </div>

            <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl p-6 space-y-3">
              <h2 className="text-lg font-semibold text-[#0F172A]">Zonas habituales de atención</h2>
              <div className="flex flex-wrap gap-2">
                {keyZones.map((zone) => (
                  <AppLink
                    key={zone.slug}
                    route={{ page: 'zone', slug: zone.slug }}
                    onNavigate={onNavigate}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-[#0F172A] bg-white hover:border-[#2563EB] hover:text-[#2563EB] border border-[#E2E8F0] rounded-lg transition-colors"
                  >
                    <MapPin className="w-3.5 h-3.5 text-[#059669]" aria-hidden="true" />
                    <span>{zone.name}</span>
                  </AppLink>
                ))}
              </div>
              <AppLink
                route={{ page: 'zones' }}
                onNavigate={onNavigate}
                className="inline-flex items-center gap-1 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] pt-1"
              >
                <span>Ver todas las zonas de cobertura</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </AppLink>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#F1F5F9] border-t border-[#E2E8F0]">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 space-y-10">
          {relatedArticles.length > 0 && (
            <div>
              <h2 className="text-lg font-semibold text-[#0F172A] mb-4">
                Guías técnicas relacionadas
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {relatedArticles.map((article) => (
                  <AppLink
                    key={article.slug}
                    route={{ page: 'article', slug: article.slug }}
                    onNavigate={onNavigate}
                    className="block p-5 bg-white border border-[#E2E8F0] hover:border-[#2563EB] rounded-xl transition-colors"
                  >
                    <div className="text-sm font-medium text-[#047857]">
                      {article.topic} · {article.readingMinutes} min
                    </div>
                    <div className="mt-1 text-base font-semibold text-[#0F172A]">
                      {article.title}
                    </div>
                  </AppLink>
                ))}
              </div>
            </div>
          )}

          <div>
            <h2 className="text-lg font-semibold text-[#0F172A] mb-4">
              Otros servicios de {BUSINESS_INFO.brandFullName}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {siblingServices.map((other) => (
                <AppLink
                  key={other.id}
                  route={{ page: 'service', slug: other.id }}
                  onNavigate={onNavigate}
                  className="block p-5 bg-white border border-[#E2E8F0] hover:border-[#2563EB] rounded-xl transition-colors"
                >
                  <div className="text-xs font-mono font-semibold text-[#2563EB]">
                    {other.number} · {other.category}
                  </div>
                  <div className="mt-1.5 text-[15px] font-semibold text-[#0F172A] leading-snug">
                    <SafeLineText text={other.title} />
                  </div>
                </AppLink>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <AppLink
              route={{ page: 'services' }}
              onNavigate={onNavigate}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#475569] hover:text-[#0F172A]"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Volver al catálogo completo</span>
            </AppLink>
            <AppLink
              route={{ page: 'contacto' }}
              onNavigate={onNavigate}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors"
            >
              <span>Pedir presupuesto sin compromiso</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </AppLink>
          </div>
        </div>
      </section>
    </div>
  );
}
