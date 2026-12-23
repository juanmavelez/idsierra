import { Building2, Check, Home, Laptop, MapPin, Phone, ShieldCheck, Wrench } from 'lucide-react';
import { SERVICE_ZONES } from '../data/locationsData';
import { BUSINESS_INFO, PROOF_METRICS } from '../data/siteData';
import type { AppRoute } from '../types/site';
import { AppLink } from './AppLink';
import { buttonClass, ForwardArrow, TextLink, WhatsAppButton } from './Button';
import { FactsCard, PageHeader } from './PageHeader';
import { SectionHeader } from './SectionHeader';

interface AboutPageViewProps {
  onNavigate: (route: AppRoute, sectionId?: string) => void;
}

const COMMITMENTS = [
  {
    icon: ShieldCheck,
    tone: 'bg-[#EFF6FF] text-[#1D4ED8]',
    title: 'Presupuesto claro antes de reparar',
    description:
      'Primero vemos qué falla de verdad. Antes de cambiar ninguna pieza te decimos con franqueza si compensa reparar, ampliar (SSD o memoria) o comprar otro ordenador.',
  },
  {
    icon: Wrench,
    tone: 'bg-[#ECFDF5] text-[#047857]',
    title: 'Tus archivos y tu privacidad, a salvo',
    description:
      'Copiamos o clonamos tus documentos, fotos, correos y certificados digitales antes de tocar el disco o reinstalar el sistema.',
  },
  {
    icon: Phone,
    tone: 'bg-[#E0F2FE] text-[#0369A1]',
    title: 'Trato directo con quien repara',
    description:
      'Sin centralitas ni intermediarios: hablas por teléfono, por WhatsApp o en persona con el técnico que revisa tu ordenador o tu red.',
  },
];

const WORK_MODES = [
  {
    icon: Home,
    title: 'En tu casa u oficina (0 € de desplazamiento en la zona)',
    description:
      'Vamos sin cobrar el desplazamiento en Galapagar y pueblos cercanos de la Sierra para reparar ordenadores, configurar impresoras o mejorar el Wi-Fi de tu casa o negocio.',
  },
  {
    icon: MapPin,
    title: 'En nuestro taller de Galapagar (con cita previa)',
    description:
      'En nuestro taller reparamos placas base y fuentes, limpiamos el interior de los equipos, recuperamos datos de discos, preparamos ordenadores reacondicionados y montamos PC a medida.',
  },
  {
    icon: Laptop,
    title: 'Asistencia remota segura con Splashtop SOS',
    description:
      'Para errores de Windows, correo, copias de seguridad o lentitud, nos conectamos en minutos con tu permiso y un código temporal de 9 dígitos.',
  },
];

