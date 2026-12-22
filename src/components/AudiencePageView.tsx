import { Building2, Check, Home, MapPin } from 'lucide-react';
import { SERVICE_ZONES } from '../data/locationsData';
import { FAQ_ITEMS, SERVICES } from '../data/siteData';
import type { AppRoute, ServiceItem } from '../types/site';
import { AppLink } from './AppLink';
import { buttonClass, ForwardArrow, TextLink, WhatsAppButton } from './Button';
import { BusinessPlanEstimator } from './BusinessPlanEstimator';
import type { ContactIntent } from './ContactSection';
import { PageHeader } from './PageHeader';
import { SectionHeader } from './SectionHeader';
import { ServiceCard } from './ServiceCard';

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
    <>
      <PageHeader
        variant={isHome ? 'tint' : 'navy'}
        accent={isHome ? 'green' : 'blue'}
        crumbs={[
          { label: 'Inicio', route: { page: 'home' } },
          { label: isHome ? 'Particulares' : 'Empresas' },
        ]}
        onNavigate={onNavigate}
        icon={isHome ? Home : Building2}
        tileClass={isHome ? 'bg-[#047857]' : 'bg-[#2563EB]'}
        label={
          isHome
            ? 'Hogar y teletrabajo · Sierra Norte, Noroeste y Madrid'
            : 'Pymes, comercios y autónomos · Sierra Norte, Noroeste y Madrid'
        }
        title={
          isHome
            ? 'Reparación de ordenadores e informática a domicilio'
            : 'Mantenimiento informático y soporte IT para empresas'
        }
        lead={
          isHome
            ? 'Arreglamos tu portátil o PC de sobremesa, mejoramos el Wi-Fi de casa y te ayudamos a recuperar fluidez sin desplazamientos ni esperas.'
            : 'Mantenemos tus equipos, servidores, redes y copias de seguridad bajo control con trato directo, soporte remoto ágil y atención presencial.'
        }
        actions={
          <>
            <AppLink
              route={{ page: 'contacto' }}
              onNavigate={onNavigate}
              className={buttonClass({ kind: 'primary', size: 'lg' })}
            >
              <span>
                {isHome ? 'Pedir reparación a domicilio' : 'Solicitar propuesta para empresa'}
              </span>
              <ForwardArrow />
            </AppLink>
            <WhatsAppButton onDark={!isHome} />
          </>
        }
        phoneLine
        aside={
          <div className="bg-white text-[#0F172A] rounded-3xl p-7 sm:p-8 shadow-[0_18px_40px_rgba(30,64,175,0.14)]">
            <h2 className="text-lg font-bold">
              {isHome ? 'Por qué nos llaman particulares' : 'Ventajas para tu negocio'}
            </h2>
            <ul className="mt-4 flex flex-col gap-3.5">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-base leading-snug">
                  <Check
                    className="w-5 h-5 mt-0.5 shrink-0 text-[#047857]"
                    strokeWidth={2.6}
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        }
      />

      <section aria-labelledby="servicios-audiencia-heading" className="bg-white">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 pt-8 md:pt-12 pb-14 md:pb-24">
          <SectionHeader
            className="mb-10"
            accent={isHome ? 'green' : 'blue'}
            label="Catálogo"
            id="servicios-audiencia-heading"
            title={isHome ? 'Servicios recomendados para tu hogar' : 'Servicios clave para tu empresa'}
            action={
              <TextLink route={{ page: isHome ? 'empresas' : 'particulares' }} onNavigate={onNavigate}>
                {isHome ? 'Ver servicios para empresas' : 'Ver servicios para particulares'}
              </TextLink>
            }
          />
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
              <ServiceCard
                key={service.id}
                service={service}
                onNavigate={onNavigate}
                onRequest={(item) => onRequestService(item, targetClientType)}
              />
            ))}
          </div>
        </div>
      </section>

      {!isHome && onRequestCustomIntent && (
        <section className="bg-[#F1F5F9]">
          <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-14 md:py-24">
            <BusinessPlanEstimator onRequestPlan={onRequestCustomIntent} />
          </div>
        </section>
      )}

      <section aria-labelledby="zonas-audiencia-heading" className="bg-[#ECFDF5]">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-14 md:py-24">
          <SectionHeader
            className="mb-8"
            accent="green"
            label="Dónde atendemos"
            id="zonas-audiencia-heading"
            title="Selecciona tu zona de servicio"
            lead="Consulta tiempos habituales, acceso y preguntas frecuentes de cada comarca."
          />
          <ul className="m-0 p-0 list-none grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-x-6 gap-y-2">
            {SERVICE_ZONES.map((zone) => (
              <li key={zone.slug}>
                <AppLink
                  route={{ page: 'zone', slug: zone.slug }}
                  onNavigate={onNavigate}
                  className="block py-3 border-t-2 border-[#A7F3D0] hover:text-[#047857] transition-colors"
                >
                  <span className="flex items-center gap-2 text-base font-bold text-[#0F172A]">
                    <MapPin
                      className="w-[18px] h-[18px] shrink-0 text-[#047857]"
                      strokeWidth={2.2}
                      aria-hidden="true"
                    />
                    <span>{zone.name}</span>
                  </span>
                  <span className="mt-1 block text-[15px] leading-snug text-[#334155]">
                    {zone.travelNote}
                  </span>
                </AppLink>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="dudas-heading" className="bg-white">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-14 md:py-24 flex flex-wrap items-start gap-x-16 gap-y-10">
          <div className="flex-[1_1_280px] min-w-0">
            <SectionHeader label="Respuestas claras" id="dudas-heading" title="Dudas frecuentes" />
            <TextLink route={{ page: 'home' }} onNavigate={onNavigate} className="mt-4">
              Volver al inicio
            </TextLink>
          </div>
          <div className="flex-[2_1_520px] min-w-0 flex flex-col gap-3">
            {filteredFaqs.map((faq) => (
              <div key={faq.id} className="rounded-[18px] bg-[#F1F5F9] px-6 py-5">
                <h3 className="text-lg leading-snug font-bold">{faq.question}</h3>
                <p className="mt-2 text-base leading-relaxed text-[#334155]">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
