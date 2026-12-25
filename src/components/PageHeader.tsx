import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import type { AppRoute } from '../types/site';
import { AppLink } from './AppLink';
import { PhoneLine } from './Button';
import { RidgeEdge } from './RidgeEdge';

export interface Crumb {
  label: string;
  route?: AppRoute;
}

interface PageHeaderProps {
  crumbs: Crumb[];
  onNavigate: (route: AppRoute, sectionId?: string) => void;
  title: ReactNode;
  headingId?: string;
  variant?: 'tint' | 'navy';
  accent?: 'blue' | 'green';
  icon?: LucideIcon;
  tileClass?: string;
  label?: ReactNode;
  lead?: ReactNode;
  secondaryLead?: ReactNode;
  actions?: ReactNode;
  phoneLine?: boolean;
  aside?: ReactNode;
  ridgeTo?: 'white' | 'green';
}

export function PageHeader({
  crumbs,
  onNavigate,
  title,
  headingId,
  variant = 'tint',
  accent = 'blue',
  icon: Icon,
  tileClass = 'bg-[#2563EB]',
  label,
  lead,
  secondaryLead,
  actions,
  phoneLine = false,
  aside,
  ridgeTo = 'white',
}: PageHeaderProps) {
  const dark = variant === 'navy';
  const labelColor = dark
    ? 'text-[#7DD3FC]'
    : accent === 'green'
      ? 'text-[#065F46]'
      : 'text-[#1D4ED8]';

  return (
    <section className={dark ? 'bg-[#0F172A] text-white' : 'bg-[#EFF6FF] text-[#0F172A]'}>
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 pt-8 pb-6">
        <nav
          aria-label="Migas de pan"
          className={`flex flex-wrap items-center gap-x-2 text-[15px] ${
            dark ? 'text-[#CBD5E1]' : 'text-[#475569]'
          }`}
        >
          {crumbs.map((crumb, index) => {
            const last = index === crumbs.length - 1;
            return (
              <span key={crumb.label} className="inline-flex items-center gap-2">
                {crumb.route && !last ? (
                  <AppLink
                    route={crumb.route}
                    onNavigate={onNavigate}
                    className={`inline-flex items-center min-h-11 underline underline-offset-4 ${
                      dark ? 'hover:text-white' : 'hover:text-[#0F172A]'
                    }`}
                  >
                    {crumb.label}
                  </AppLink>
                ) : (
                  <span
                    aria-current={last ? 'page' : undefined}
                    className={`font-semibold ${dark ? 'text-white' : 'text-[#0F172A]'}`}
                  >
                    {crumb.label}
                  </span>
                )}
                {!last && <span aria-hidden="true">/</span>}
              </span>
            );
          })}
        </nav>

        <div className="mt-4 md:mt-8 flex flex-wrap items-center gap-x-12 gap-y-10">
          <div className="flex-[1_1_520px] min-w-0">
            {(Icon || label) && (
              <div className="flex items-center gap-3.5">
                {Icon && (
                  <span
                    aria-hidden="true"
                    className={`inline-flex items-center justify-center w-[52px] h-[52px] rounded-[14px] text-white shrink-0 ${tileClass}`}
                  >
                    <Icon className="w-[26px] h-[26px]" strokeWidth={2} />
                  </span>
                )}
                {label && <span className={`text-base font-bold ${labelColor}`}>{label}</span>}
              </div>
            )}
            <h1
              id={headingId}
              className={`${
                Icon || label ? 'mt-5' : ''
              } text-[clamp(32px,4vw,54px)] leading-[1.06] tracking-[-0.03em] font-extrabold`}
            >
              {title}
            </h1>
            {lead && (
              <p
                className={`mt-5 max-w-[56ch] text-lg md:text-[19px] leading-relaxed ${
                  dark ? 'text-[#CBD5E1]' : 'text-[#334155]'
                }`}
              >
                {lead}
              </p>
            )}
            {secondaryLead && (
              <p
                className={`mt-3 max-w-[56ch] text-base leading-relaxed ${
                  dark ? 'text-[#CBD5E1]' : 'text-[#475569]'
                }`}
              >
                {secondaryLead}
              </p>
            )}
            {actions && (
              <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 [&>*]:w-full sm:[&>*]:w-auto">
                {actions}
              </div>
            )}
            {phoneLine && (
              <div className="mt-5">
                <PhoneLine onDark={dark} />
              </div>
            )}
          </div>
          {aside && <div className="flex-[1_1_380px] max-w-[460px] min-w-0">{aside}</div>}
        </div>
      </div>
      <RidgeEdge variant={dark ? 'headerDark' : 'header'} to={ridgeTo} />
    </section>
  );
}

export interface Fact {
  term: string;
  value: ReactNode;
  note?: ReactNode;
  emphasis?: 'accent' | 'large' | 'normal';
}

interface FactsCardProps {
  facts: Fact[];
  intro?: ReactNode;
  footer?: ReactNode;
}

export function FactsCard({ facts, intro, footer }: FactsCardProps) {
  return (
    <div className="bg-white text-[#0F172A] rounded-3xl px-6 sm:px-8 py-3 shadow-[0_18px_40px_rgba(30,64,175,0.14)]">
      {intro && <div className="py-5 border-b-2 border-[#E2E8F0]">{intro}</div>}
      <dl className="m-0">
        {facts.map((fact, index) => {
          const emphasis = fact.emphasis ?? 'normal';
          return (
            <div
              key={fact.term}
              className={`py-5 ${
                index < facts.length - 1 || footer ? 'border-b-2 border-[#E2E8F0]' : ''
              }`}
            >
              <dt className="text-[15px] font-semibold text-[#475569]">{fact.term}</dt>
              <dd
                className={`m-0 mt-1 font-display tracking-[-0.015em] ${
                  emphasis === 'accent'
                    ? 'text-2xl font-extrabold text-[#1D4ED8]'
                    : emphasis === 'large'
                      ? 'text-2xl font-extrabold'
                      : 'text-xl font-bold'
                }`}
              >
                {fact.value}
              </dd>
              {fact.note && <dd className="m-0 mt-0.5 text-[15px] text-[#475569]">{fact.note}</dd>}
            </div>
          );
        })}
      </dl>
      {footer && <div className="py-5">{footer}</div>}
    </div>
  );
}