export function AboutPageView({ onNavigate }: AboutPageViewProps) {
  const featuredZones = SERVICE_ZONES.slice(0, 4);

  return (
    <>
      <PageHeader
        crumbs={[{ label: 'Inicio', route: { page: 'home' } }, { label: 'Sobre nosotros' }]}
        onNavigate={onNavigate}
        icon={MapPin}
        tileClass="bg-[#047857]"
        accent="green"
        label={`${BUSINESS_INFO.address} · ${BUSINESS_INFO.cityLine} · Cita previa`}
        title="Más de 20 años reparando ordenadores en la Sierra de Madrid"
        lead={`En ${BUSINESS_INFO.brandFullName} (${BUSINESS_INFO.name}) vamos a casas, despachos y negocios de Galapagar y toda la Sierra a arreglar ordenadores, redes y averías informáticas. Hablas directamente con el técnico, sin centralitas.`}
        secondaryLead="Cuando tu portátil no arranca o falla la red de la oficina, necesitas una respuesta clara y práctica, sin palabrería técnica ni sorpresas en la factura."
        actions={
          <>
            <AppLink
              route={{ page: 'contacto' }}
              onNavigate={onNavigate}
              className={buttonClass({ kind: 'primary', size: 'lg' })}
            >
              <span>Pedir visita a domicilio</span>
              <ForwardArrow />
            </AppLink>
            <WhatsAppButton />
          </>
        }
        phoneLine
        aside={
          <FactsCard
            facts={PROOF_METRICS.map((metric, index) => ({
              term: metric.label,
              value: metric.value,
              emphasis: index === 0 ? 'accent' : 'large',
            }))}
          />
        }
      />

      <section aria-labelledby="esperar-heading" className="bg-white">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 pt-8 md:pt-12 pb-14 md:pb-24">
          <SectionHeader
            className="mb-10"
            label="Nuestro compromiso"
            id="esperar-heading"
            title="Qué puedes esperar de nosotros"
            lead="En cada reparación y en cada plan de mantenimiento seguimos tres reglas sencillas, para que estés tranquilo desde la primera llamada."
          />
          <div className="flex flex-wrap gap-6">
            {COMMITMENTS.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="flex-[1_1_300px] min-w-0 rounded-3xl bg-[#F1F5F9] p-8"
                >
                  <span
                    aria-hidden="true"
                    className={`inline-flex items-center justify-center w-12 h-12 rounded-[14px] ${item.tone}`}
                  >
                    <Icon className="w-6 h-6" strokeWidth={2} />
                  </span>
                  <h3 className="mt-4 text-[22px] leading-tight tracking-[-0.015em] font-bold">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-base leading-relaxed text-[#334155]">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section aria-labelledby="formas-heading" className="bg-[#EFF6FF]">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-14 md:py-24 flex flex-wrap items-start gap-x-16 gap-y-12">
          <div className="flex-[1_1_380px] min-w-0">
            <SectionHeader
              label="Cómo trabajamos"
              id="formas-heading"
              title="Tres formas de resolver tu problema"
              lead="Elegimos contigo la forma más rápida y barata, según sea una avería física, un problema de Wi-Fi o un error de software."
            />
            <div className="mt-8">
              <div className="text-[17px] font-bold">A dónde vamos</div>
              <p className="mt-1.5 text-base leading-relaxed text-[#334155]">
                Galapagar, El Escorial, San Lorenzo, Collado Villalba, Torrelodones, Las Rozas,
                Majadahonda, Moralzarzal, Colmenar Viejo, Tres Cantos y zona norte de Madrid.
              </p>
              <ul className="mt-2 flex flex-wrap gap-x-6">
                {featuredZones.map((zone) => (
                  <li key={zone.slug}>
                    <AppLink
                      route={{ page: 'zone', slug: zone.slug }}
                      onNavigate={onNavigate}
                      className="inline-flex items-center min-h-11 text-base font-bold text-[#1D4ED8] hover:text-[#1E40AF] underline underline-offset-4 transition-colors"
                    >
                      {zone.name}
                    </AppLink>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <ol className="flex-[1.3_1_440px] min-w-0 m-0 p-0 list-none flex flex-col">
            {WORK_MODES.map((mode, index) => {
              const Icon = mode.icon;
              const last = index === WORK_MODES.length - 1;
              return (
                <li key={mode.title} className="flex gap-5">
                  <div aria-hidden="true" className="flex flex-col items-center shrink-0">
                    <span
                      className={`inline-flex items-center justify-center w-[52px] h-[52px] rounded-full text-white font-display text-[22px] font-extrabold ${
                        last ? 'bg-[#047857]' : 'bg-[#2563EB]'
                      }`}
                    >
                      {index + 1}
                    </span>
                    {!last && <span className="flex-1 w-1 min-h-7 bg-[#BFDBFE]" />}
                  </div>
                  <div className={last ? '' : 'pb-9'}>
                    <h3 className="pt-1 flex items-center gap-2.5 text-xl leading-snug font-bold">
                      <Icon className="w-5 h-5 shrink-0 text-[#047857]" aria-hidden="true" />
                      <span>{mode.title}</span>
                    </h3>
                    <p className="mt-2 text-base leading-relaxed text-[#334155]">
                      {mode.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section aria-labelledby="perfiles-heading" className="bg-white">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-14 md:py-24">
          <h2 id="perfiles-heading" className="sr-only">
            Atención por tipo de cliente
          </h2>
          <div className="flex flex-wrap gap-6">
            <article className="flex-[1_1_440px] min-w-0 flex flex-col gap-4 rounded-[28px] bg-[#ECFDF5] p-7 md:p-10">
              <div className="flex items-center gap-3.5">
                <span
                  aria-hidden="true"
                  className="inline-flex items-center justify-center w-[52px] h-[52px] rounded-[14px] bg-[#047857] text-white shrink-0"
                >
                  <Home className="w-[26px] h-[26px]" strokeWidth={2} />
                </span>
                <h3 className="text-xl font-bold text-[#065F46]">
                  Para tu casa y el teletrabajo
                </h3>
              </div>
              <ul className="flex flex-col gap-2.5 text-base leading-snug">
                <li className="flex gap-2.5">
                  <Check
                    className="w-5 h-5 shrink-0 mt-0.5 text-[#047857]"
                    strokeWidth={2.6}
                    aria-hidden="true"
                  />
                  <span>Cambio a SSD, limpieza interna, virus y puesta a punto sin borrar tus datos</span>
                </li>
                <li className="flex gap-2.5">
                  <Check
                    className="w-5 h-5 shrink-0 mt-0.5 text-[#047857]"
                    strokeWidth={2.6}
                    aria-hidden="true"
                  />
                  <span>Ordenadores nuevos o reacondicionados, entregados listos y con tus archivos</span>
                </li>
              </ul>
              <div className="mt-auto pt-3">
                <AppLink
                  route={{ page: 'particulares' }}
                  onNavigate={onNavigate}
                  className={buttonClass({ kind: 'nav', size: 'lg' })}
                >
                  <span>Ver servicios para particulares</span>
                  <ForwardArrow />
                </AppLink>
              </div>
            </article>

            <article className="flex-[1_1_440px] min-w-0 flex flex-col gap-4 rounded-[28px] bg-[#0F172A] p-7 md:p-10 text-white">
              <div className="flex items-center gap-3.5">
                <span
                  aria-hidden="true"
                  className="inline-flex items-center justify-center w-[52px] h-[52px] rounded-[14px] bg-[#2563EB] text-white shrink-0"
                >
                  <Building2 className="w-[26px] h-[26px]" strokeWidth={2} />
                </span>
                <h3 className="text-xl font-bold text-[#7DD3FC]">
                  Mantenimiento informático para empresas y pymes
                </h3>
              </div>
              <ul className="flex flex-col gap-2.5 text-base leading-snug text-[#F1F5F9]">
                <li className="flex gap-2.5">
                  <Check
                    className="w-5 h-5 shrink-0 mt-0.5 text-[#6EE7B7]"
                    strokeWidth={2.6}
                    aria-hidden="true"
                  />
                  <span>Planes a medida, atención los 7 días y soporte remoto al momento</span>
                </li>
                <li className="flex gap-2.5">
                  <Check
                    className="w-5 h-5 shrink-0 mt-0.5 text-[#6EE7B7]"
                    strokeWidth={2.6}
                    aria-hidden="true"
                  />
                  <span>Redes, cableado estructurado, VPN y copias de seguridad 3-2-1</span>
                </li>
              </ul>
              <div className="mt-auto pt-3">
                <AppLink
                  route={{ page: 'empresas' }}
                  onNavigate={onNavigate}
                  className={buttonClass({ kind: 'nav', size: 'lg', onDark: true })}
                >
                  <span>Ver servicios para empresas</span>
                  <ForwardArrow />
                </AppLink>
              </div>
            </article>
          </div>
          <div className="mt-6">
            <TextLink route={{ page: 'home' }} onNavigate={onNavigate}>
              Volver al inicio
            </TextLink>
          </div>
        </div>
      </section>
    </>
  );
}
