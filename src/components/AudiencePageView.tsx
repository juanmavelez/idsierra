import { ArrowLeft, ArrowRight, ArrowUpRight, Check, MapPin, MessageCircle } from 'lucide-react';
import { SERVICE_ZONES } from '../data/locationsData';
import { BUSINESS_INFO, FAQ_ITEMS, SERVICES } from '../data/siteData';
import type { AppRoute, ServiceItem } from '../types/site';
import { getServiceCategoryPillClass } from '../utils/categoryTheme';
import { AppLink } from './AppLink';
import { BusinessPlanEstimator } from './BusinessPlanEstimator';
import type { ContactIntent } from './ContactSection';
import { SafeLineText } from './SafeLineText';

interface AudiencePageViewProps {
  audience: 'particulares' | 'empresas';
  onNavigate: (route: AppRoute, sectionId?: string) => void;
  onRequestService: (service: ServiceItem, clientType: 'Particular' | 'Empresa') => void;
  onRequestCustomIntent?: (intent: ContactIntent) => void;
}

export function AudiencePageView({
  audience,
  onNavigate,
  onRequestService,
  onRequestCustomIntent,
}: AudiencePageViewProps) {
  const isHome = audience === 'particulares';
  const targetClientType: 'Particular' | 'Empresa' = isHome ? 'Particular' : 'Empresa';

  const filteredServices = SERVICES.filter(
    (s) => s.audience === targetClientType || s.audience === 'Ambos'
  );
  const filteredFaqs = FAQ_ITEMS.filter(
    (f) => !f.audience || f.audience === targetClientType || f.audience === 'Ambos'
  );

  const highlights = isHome
    ? [
        'Desplazamiento gratuito en Galapagar y municipios cercanos de la Sierra',
        'Conservación de tus fotos, documentos y certificados en cada reparación',
        'Asistencia remota rápida para lentitud, correo, virus e impresoras',
        'Presupuesto claro antes de sustituir ninguna pieza',
      ]
    : [
        'Igualas de mantenimiento IT adaptadas al número real de puestos',
        'Disponibilidad los 7 días según necesidad para incidencias de negocio',
        'Copias de seguridad 3-2-1, protección ransomware y correo profesional',
        'Cableado estructurado, redes Wi-Fi y VPN para oficinas y teletrabajo',
      ];

  return (
    <div className="bg-[#F8FAFC]">
      <section
        className={
          isHome
            ? 'bg-[#F8FAFC] text-[#0F172A] border-b border-[#E2E8F0] sierra-topo-light'
            : 'bg-[#0F172A] text-white sierra-topo-dark'
        }
      >
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-12 md:py-16">
          <nav
            aria-label="Migas de pan"
            className={`text-sm mb-6 flex items-center gap-2 ${
              isHome ? 'text-[#475569]' : 'text-[#94A3B8]'
            }`}
          >
            <AppLink
              route={{ page: 'home' }}
              onNavigate={onNavigate}
              className={`hover:underline underline-offset-4 ${
                isHome ? 'hover:text-[#0F172A]' : 'hover:text-white'
              }`}
            >
              Inicio
            </AppLink>
            <span aria-hidden="true">/</span>
            <span className={`font-medium ${isHome ? 'text-[#0F172A]' : 'text-white'}`}>
              {isHome ? 'Particulares' : 'Empresas'}
            </span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7">
              <p
                className={`inline-flex items-center px-3 py-1 rounded-full text-xs sm:text-sm font-semibold border ${
                  isHome
                    ? 'bg-[#ECFDF5] text-[#065F46] border-[#A7F3D0]'
                    : 'bg-[#38BDF8]/15 text-[#7DD3FC] border-[#38BDF8]/30'
                }`}
              >
                {isHome
                  ? 'Hogar y teletrabajo · Sierra Norte, Noroeste y Madrid'
                  : 'Pymes, comercios y autónomos · Sierra Norte, Noroeste y Madrid'}
              </p>
              <h1
                className={`mt-4 text-[clamp(2rem,3.6vw,3rem)] font-bold tracking-tight leading-[1.1] ${
                  isHome ? 'text-[#0F172A]' : 'text-white'
                }`}
              >
                {isHome
                  ? 'Reparación de ordenadores e informática a domicilio'
                  : 'Mantenimiento informático y soporte IT para empresas'}
              </h1>
              <p
                className={`mt-4 text-base md:text-lg leading-relaxed max-w-[56ch] ${
                  isHome ? 'text-[#475569]' : 'text-[#CBD5E1]'
                }`}
              >
                {isHome
                  ? 'Arreglamos tu portátil o PC de sobremesa, mejoramos el Wi-Fi de casa y te ayudamos a recuperar fluidez sin desplazamientos ni esperas.'
                  : 'Mantenemos tus equipos, servidores, redes y copias de seguridad bajo control con trato directo, soporte remoto ágil y atención presencial.'}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <AppLink
                  route={{ page: 'contacto' }}
                  onNavigate={onNavigate}
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  {isHome ? 'Pedir reparación a domicilio' : 'Solicitar propuesta para empresa'}
                </AppLink>
                <AppLink
                  route={{ page: isHome ? 'empresas' : 'particulares' }}
                  onNavigate={onNavigate}
                  className={`inline-flex items-center gap-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isHome
                      ? 'text-[#2563EB] hover:text-[#1D4ED8]'
                      : 'text-[#CBD5E1] hover:text-[#38BDF8]'
                  }`}
                >
                  <span>
                    {isHome ? 'Ver servicios para empresas' : 'Ver servicios para particulares'}
                  </span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </AppLink>
              </div>
            </div>

            <div
              className={`lg:col-span-5 p-6 rounded-2xl border space-y-4 ${
                isHome
                  ? 'bg-white border-[#E2E8F0] shadow-xs'
                  : 'bg-[#162032]/95 border-white/15'
              }`}
            >
              <h2
                className={`text-[15px] font-semibold ${
                  isHome ? 'text-[#0F172A]' : 'text-white'
                }`}
              >
                {isHome ? 'Por qué nos llaman particulares' : 'Ventajas para tu negocio'}
              </h2>
              <ul className="space-y-3">
                {highlights.map((item) => (
                  <li
                    key={item}
                    className={`flex items-start gap-2.5 text-[15px] ${
                      isHome ? 'text-[#334155]' : 'text-[#E2E8F0]'
                    }`}
                  >
                    <Check
                      className={`w-4 h-4 mt-1 shrink-0 ${
                        isHome ? 'text-[#059669]' : 'text-[#6EE7B7]'
                      }`}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div
                className={`pt-4 border-t flex flex-wrap items-center justify-between gap-3 text-sm ${
                  isHome ? 'border-[#E2E8F0]' : 'border-white/15'
                }`}
              >
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className={`font-semibold hover:underline tabular-nums ${
                    isHome
                      ? 'text-[#0F172A] hover:text-[#2563EB]'
                      : 'text-white hover:text-[#38BDF8]'
                  }`}
                >
                  Tel: {BUSINESS_INFO.phoneDisplay}
                </a>
                <a
                  href={BUSINESS_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1.5 font-semibold hover:underline ${
                    isHome ? 'text-[#047857]' : 'text-[#6EE7B7]'
                  }`}
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp directo</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-[#0F172A] mb-8">
            {isHome ? 'Servicios recomendados para tu hogar' : 'Servicios clave para tu empresa'}
          </h2>
          <div
            className={`grid grid-cols-1 gap-6 items-stretch ${
              filteredServices.length === 1
                ? 'max-w-3xl'
                : filteredServices.length === 2 ||
                    filteredServices.length === 4 ||
                    filteredServices.length === 8
                  ? 'md:grid-cols-2'
                  : 'md:grid-cols-2 lg:grid-cols-3'
            }`}
          >
            {filteredServices.map((service) => (
              <article
                key={service.id}
                className="p-6 bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl flex flex-col justify-between gap-6 hover:bg-white hover:border-[#2563EB] transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-sm">
                    <span className="font-mono tabular-nums font-semibold text-[#2563EB]">
                      {service.number}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 text-xs font-semibold rounded-full ${getServiceCategoryPillClass(
                        service.category
                      )}`}
                    >
                      {service.category}
                    </span>
                  </div>
                  <h3 className="mt-3 text-xl font-semibold text-[#0F172A] leading-snug">
                    <AppLink
                      route={{ page: 'service', slug: service.id }}
                      onNavigate={onNavigate}
                      className="hover:text-[#2563EB] transition-colors"
                    >
                      <SafeLineText text={service.title} />
                    </AppLink>
                  </h3>
                  <p className="mt-2 text-[15px] text-[#475569] leading-relaxed">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E2E8F0] space-y-3">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-lg font-semibold text-[#0F172A] tabular-nums">
                      {service.priceLabel}
                    </span>
                    <span className="text-sm text-[#475569] text-right">{service.turnaround}</span>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <AppLink
                      route={{ page: 'service', slug: service.id }}
                      onNavigate={onNavigate}
                      className="text-sm font-medium text-[#334155] hover:text-[#0F172A] hover:underline underline-offset-4"
                    >
                      Ver detalles
                    </AppLink>
                    <button
                      type="button"
                      onClick={() => onRequestService(service, targetClientType)}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] cursor-pointer"
                    >
                      <span>Solicitar</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {!isHome && onRequestCustomIntent && (
        <section className="py-14 md:py-16 bg-[#F8FAFC] border-t border-[#E2E8F0]">
          <div className="max-w-[1200px] mx-auto px-5 md:px-8">
            <BusinessPlanEstimator onRequestPlan={onRequestCustomIntent} />
          </div>
        </section>
      )}

      <section className="py-16 bg-[#F1F5F9] border-y border-[#E2E8F0]">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8">
          <div className="max-w-2xl mb-8">
            <h2 className="text-2xl font-semibold tracking-tight text-[#0F172A]">
              Selecciona tu zona de servicio
            </h2>
            <p className="mt-2 text-sm text-[#475569]">
              Consulta tiempos habituales, acceso y preguntas frecuentes de cada comarca.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {SERVICE_ZONES.map((zone) => (
              <AppLink
                key={zone.slug}
                route={{ page: 'zone', slug: zone.slug }}
                onNavigate={onNavigate}
                className="text-left p-4 bg-white hover:bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#2563EB] rounded-xl transition-colors group block"
              >
                <div className="flex items-center gap-1.5 text-[15px] font-medium text-[#0F172A] group-hover:text-[#2563EB]">
                  <MapPin className="w-4 h-4 text-[#059669] shrink-0" aria-hidden="true" />
                  <span className="truncate">{zone.name}</span>
                </div>
                <div className="mt-1 text-sm text-[#475569] truncate">{zone.travelNote}</div>
              </AppLink>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4">
            <h2 className="text-2xl font-semibold tracking-tight text-[#0F172A]">
              Dudas frecuentes
            </h2>
            <AppLink
              route={{ page: 'home' }}
              onNavigate={onNavigate}
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#2563EB] hover:text-[#1D4ED8]"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Volver al inicio</span>
            </AppLink>
          </div>
          <div className="lg:col-span-8 bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl px-6 divide-y divide-[#E2E8F0]">
            {filteredFaqs.map((faq) => (
              <div key={faq.id} className="py-5 space-y-2">
                <h3 className="text-lg font-semibold text-[#0F172A]">{faq.question}</h3>
                <p className="text-[15px] text-[#334155] leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
