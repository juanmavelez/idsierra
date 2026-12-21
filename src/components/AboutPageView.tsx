import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  Home,
  Laptop,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { SERVICE_ZONES } from '../data/locationsData';
import { ABOUT_IMAGE, BUSINESS_INFO } from '../data/siteData';
import type { AppRoute } from '../types/site';
import { ResilientImage } from './ResilientImage';

interface AboutPageViewProps {
  onNavigate: (route: AppRoute) => void;
}

const COMMITMENTS = [
  {
    icon: ShieldCheck,
    title: 'Presupuesto claro antes de reparar',
    description:
      'Diagnosticamos primero la avería real y te confirmamos con honestidad si compensa reparar, ampliar (SSD o RAM) o renovar el ordenador antes de cambiar piezas.',
  },
  {
    icon: Wrench,
    title: 'Tus archivos y privacidad a salvo',
    description:
      'Respaldamos o clonamos tus documentos, fotos, correos y certificados digitales antes de intervenir el almacenamiento o reinstalar el sistema.',
  },
  {
    icon: Phone,
    title: 'Trato directo con quien repara',
    description:
      'Sin centralitas ni tickets impersonales: hablas por teléfono, WhatsApp o en persona directamente con el técnico que revisa tu equipo o red.',
  },
];

const WORK_MODES = [
  {
    number: '01.',
    icon: Home,
    title: 'En tu domicilio u oficina (0 € desplazamiento local)',
    description:
      'Nos desplazamos sin coste adicional en Galapagar y municipios cercanos de la Sierra para reparar equipos, configurar impresoras o mejorar el Wi-Fi en casa y negocio.',
  },
  {
    number: '02.',
    icon: MapPin,
    title: 'En nuestra base de Galapagar (Calle Ónice, 24, Bajo)',
    description:
      'Contamos con banco de taller para averías de placa base, fuentes, limpieza térmica interna, recuperación lógica de discos, equipos reacondicionados y montaje a medida.',
  },
  {
    number: '03.',
    icon: Laptop,
    title: 'Asistencia remota segura con Splashtop SOS',
    description:
      'Para errores de Windows, correo, copias de seguridad o lentitud de software, conectamos en minutos con tu autorización mediante código temporal de 9 dígitos.',
  },
];

