import { BUSINESS_INFO, PROOF_METRICS } from '../data/siteData';
import type { AppRoute, ServiceItem } from '../types/site';
import { buttonClass, ForwardArrow, PhoneLine, WhatsAppButton } from './Button';
import { AppLink } from './AppLink';
import { HomeTriageCard } from './HomeTriageCard';
import { RidgeEdge } from './RidgeEdge';

interface HomeHeroProps {
  onNavigate: (route: AppRoute, sectionId?: string) => void;
  onRequestService: (service: ServiceItem, clientType?: 'Particular' | 'Empresa') => void;
}

function metricClass(index: number): string {
  const mobile = index % 2 === 1 ? 'border-l-2 border-white/30 pl-5' : 'pr-4';
  const desktop = index === 0 ? 'lg:pl-0 lg:pr-6' : 'lg:border-l-2 lg:border-white/30 lg:pl-6 lg:pr-6';
  return `${mobile} ${desktop}`;
}

export function HomeHero({ onNavigate, onRequestService }: HomeHeroProps) {
  return (
    <>
      <section aria-labelledby="hero-heading" className="bg-[#0F172A] text-white">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 pt-10 md:pt-[72px] pb-6 md:pb-10 flex flex-wrap items-center gap-x-12 gap-y-10">
          <div className="flex-[1_1_520px] min-w-0">
            <div className="flex items-center gap-2.5 text-base font-semibold text-[#6EE7B7]">
              <span aria-hidden="true" className="w-2.5 h-2.5 rounded-[3px] bg-[#10B981]" />
              Galapagar y Sierra de Madrid · desde 2004
            </div>
            <h1
              id="hero-heading"
              className="mt-5 text-[clamp(34px,4.6vw,62px)] leading-[1.04] tracking-[-0.03em] font-extrabold"
            >
              Reparación de ordenadores y soporte técnico{' '}
              <span className="text-[#7DD3FC]">en la Sierra y Madrid</span>
            </h1>
            <p className="mt-5 max-w-[54ch] text-lg md:text-[19px] leading-relaxed text-[#CBD5E1]">
              En {BUSINESS_INFO.brandFullName} ({BUSINESS_INFO.name}) reparamos tu portátil o PC,
              ampliamos a SSD sin borrar tus datos, estabilizamos redes Wi-Fi y llevamos el
              mantenimiento IT de empresas. Trato directo sin centralitas.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <AppLink
                route={{ page: 'contacto' }}
                onNavigate={onNavigate}
                className={buttonClass({ kind: 'primary', size: 'lg' })}
              >
                <span>Solicitar diagnóstico</span>
                <ForwardArrow />
              </AppLink>
              <WhatsAppButton onDark />
            </div>
            <div className="mt-5">
              <PhoneLine onDark />
            </div>
          </div>

          <div className="flex-[1_1_420px] max-w-[520px] min-w-0">
            <HomeTriageCard onNavigate={onNavigate} onRequestService={onRequestService} />
          </div>
        </div>
        <RidgeEdge variant="hero" />
      </section>

      <section aria-label="Datos clave" className="bg-[#2563EB] text-white">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 pt-5 pb-10 md:pb-11 grid grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1.7fr] gap-y-8">
          {PROOF_METRICS.map((metric, index) => (
            <div key={metric.label} className={metricClass(index)}>
              <div className="font-display text-[28px] md:text-[34px] font-extrabold tracking-[-0.03em] leading-[1.05]">
                {metric.value}
              </div>
              <div className="mt-2 text-base leading-snug">{metric.label}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
