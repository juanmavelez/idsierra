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
    title: 'Nos cuentas qué pasa',
    description: `Llámanos o escríbenos por WhatsApp al ${BUSINESS_INFO.phoneDisplay}. Te decimos si se puede arreglar en el momento por remoto o si es mejor ir a tu casa u oficina.`,
  },
  {
    title: 'Vamos, lo miramos y te damos precio',
    description:
      'No cobramos el desplazamiento en Galapagar y nuestra zona habitual de la Sierra. Antes de cambiar ninguna pieza te damos un presupuesto claro.',
  },
  {
    title: 'Lo dejamos funcionando delante de ti',
    description:
      'Probamos contigo el equipo, la red y los datos antes de irnos. Las empresas pueden seguir con un plan de mantenimiento y soporte los 7 días.',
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
          title="Más de 20 años arreglando ordenadores en la Sierra de Madrid"
          lead={`En ${BUSINESS_INFO.brandFullName} (${BUSINESS_INFO.name}) atendemos a particulares, autónomos y empresas de Galapagar y toda la Sierra Noroeste de Madrid. Hablas con el técnico, sin centralitas, y no cobramos el desplazamiento aparte.`}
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
            Más sobre ID Sierra
          </TextLink>
          <ExternalTextLink href={BUSINESS_INFO.googleMapsUrl}>
            Ver reseñas en Google Maps
          </ExternalTextLink>
        </div>
      </div>
    </section>
  );
}
