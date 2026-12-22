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
      'Diagnosticamos primero la avería real y te confirmamos con honestidad si compensa reparar, ampliar (SSD o RAM) o renovar el ordenador antes de cambiar piezas.',
  },
  {
    icon: Wrench,
    tone: 'bg-[#ECFDF5] text-[#047857]',
    title: 'Tus archivos y privacidad a salvo',
    description:
      'Respaldamos o clonamos tus documentos, fotos, correos y certificados digitales antes de intervenir el almacenamiento o reinstalar el sistema.',
  },
  {
    icon: Phone,
    tone: 'bg-[#E0F2FE] text-[#0369A1]',
    title: 'Trato directo con quien repara',
    description:
      'Sin centralitas ni tickets impersonales: hablas por teléfono, WhatsApp o en persona directamente con el técnico que revisa tu equipo o red.',
  },
];

const WORK_MODES = [
  {
    icon: Home,
    title: 'En tu domicilio u oficina (0 € desplazamiento local)',
    description:
      'Nos desplazamos sin coste adicional en Galapagar y municipios cercanos de la Sierra para reparar equipos, configurar impresoras o mejorar el Wi-Fi en casa y negocio.',
  },
  {
    icon: MapPin,
    title: 'En nuestra base de Galapagar (con cita previa)',
    description:
      'Contamos con banco de taller para averías de placa base, fuentes, limpieza térmica interna, recuperación lógica de discos, equipos reacondicionados y montaje a medida.',
  },
  {
    icon: Laptop,
    title: 'Asistencia remota segura con Splashtop SOS',
    description:
      'Para errores de Windows, correo, copias de seguridad o lentitud de software, conectamos en minutos con tu autorización mediante código temporal de 9 dígitos.',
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
        lead={`En ${BUSINESS_INFO.brandFullName} (${BUSINESS_INFO.name}) ayudamos a particulares, autónomos y pymes de Galapagar y toda la Sierra a resolver averías informáticas de forma clara, rápida y sin intermediarios ni centralitas.`}
        secondaryLead="Sabemos que cuando tu portátil no arranca o falla la red de la oficina necesitas una respuesta honesta y práctica, no discursos técnicos ni sorpresas en la factura."
        actions={
          <>
            <AppLink
              route={{ page: 'contacto' }}
              onNavigate={onNavigate}
              className={buttonClass({ kind: 'primary', size: 'lg' })}
            >
              <span>Reparar mi equipo</span>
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
            title="Qué puedes esperar al dejarnos tu equipo"
            lead="Cada reparación e iguala de mantenimiento sigue tres reglas sencillas para que tengas tranquilidad desde la primera llamada."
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
              title="Tres formas de resolver tu incidencia"
              lead="Elegimos contigo la vía más rápida y económica según se trate de un fallo físico, una red Wi-Fi o un error de software."
            />
            <div className="mt-8">
              <div className="text-[17px] font-bold">Cobertura principal</div>
              <p className="mt-1.5 text-base leading-relaxed text-[#334155]">
                Galapagar, El Escorial, San Lorenzo, Collado Villalba, Torrelodones, Las Rozas,
                Majadahonda, Moralzarzal, Colmenar Viejo, Tres Cantos y eje norte de Madrid.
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
                  Atención a particulares y teletrabajo
                </h3>
              </div>
              <ul className="flex flex-col gap-2.5 text-base leading-snug">
                <li className="flex gap-2.5">
                  <Check
                    className="w-5 h-5 shrink-0 mt-0.5 text-[#047857]"
                    strokeWidth={2.6}
                    aria-hidden="true"
                  />
                  <span>Cambio a SSD, limpieza térmica, virus y puesta a punto sin borrar tus datos</span>
                </li>
                <li className="flex gap-2.5">
                  <Check
                    className="w-5 h-5 shrink-0 mt-0.5 text-[#047857]"
                    strokeWidth={2.6}
                    aria-hidden="true"
                  />
                  <span>Equipos nuevos o reacondicionados entregados listos con tus archivos</span>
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
                  Mantenimiento IT para empresas y pymes
                </h3>
              </div>
              <ul className="flex flex-col gap-2.5 text-base leading-snug text-[#F1F5F9]">
                <li className="flex gap-2.5">
                  <Check
                    className="w-5 h-5 shrink-0 mt-0.5 text-[#6EE7B7]"
                    strokeWidth={2.6}
                    aria-hidden="true"
                  />
                  <span>Igualas a medida, disponibilidad los 7 días y soporte remoto inmediato</span>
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
                  <span>Ver soluciones para empresas</span>
                  <ForwardArrow />
                </AppLink>
              </div>
            </article>
          </div>
          <div className="mt-6">
            <TextLink route={{ page: 'home' }} onNavigate={onNavigate}>
              Volver a portada
            </TextLink>
          </div>
        </div>
      </section>
    </>
  );
}
