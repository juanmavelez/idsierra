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
      {/* 69px is the sticky header, so the hero ends at the bottom of the first screen. */}
      <section
        aria-labelledby="hero-heading"
        className="bg-[#0F172A] text-white flex flex-col lg:min-h-[min(calc(100svh-69px),860px)]"
      >
        <div className="flex-1 w-full max-w-[1200px] mx-auto px-5 md:px-8 pt-8 pb-6 lg:py-[clamp(12px,2.5vh,56px)] grid items-center gap-8 lg:grid-cols-2 xl:gap-x-12 xl:grid-cols-[1.1fr_1fr]">
          <div className="min-w-0">
            <div className="flex items-center gap-2.5 text-base font-semibold text-[#6EE7B7]">
              <span aria-hidden="true" className="w-2.5 h-2.5 rounded-[3px] bg-[#10B981]" />
              Galapagar y Sierra de Madrid · desde 2004
            </div>
            <h1
              id="hero-heading"
              className="mt-4 text-[clamp(34px,min(4.4vw,7.4vh),60px)] leading-[1.04] tracking-[-0.03em] font-extrabold text-balance"
            >
              Informático a&nbsp;domicilio{' '}
              <span className="block text-[#7DD3FC]">en Galapagar y la Sierra de Madrid</span>
            </h1>
            <p className="mt-4 max-w-[58ch] text-base md:text-[17px] leading-[1.6] text-[#CBD5E1]">
              En {BUSINESS_INFO.brandFullName} ({BUSINESS_INFO.name}) vamos a tu casa u oficina sin
              cobrar el desplazamiento. Reparamos ordenadores y
              portátiles, arreglamos el Wi-Fi y llevamos el mantenimiento informático de empresas.
              Hablas siempre con el técnico.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5">
              <AppLink
                route={{ page: 'contacto' }}
                onNavigate={onNavigate}
                className={`${buttonClass({ kind: 'primary', size: 'lg' })} w-full sm:w-auto`}
              >
                <span>Pedir visita a domicilio</span>
                <ForwardArrow />
              </AppLink>
              <WhatsAppButton onDark className="w-full sm:w-auto" />
            </div>
            <div className="mt-4 lg:hidden">
              <PhoneLine onDark />
            </div>
          </div>

          <div className="min-w-0 w-full max-w-[560px]">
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
