import { ArrowRight, ShieldCheck } from 'lucide-react';
import { ABOUT_IMAGE, BUSINESS_INFO } from '../data/siteData';
import type { AppRoute } from '../types/site';
import { AppLink } from './AppLink';
import { ResilientImage } from './ResilientImage';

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
      className="py-20 md:py-24 bg-[#F4F7FC]"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase bg-white text-[#4338CA] border border-[#DDE5F4]">
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Cómo trabajamos</span>
              </div>
              <h2
                id="nosotros-heading"
                className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight text-slate-900"
              >
                Más de 20 años dando servicio informático en la Sierra de Madrid
              </h2>
              <p className="mt-4 text-base text-slate-600 leading-relaxed max-w-[60ch]">
                En {BUSINESS_INFO.brandFullName} ({BUSINESS_INFO.name}) trabajamos con cercanía y
                trato directo para particulares, autónomos y empresas de Galapagar y toda la Sierra
                Noroeste de Madrid. Sin centralitas ni desplazamientos facturados aparte.
              </p>

              <ol className="mt-8 bg-white border border-[#DDE5F4] rounded-xl px-5 divide-y divide-[#E8EEF9]">
                {WORKFLOW_STEPS.map((step) => (
                  <li key={step.number} className="py-5 flex gap-4">
                    <span className="font-mono text-sm font-semibold text-[#4338CA] tabular-nums shrink-0 pt-0.5">
                      {step.number}
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-slate-900">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-[15px] text-slate-600 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>

              {onNavigate && (
                <AppLink
                  route={{ page: 'about' }}
                  onNavigate={onNavigate}
                  className="mt-6 inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#4338CA] hover:text-[#3730A3] transition-colors"
                >
                  <span>Conocer más sobre ID Sierra</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </AppLink>
              )}
            </div>
          </div>

          <div className="lg:col-span-6 min-h-[320px] rounded-xl overflow-hidden border border-[#DDE5F4] bg-white shadow-sm">
            <ResilientImage
              src={ABOUT_IMAGE.src}
              alt={ABOUT_IMAGE.alt}
              fallbackLabel="Atención directa de ID Sierra a empresas y particulares"
              loading="lazy"
              width={ABOUT_IMAGE.width}
              height={ABOUT_IMAGE.height}
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
