import type { AppRoute, ServiceItem } from '../types/site';
import { getServiceCategoryTheme, getServiceIcon } from '../utils/categoryTheme';
import { AppLink } from './AppLink';
import { buttonClass, TextLink } from './Button';
import { SafeLineText } from './SafeLineText';

interface ServiceCardProps {
  service: ServiceItem;
  onNavigate: (route: AppRoute, sectionId?: string) => void;
  onRequest: (service: ServiceItem) => void;
}

export function ServiceCard({ service, onNavigate, onRequest }: ServiceCardProps) {
  const theme = getServiceCategoryTheme(service.category);
  const Icon = getServiceIcon(service.id);

  return (
    <article className="card-lift flex flex-col gap-3.5 rounded-3xl bg-[#F1F5F9] p-7">
      <div className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className={`inline-flex items-center justify-center w-12 h-12 rounded-[14px] text-white shrink-0 ${theme.tile}`}
        >
          <Icon className="w-6 h-6" strokeWidth={2} />
        </span>
        <span className={`text-[15px] font-bold ${theme.label}`}>{service.category}</span>
      </div>
      <h3 className="text-[22px] leading-tight tracking-[-0.015em] font-bold text-[#0F172A]">
        <AppLink
          route={{ page: 'service', slug: service.id }}
          onNavigate={onNavigate}
          className="hover:text-[#1D4ED8] transition-colors"
        >
          <SafeLineText text={service.title} />
        </AppLink>
      </h3>
      <p className="text-base leading-relaxed text-[#334155]">{service.shortDescription}</p>
      <div className="mt-auto pt-[18px] border-t-2 border-[#CBD5E1]">
        <div className="font-display text-[19px] font-extrabold tracking-[-0.015em] text-[#0F172A]">
          {service.priceLabel}
        </div>
        <div className="mt-0.5 text-[15px] text-[#475569]">{service.turnaround}</div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <TextLink route={{ page: 'service', slug: service.id }} onNavigate={onNavigate}>
          Ver detalles
        </TextLink>
        <button
          type="button"
          onClick={() => onRequest(service)}
          className={buttonClass({ kind: 'primary', size: 'md' })}
        >
          Solicitar
        </button>
      </div>
    </article>
  );
}
