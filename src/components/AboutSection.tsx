import { BUSINESS_INFO } from '../data/siteData';
import type { AppRoute } from '../types/site';
import { ExternalTextLink, TextLink } from './Button';
import { SectionHeader } from './SectionHeader';
import { CommitmentsPanel } from './TechnicalVisuals';

interface AboutSectionProps {
  onNavigate: (route: AppRoute, sectionId?: string) => void;
}

const WORKFLOW_STEPS = [
  {
    title: 'Escuchamos el problema y te orientamos',
    description: `Llámanos o escríbenos por WhatsApp al ${BUSINESS_INFO.phoneDisplay}. Valoramos si conviene resolverlo en el acto por soporte remoto con Splashtop SOS o acudir a tu domicilio u oficina.`,
  },
  {
    title: 'Diagnóstico e intervención transparente',
    description:
      'Nos desplazamos sin coste dentro de nuestra zona habitual en Galapagar y la Sierra. Antes de sustituir componentes te presentamos presupuesto claro.',
  },
  {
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
      className="bg-[#EFF6FF]"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-14 md:py-24">
        <SectionHeader
          className="mb-12"
          label="Cómo trabajamos"
          id="nosotros-heading"
          title="Más de 20 años dando servicio informático en la Sierra de Madrid"
          lead={`En ${BUSINESS_INFO.brandFullName} (${BUSINESS_INFO.name}) trabajamos con cercanía y trato directo para particulares, autónomos y empresas de Galapagar y toda la Sierra Noroeste de Madrid. Sin centralitas ni desplazamientos facturados aparte.`}
        />

        <ol className="m-0 p-0 list-none grid gap-8 lg:grid-cols-3">
          {WORKFLOW_STEPS.map((step, index) => {
            const last = index === WORKFLOW_STEPS.length - 1;
            return (
              <li key={step.title} className="min-w-0">
                <div aria-hidden="true" className="flex items-center gap-4">
                  <span
                    className={`inline-flex items-center justify-center w-[60px] h-[60px] rounded-full text-white font-display text-[26px] font-extrabold shrink-0 ${
                      last ? 'bg-[#047857]' : 'bg-[#2563EB]'
                    }`}
                  >
                    {index + 1}
                  </span>
                  {!last && <span className="flex-1 h-1 rounded-sm bg-[#BFDBFE] lg:-mr-4" />}
                </div>
                <h3 className="mt-5 text-[22px] leading-tight tracking-[-0.015em] font-bold text-balance">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-base leading-relaxed text-[#334155]">{step.description}</p>
              </li>
            );
          })}
        </ol>

        <div className="mt-12">
          <CommitmentsPanel />
        </div>

        <div className="mt-7 flex flex-wrap gap-x-8 gap-y-1">
          <TextLink route={{ page: 'about' }} onNavigate={onNavigate}>
            Conocer más sobre ID Sierra
          </TextLink>
          <ExternalTextLink href={BUSINESS_INFO.googleMapsUrl}>
            Ver reseñas y ficha en Google Maps
          </ExternalTextLink>
        </div>
      </div>
    </section>
  );
}
