import { Building2, Check, Home, MapPin } from 'lucide-react';
import { SERVICE_ZONES } from '../data/locationsData';
import { BLOG_ARTICLES } from '../data/siteData';
import type { AppRoute, ServiceZone } from '../types/site';
import { getBlogTopicTextClass } from '../utils/categoryTheme';
import { AppLink } from './AppLink';
import { buttonClass, ForwardArrow, TextLink, WhatsAppButton } from './Button';
import { FaqItem } from './FaqItem';
import { FactsCard, PageHeader } from './PageHeader';
import { SectionHeader } from './SectionHeader';
import { ZoneCorridorVisual } from './TechnicalVisuals';

interface ZonePageViewProps {
  zone: ServiceZone;
  onNavigate: (route: AppRoute, sectionId?: string) => void;
  onRequestInZone: (zone: ServiceZone, clientType: 'Particular' | 'Empresa') => void;
}

export function ZonePageView({
  zone,
  onNavigate,
  onRequestInZone,
}: ZonePageViewProps) {
  const nearbyZones = zone.nearbyZoneSlugs
    .map((slug) => SERVICE_ZONES.find((z) => z.slug === slug))
    .filter((item): item is ServiceZone => Boolean(item));

  const relatedArticles = zone.relatedArticleSlugs
    .map((slug) => BLOG_ARTICLES.find((a) => a.slug === slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <>
      <PageHeader
        crumbs={[
          { label: 'Inicio', route: { page: 'home' } },
          { label: 'Zonas', route: { page: 'zones' } },
          { label: zone.name },
        ]}
        onNavigate={onNavigate}
        icon={MapPin}
        tileClass="bg-[#047857]"
        accent="green"
        label={
          <>
            {zone.region} · <span className="tabular-nums">CP {zone.postalCodes}</span>
          </>
        }
        title={zone.h1}
        lead={zone.localContext}
        actions={
          <>
            <button
              type="button"
              onClick={() => onRequestInZone(zone, 'Particular')}
              className={buttonClass({ kind: 'primary', size: 'lg' })}
            >
              <span>Pedir cita en {zone.name}</span>
              <ForwardArrow />
            </button>
            <WhatsAppButton />
          </>
        }
        phoneLine
        aside={
          <FactsCard
            intro={<ZoneCorridorVisual zone={zone} />}
            facts={[
              { term: 'Desplazamiento', value: zone.travelNote, emphasis: 'accent' },
              { term: 'Cómo llegamos', value: zone.accessRoute },
              { term: 'Plazo habitual', value: zone.responseEstimate },
            ]}
            footer={
              <p className="text-[15px] leading-relaxed text-[#475569]">
                <span className="font-bold text-[#0F172A]">Vamos a:</span>{' '}
                {zone.includedTowns.join(' · ')} y pueblos cercanos. ¿Estás en otro sitio? Escríbenos
                y te decimos si vamos o lo vemos en remoto.
              </p>
            }
          />
        }
      />

      <section aria-label="Atención por tipo de cliente" className="bg-white">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 pt-8 md:pt-12 pb-14 md:pb-24 flex flex-wrap gap-6">
          <article className="flex-[1_1_440px] min-w-0 flex flex-col gap-4 rounded-[28px] bg-[#ECFDF5] p-7 md:p-10">
            <div className="flex items-center gap-3.5">
              <span
                aria-hidden="true"
                className="inline-flex items-center justify-center w-[52px] h-[52px] rounded-[14px] bg-[#047857] text-white shrink-0"
              >
                <Home className="w-[26px] h-[26px]" strokeWidth={2} />
              </span>
              <h2 className="text-xl font-bold text-[#065F46]">Para tu casa</h2>
            </div>
            <p className="text-[17px] leading-relaxed text-[#334155]">{zone.homeTip}</p>
            <div className="mt-auto pt-3">
              <button
                type="button"
                onClick={() => onRequestInZone(zone, 'Particular')}
                className={buttonClass({ kind: 'primary', size: 'lg' })}
              >
                <span>Pedir visita a domicilio</span>
                <ForwardArrow />
              </button>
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
              <h2 className="text-xl font-bold text-[#7DD3FC]">Para empresas y autónomos</h2>
            </div>
            <p className="text-[17px] leading-relaxed text-[#CBD5E1]">{zone.businessTip}</p>
            <div className="mt-auto pt-3">
              <button
                type="button"
                onClick={() => onRequestInZone(zone, 'Empresa')}
                className={buttonClass({ kind: 'primary', size: 'lg' })}
              >
                <span>Pedir una propuesta</span>
                <ForwardArrow />
              </button>
            </div>
          </article>
        </div>
      </section>

      <section aria-labelledby="solicitados-heading" className="bg-[#F1F5F9]">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-14 md:py-20 flex flex-wrap items-start gap-x-16 gap-y-10">
          <div className="flex-[1.2_1_420px] min-w-0">
            <h2
              id="solicitados-heading"
              className="text-[26px] leading-tight tracking-[-0.02em] font-bold"
            >
              Servicios más pedidos en {zone.name}
            </h2>
            <ul className="mt-6 border-y-2 border-[#CBD5E1] divide-y-2 divide-[#CBD5E1]">
              {zone.commonNeeds.map((need) => (
                <li key={need.text} className="flex gap-3.5 py-4 text-[17px] leading-snug">
                  <Check
                    className="w-[22px] h-[22px] shrink-0 mt-px text-[#047857]"
                    strokeWidth={2.8}
                    aria-hidden="true"
                  />
                  {need.serviceId ? (
                    <AppLink
                      route={{ page: 'service', slug: need.serviceId }}
                      onNavigate={onNavigate}
                      className="text-[#1D4ED8] underline underline-offset-4 hover:text-[#1E40AF] transition-colors"
                    >
                      {need.text}
                    </AppLink>
                  ) : (
                    <span>{need.text}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex-[1_1_380px] min-w-0">
            <h2 className="text-[26px] leading-tight tracking-[-0.02em] font-bold">
              Preguntas frecuentes en {zone.name}
            </h2>
            <div className="mt-6 flex flex-col gap-3">
              {zone.localFaq.map((item, idx) => (
                <FaqItem
                  key={item.question}
                  question={item.question}
                  answer={item.answer}
                  defaultOpen={idx === 0}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Guías y zonas cercanas" className="bg-white">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-14 md:py-24 flex flex-wrap items-start gap-x-16 gap-y-12">
          <div className="flex-[1.2_1_420px] min-w-0">
            <SectionHeader
              label="Guías"
              title={`Guías útiles si vives o trabajas en ${zone.name}`}
            />
            <ul className="mt-6 border-t-2 border-[#E2E8F0] divide-y-2 divide-[#E2E8F0]">
              {relatedArticles.map((article) => (
                <li key={article.slug}>
                  <AppLink
                    route={{ page: 'article', slug: article.slug }}
                    onNavigate={onNavigate}
                    className="block py-5 hover:text-[#1D4ED8] transition-colors"
                  >
                    <span className="block text-[15px] text-[#475569]">
                      <span className={`font-bold ${getBlogTopicTextClass(article.topic)}`}>
                        {article.topic}
                      </span>{' '}
                      · {article.readingMinutes} min
                    </span>
                    <span className="mt-1 block text-xl font-bold leading-snug">
                      {article.title}
                    </span>
                  </AppLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex-[1_1_380px] min-w-0">
            <SectionHeader
              accent="green"
              label="Cerca de aquí"
              title="Zonas cercanas a las que también vamos"
            />
            <ul className="mt-6 border-t-2 border-[#E2E8F0] divide-y-2 divide-[#E2E8F0]">
              {nearbyZones.map((nearby) => (
                <li key={nearby.slug}>
                  <AppLink
                    route={{ page: 'zone', slug: nearby.slug }}
                    onNavigate={onNavigate}
                    className="flex items-center justify-between gap-3 py-4 hover:text-[#047857] transition-colors"
                  >
                    <span>
                      <span className="block text-lg font-bold">{nearby.name}</span>
                      <span className="block text-[15px] text-[#475569]">{nearby.travelNote}</span>
                    </span>
                    <ForwardArrow className="w-[18px] h-[18px] text-[#047857]" />
                  </AppLink>
                </li>
              ))}
            </ul>
            <TextLink route={{ page: 'home' }} onNavigate={onNavigate} className="mt-4">
              Volver al inicio
            </TextLink>
          </div>
        </div>
      </section>
    </>
  );
}
