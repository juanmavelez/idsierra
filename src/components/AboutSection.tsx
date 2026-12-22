import { ArrowRight, ExternalLink, ShieldCheck } from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteData';
import type { AppRoute } from '../types/site';
import { AppLink } from './AppLink';
import { WorkshopProtocolCard } from './TechnicalVisuals';

interface AboutSectionProps {
  onNavigate?: (route: AppRoute) => void;
}

const WORKFLOW_STEPS = [
  {
    number: '01.',
    title: 'Escuchamos el problema y te orientamos',
    description:
      'Llámanos o escríbenos por WhatsApp al 616 99 17 41. Valoramos si conviene resolverlo en el acto por soporte remoto con Splashtop SOS o acudir a tu domicilio u oficina.',
  },
  {
    number: '02.',
    title: 'Diagnóstico e intervención transparente',
    description:
      'Nos desplazamos sin coste dentro de nuestra zona habitual en Galapagar y la Sierra. Antes de sustituir componentes te presentamos presupuesto claro.',
  },
  {
    number: '03.',
    title: 'Equipo probado y acompañamiento continuo',
    description:
      'Dejamos la red, los datos y los equipos funcionando y verificados delante de ti, con opción de iguala de mantenimiento para empresas y soporte 7 días.',
  },
];

export function AboutSection({ onNavigate }: AboutSectionProps) {
  return (
    <section
      id="nosotros"
      aria-labelledby="nosotros-heading"
      className="py-16 md:py-20 bg-white border-t border-[#E2E8F0]"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase text-[#047857]">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>Cómo trabajamos</span>
            </div>
            <h2
              id="nosotros-heading"
              className="mt-2 text-3xl md:text-4xl font-semibold tracking-tight text-[#0F172A]"
            >
              Más de 20 años dando servicio informático en la Sierra de Madrid
            </h2>
            <p className="mt-3.5 text-base text-[#475569] leading-relaxed max-w-[60ch]">
              En {BUSINESS_INFO.brandFullName} ({BUSINESS_INFO.name}) trabajamos con cercanía y
              trato directo para particulares, autónomos y empresas de Galapagar y toda la Sierra
              Noroeste de Madrid. Sin centralitas ni desplazamientos facturados aparte.
            </p>

            {/* Open editorial list without card-in-card borders */}
            <ol className="mt-8 border-y border-[#E2E8F0] divide-y divide-[#E2E8F0]">
              {WORKFLOW_STEPS.map((step) => (
                <li key={step.number} className="py-5 flex gap-4">
                  <span className="font-mono text-sm font-bold text-[#2563EB] tabular-nums shrink-0 pt-0.5">
                    {step.number}
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-[#0F172A]">{step.title}</h3>
                    <p className="mt-1.5 text-[15px] text-[#475569] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-6 flex flex-wrap items-center gap-5">
              {onNavigate && (
                <AppLink
                  route={{ page: 'about' }}
                  onNavigate={onNavigate}
                  className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#2563EB] hover:text-[#1D4ED8] transition-colors"
                >
                  <span>Conocer más sobre ID Sierra</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </AppLink>
              )}
              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#334155] hover:text-[#047857] hover:underline underline-offset-4 transition-colors"
              >
                <span>Ver reseñas y ficha en Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <WorkshopProtocolCard />
          </div>
        </div>

        {/* Anonymized Local Case Studies (Photo-Free, Zero PII) */}
        <div className="mt-12 pt-10 border-t border-[#E2E8F0]">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-6">
            <h3 className="text-lg font-semibold text-[#0F172A]">
              Intervenciones habituales resueltas en la comarca
            </h3>
            <span className="text-xs font-mono uppercase tracking-wider text-[#64748B]">
              Casos reales resumidos · Sin datos de clientes
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <article className="p-5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-2">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-[#047857]">La Navata · Galapagar</span>
                <span className="font-mono text-[#64748B]">Hogar · 24 h</span>
              </div>
              <h4 className="text-base font-semibold text-[#0F172A]">
                Portátil con disco mecánico lento → SSD NVMe
              </h4>
              <p className="text-sm text-[#475569] leading-relaxed">
                Clonación íntegra manteniendo fotografías, correo y certificado digital FNMT. Tiempo
                de arranque reducido de más de 2 minutos a 14 segundos.
              </p>
            </article>

            <article className="p-5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-2">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-[#2563EB]">Los Peñascales · Torrelodones</span>
                <span className="font-mono text-[#64748B]">Teletrabajo · 1 jornada</span>
              </div>
              <h4 className="text-base font-semibold text-[#0F172A]">
                Chalet de 3 plantas sin Wi-Fi estable en despacho
              </h4>
              <p className="text-sm text-[#475569] leading-relaxed">
                Tendido de cable Ethernet Cat6 entre plantas y puntos de acceso cableados para
                videollamadas estables sin depender de repetidores enchufables.
              </p>
            </article>

            <article className="p-5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-2">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-[#047857]">Polígono P-29 · Villalba</span>
                <span className="font-mono text-[#64748B]">Pyme 8 puestos</span>
              </div>
              <h4 className="text-base font-semibold text-[#0F172A]">
                Iguala IT + Backup 3-2-1 contra ransomware
              </h4>
              <p className="text-sm text-[#475569] leading-relaxed">
                Configuración de NAS local más copia cifrada externa y prueba periódica de
                restauración, acompañada de asistencia remota en el día.
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