export function AboutPageView({ onNavigate }: AboutPageViewProps) {
  const featuredZones = SERVICE_ZONES.slice(0, 4);

  return (
    <div className="bg-[#F4F7FC]">
      {/* Breadcrumb & Unified Deep Indigo Hero */}
      <section className="bg-gradient-to-br from-[#1E1B4B] via-[#252262] to-[#17153B] text-white">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-12 md:py-16">
          <nav
            aria-label="Migas de pan"
            className="text-sm text-indigo-200/80 mb-6 flex items-center gap-2"
          >
            <button
              type="button"
              onClick={() => onNavigate({ page: 'home' })}
              className="hover:text-white hover:underline underline-offset-4 cursor-pointer"
            >
              Inicio
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-white font-medium">Sobre nosotros</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <p className="inline-flex items-center px-3 py-1 rounded-full text-xs sm:text-sm font-semibold bg-white/10 text-indigo-100 border border-white/15">
                {BUSINESS_INFO.address} · {BUSINESS_INFO.cityLine}
              </p>
              <h1 className="mt-4 text-[clamp(2rem,3.6vw,3rem)] font-bold tracking-tight text-white leading-[1.1]">
                Más de 20 años reparando ordenadores en la Sierra de Madrid
              </h1>
              <p className="mt-4 text-base md:text-lg text-indigo-100/90 leading-relaxed max-w-[56ch]">
                En {BUSINESS_INFO.name} ayudamos a particulares, autónomos y pymes de Galapagar y
                toda la Sierra a resolver averías informáticas de forma clara, rápida y sin
                intermediarios ni centralitas.
              </p>
              <p className="mt-3 text-[15px] text-indigo-100/80 leading-relaxed max-w-[56ch]">
                Sabemos que cuando tu portátil no arranca o falla la red de la oficina necesitas
                una respuesta honesta y práctica, no discursos técnicos ni sorpresas en la factura.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'contacto' })}
                  className="px-5 py-2.5 text-[15px] font-semibold text-[#0F172A] bg-[#38BDF8] hover:bg-[#7DD3FC] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Reparar mi equipo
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

            <div className="lg:col-span-6">
              <div className="rounded-xl overflow-hidden border border-white/15 bg-[#17153B] shadow-xl aspect-[4/3]">
                <ResilientImage
                  src={ABOUT_IMAGE.src}
                  alt={ABOUT_IMAGE.alt}
                  fallbackLabel="Taller y atención directa de ID Sierra en Galapagar"
                  loading="eager"
                  fetchPriority="high"
                  width={ABOUT_IMAGE.width}
                  height={ABOUT_IMAGE.height}
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <p className="mt-3 text-sm text-indigo-200/80">
                Base operativa en Galapagar con atención presencial en la Sierra Norte, Noroeste,
                eje A-6 / M-607 y soporte remoto en toda España.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Commitments (Color Blocks) */}
      <section className="py-16 md:py-20">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-slate-900">
              Qué puedes esperar al dejarnos tu equipo
            </h2>
            <p className="mt-2.5 text-base text-slate-600 leading-relaxed">
              Cada reparación e iguala de mantenimiento sigue tres reglas sencillas para que tengas
              tranquilidad desde la primera llamada.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {COMMITMENTS.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="p-6 md:p-7 bg-white border border-[#DDE5F4] rounded-xl space-y-3"
                >
                  <span className="inline-flex p-2 rounded-lg bg-[#EEF2FF] text-[#4338CA]">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-semibold text-slate-900 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-[15px] text-slate-600 leading-relaxed">{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3 Ways We Work */}
      <section className="py-16 md:py-20 bg-white border-y border-[#DDE5F4]">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-slate-900">
              Tres formas de resolver tu incidencia
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Elegimos contigo la vía más rápida y económica según se trate de un fallo físico, una
              red Wi-Fi o un error de software.
            </p>

            <div className="mt-6 p-5 bg-[#EEF2FF] border border-[#C7D2FE] rounded-xl space-y-2.5 text-sm text-slate-700">
              <div className="font-semibold text-slate-900">Cobertura principal</div>
              <p className="leading-relaxed">
                Galapagar, El Escorial, San Lorenzo, Collado Villalba, Torrelodones, Las Rozas,
                Majadahonda, Moralzarzal, Colmenar Viejo, Tres Cantos y eje norte de Madrid.
              </p>
              <div className="pt-2 flex flex-wrap gap-2">
                {featuredZones.map((zone) => (
                  <button
                    key={zone.slug}
                    type="button"
                    onClick={() => onNavigate({ page: 'zone', slug: zone.slug })}
                    className="px-2.5 py-1 text-xs font-medium text-[#312E81] bg-white border border-[#C7D2FE] hover:border-[#4338CA] hover:text-[#4338CA] rounded-md transition-colors cursor-pointer"
                  >
                    {zone.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <ol className="lg:col-span-7 bg-[#F4F7FC] border border-[#DDE5F4] rounded-xl px-5 divide-y divide-[#E8EEF9]">
            {WORK_MODES.map((mode) => {
              const Icon = mode.icon;
              return (
                <li key={mode.number} className="py-6 flex gap-4">
                  <span className="font-mono text-sm font-semibold text-[#4338CA] tabular-nums shrink-0 pt-0.5">
                    {mode.number}
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <Icon className="w-4 h-4 text-[#4338CA] shrink-0" aria-hidden="true" />
                      <h3 className="text-base font-semibold text-slate-900">{mode.title}</h3>
                    </div>
                    <p className="mt-2 text-[15px] text-slate-600 leading-relaxed">
                      {mode.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Audience Routing & Final Contact Prompt */}
      <section className="py-16 md:py-20">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 md:p-7 bg-white border border-[#DDE5F4] rounded-xl flex flex-col justify-between gap-5">
              <div>
                <div className="flex items-center gap-2 text-[15px] font-semibold text-slate-900">
                  <Home className="w-4 h-4 text-[#4338CA]" aria-hidden="true" />
                  <h2>Atención a particulares y teletrabajo</h2>
                </div>
                <ul className="mt-3 space-y-2 text-[15px] text-slate-600">
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#4338CA] mt-1 shrink-0" aria-hidden="true" />
                    <span>Cambio a SSD, limpieza térmica, virus y puesta a punto sin borrar tus datos</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#4338CA] mt-1 shrink-0" aria-hidden="true" />
                    <span>Equipos nuevos o reacondicionados entregados listos con tus archivos</span>
                  </li>
                </ul>
              </div>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'particulares' })}
                className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#4338CA] hover:text-[#3730A3] w-fit cursor-pointer"
              >
                <span>Ver servicios para particulares</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 md:p-7 bg-white border border-[#DDE5F4] rounded-xl flex flex-col justify-between gap-5">
              <div>
                <div className="flex items-center gap-2 text-[15px] font-semibold text-slate-900">
                  <Building2 className="w-4 h-4 text-[#4338CA]" aria-hidden="true" />
                  <h2>Mantenimiento IT para empresas y pymes</h2>
                </div>
                <ul className="mt-3 space-y-2 text-[15px] text-slate-700">
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#4338CA] mt-1 shrink-0" aria-hidden="true" />
                    <span>Igualas a medida, disponibilidad los 7 días y soporte remoto inmediato</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#4338CA] mt-1 shrink-0" aria-hidden="true" />
                    <span>Redes, cableado estructurado, VPN y copias de seguridad 3-2-1</span>
                  </li>
                </ul>
              </div>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'empresas' })}
                className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#4338CA] hover:text-[#3730A3] w-fit cursor-pointer"
              >
                <span>Ver soluciones para empresas</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'home' })}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Volver a portada</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate({ page: 'contacto' })}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-medium text-white bg-[#4338CA] hover:bg-[#3730A3] rounded-lg transition-colors cursor-pointer"
            >
              <span>Solicitar diagnóstico o presupuesto</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
