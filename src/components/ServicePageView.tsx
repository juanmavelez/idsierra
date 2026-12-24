import { Check, MapPin } from 'lucide-react';
import { SERVICE_ZONES } from '../data/locationsData';
import { BLOG_ARTICLES, BUSINESS_INFO, SERVICES } from '../data/siteData';
import type { AppRoute, ServiceItem } from '../types/site';
import {
  getBlogTopicTextClass,
  getServiceCategoryTheme,
  getServiceIcon,
} from '../utils/categoryTheme';
import { AppLink } from './AppLink';
import { buttonClass, ForwardArrow, TextLink, WhatsAppButton } from './Button';
import { FaqItem } from './FaqItem';
import { FactsCard, PageHeader } from './PageHeader';
import { SafeLineText } from './SafeLineText';
import { SectionHeader } from './SectionHeader';
import { ServiceCard } from './ServiceCard';

interface ServicePageViewProps {
  service: ServiceItem;
  onNavigate: (route: AppRoute, sectionId?: string) => void;
  onRequestService: (service: ServiceItem, clientType: 'Particular' | 'Empresa') => void;
}

export function ServicePageView({
  service,
  onNavigate,
  onRequestService,
}: ServicePageViewProps) {
  const defaultClientType: 'Particular' | 'Empresa' =
    service.audience === 'Empresa' ? 'Empresa' : 'Particular';

  const relatedArticles = BLOG_ARTICLES.filter(
    (article) =>
      article.relatedServiceId === service.id || service.relatedArticleSlugs?.includes(article.slug)
  );
  const relevance = (item: ServiceItem) =>
    (item.category === service.category ? 4 : 0) +
    (item.audience === service.audience
      ? 2
      : item.audience === 'Ambos' || service.audience === 'Ambos'
        ? 1
        : 0);
  const siblingServices = SERVICES.filter((item) => item.id !== service.id)
    .sort((a, b) => relevance(b) - relevance(a))
    .slice(0, 3);

  const theme = getServiceCategoryTheme(service.category);
  const audienceLabel =
    service.audience === 'Ambos'
      ? 'Particulares y empresas'
      : service.audience === 'Empresa'
        ? 'Empresas y pymes'
        : 'Particulares';
  const categoryLabel =
    service.category === 'Empresas' && service.audience === 'Empresa'
      ? audienceLabel
      : `${service.category} · ${audienceLabel}`;
  const steps = service.process ?? [
    { title: 'Nos llamas o escribes', text: 'Por teléfono o WhatsApp. Si hace falta, abrimos una sesión remota.' },
    { title: 'Diagnóstico y presupuesto', text: service.priceNote },
    { title: 'Plazo y garantía', text: `${service.turnaround} · ${service.warranty}` },
  ];
  const zones = (
    <div className="flex-[1_1_360px] min-w-0">
      <h2 className="text-[26px] leading-tight tracking-[-0.02em] font-bold">
        Zonas a las que vamos
      </h2>
      <ul className="mt-5 flex flex-wrap gap-x-7 gap-y-1">
        {SERVICE_ZONES.map((zone) => (
          <li key={zone.slug}>
            <AppLink
              route={{ page: 'zone', slug: zone.slug }}
              onNavigate={onNavigate}
              className="inline-flex items-center gap-2 min-h-11 text-base font-bold text-[#047857] hover:text-[#065F46] transition-colors"
            >
              <MapPin className="w-[18px] h-[18px]" strokeWidth={2.2} aria-hidden="true" />
              <span>{zone.name}</span>
            </AppLink>
          </li>
        ))}
      </ul>
      <TextLink route={{ page: 'zones' }} onNavigate={onNavigate} tone="green" className="mt-2">
        Ver todas las zonas
      </TextLink>
    </div>
  );

  return (
    <>
      <PageHeader
        crumbs={[
          { label: 'Inicio', route: { page: 'home' } },
          { label: 'Servicios', route: { page: 'services' } },
          { label: service.title },
        ]}
        onNavigate={onNavigate}
        icon={getServiceIcon(service.id)}
        tileClass={theme.tile}
        label={categoryLabel}
        title={<SafeLineText text={service.title} />}
        lead={service.fullDescription}
        actions={
          <>
            <button
              type="button"
              onClick={() => onRequestService(service, defaultClientType)}
              className={buttonClass({ kind: 'primary', size: 'lg' })}
            >
              <span>Pedir este servicio</span>
              <ForwardArrow />
            </button>
            <WhatsAppButton />
          </>
        }
        phoneLine
        aside={
          <FactsCard
            facts={[
              {
                term: 'Precio',
                value: service.priceLabel,
                note: service.priceNote,
                emphasis: 'accent',
              },
              { term: 'Plazo habitual', value: service.turnaround, emphasis: 'large' },
              { term: 'Garantía', value: service.warranty },
              { term: 'Cobertura', value: 'Galapagar, Sierra de Madrid y remoto' },
            ]}
          />
        }
      />

      <section aria-labelledby="incluye-heading" className="bg-white">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 pt-10 md:pt-16 pb-14 md:pb-24 flex flex-wrap items-start gap-x-[72px] gap-y-12">
          <div className="flex-[1.3_1_480px] min-w-0">
            <SectionHeader
              label="Qué incluye"
              id="incluye-heading"
              title="Qué hacemos en este servicio"
            />
            <ul className="mt-7 border-y-2 border-[#E2E8F0] divide-y-2 divide-[#E2E8F0] text-[17px] leading-snug">
              {service.includes.map((item) => (
                <li key={item} className="flex gap-3.5 py-4">
                  <Check
                    className="w-[22px] h-[22px] shrink-0 mt-px text-[#047857]"
                    strokeWidth={2.8}
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7 rounded-[20px] bg-[#ECFDF5] px-7 py-6">
              <div className="text-base font-bold text-[#065F46]">Recomendado para</div>
              <p className="mt-1.5 text-[17px] leading-snug">{service.idealFor}</p>
            </div>
          </div>

          <div className="flex-[1_1_360px] min-w-0">
            <h2 className="text-[26px] leading-tight tracking-[-0.02em] font-bold">
              Cómo lo hacemos
            </h2>
            <ol className="mt-7 m-0 p-0 list-none flex flex-col">
              {steps.map((step, index) => {
                const last = index === steps.length - 1;
                return (
                  <li key={step.title} className="flex gap-5">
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
                    <div className={last ? '' : 'pb-7'}>
                      <h3 className="pt-1 text-xl leading-tight font-bold">{step.title}</h3>
                      <p className="mt-1.5 text-base leading-relaxed text-[#475569]">{step.text}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      <section aria-label="Preguntas frecuentes y zonas" className="bg-[#F1F5F9]">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-14 md:py-20">
          <div className="flex flex-wrap items-start gap-x-16 gap-y-10">
            {service.commonCases && (
              <div className="flex-[1_1_380px] min-w-0">
                <h2 className="text-[26px] leading-tight tracking-[-0.02em] font-bold">
                  Casos que resolvemos a menudo
                </h2>
                <ul className="mt-6 border-y-2 border-[#CBD5E1] divide-y-2 divide-[#CBD5E1]">
                  {service.commonCases.map((item) => (
                    <li key={item} className="flex gap-3.5 py-4 text-[17px] leading-snug">
                      <Check
                        className="w-[22px] h-[22px] shrink-0 mt-px text-[#047857]"
                        strokeWidth={2.8}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div className="flex-[1.2_1_440px] min-w-0">
              <h2 className="text-[26px] leading-tight tracking-[-0.02em] font-bold">
                {service.faqs.length > 1 ? 'Preguntas frecuentes' : 'Pregunta frecuente'}
              </h2>
              <div className="mt-5 flex flex-col gap-3">
                {service.faqs.map((item, index) => (
                  <FaqItem
                    key={item.question}
                    question={item.question}
                    answer={item.answer}
                    defaultOpen={index === 0}
                  />
                ))}
              </div>
            </div>
            {!service.commonCases && zones}
          </div>
          {service.commonCases && <div className="mt-12">{zones}</div>}
        </div>
      </section>

      <section aria-labelledby="relacionados-heading" className="bg-white">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-14 md:py-24">
          <SectionHeader
            className="mb-10"
            label="Qué hacemos"
            id="relacionados-heading"
            title={`Otros servicios de ${BUSINESS_INFO.brandFullName}`}
            action={
              <TextLink route={{ page: 'services' }} onNavigate={onNavigate}>
                Ver todos los servicios
              </TextLink>
            }
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {siblingServices.map((other) => (
              <ServiceCard
                key={other.id}
                service={other}
                onNavigate={onNavigate}
                onRequest={(item) =>
                  onRequestService(item, item.audience === 'Empresa' ? 'Empresa' : 'Particular')
                }
              />
            ))}
          </div>

          {relatedArticles.length > 0 && (
            <div className="mt-14">
              <h2 className="text-[26px] leading-tight tracking-[-0.02em] font-bold">
                Guías relacionadas
              </h2>
              <ul className="mt-5 border-t-2 border-[#E2E8F0] divide-y-2 divide-[#E2E8F0]">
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
          )}
        </div>
      </section>
    </>
  );
}
