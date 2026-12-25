import type { ReactNode } from 'react';
import { ArrowRight, ArrowUpRight, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteData';
import type { AppRoute } from '../types/site';
import { AppLink } from './AppLink';

type ButtonKind = 'primary' | 'nav' | 'outline';
type ButtonSize = 'lg' | 'md';

interface ButtonStyle {
  kind: ButtonKind;
  size?: ButtonSize;
  onDark?: boolean;
}

const BASE =
  'btn-lift inline-flex items-center justify-center gap-2.5 font-display font-bold text-center cursor-pointer max-w-full';

const SIZES: Record<ButtonSize, string> = {
  lg: 'min-h-14 px-7 py-3 rounded-[14px] text-[17px]',
  md: 'min-h-11 px-5 py-2 rounded-xl text-[15px]',
};

export function buttonClass({ kind, size = 'lg', onDark = false }: ButtonStyle): string {
  const lg = size === 'lg';
  let tone: string;
  switch (kind) {
    case 'primary':
      tone = lg
        ? 'bg-[#2563EB] hover:bg-[#1D4ED8] text-white shadow-[0_4px_0_#1E40AF]'
        : 'bg-[#2563EB] hover:bg-[#1D4ED8] text-white shadow-[0_3px_0_#1E40AF]';
      break;
    case 'nav':
      tone = onDark
        ? 'bg-white hover:bg-[#F1F5F9] text-[#0F172A]'
        : 'bg-[#0F172A] hover:bg-[#1E293B] text-white';
      break;
    case 'outline':
      tone = onDark
        ? 'text-white hover:bg-white/10 shadow-[inset_0_0_0_2px_rgba(255,255,255,0.32)]'
        : 'bg-white hover:bg-[#F1F5F9] text-[#0F172A] shadow-[inset_0_0_0_2px_#94A3B8]';
      break;
  }
  return `${BASE} ${SIZES[size]} ${tone}`;
}

export function ForwardArrow({ className = 'w-5 h-5' }: { className?: string }) {
  return <ArrowRight className={`${className} shrink-0`} strokeWidth={2.4} aria-hidden="true" />;
}

export function OutwardArrow({ className = 'w-5 h-5' }: { className?: string }) {
  return <ArrowUpRight className={`${className} shrink-0`} strokeWidth={2.4} aria-hidden="true" />;
}

interface WhatsAppButtonProps {
  href?: string;
  onDark?: boolean;
  size?: ButtonSize;
  kind?: 'outline' | 'primary';
  className?: string;
  children?: ReactNode;
}

export function WhatsAppButton({
  href = BUSINESS_INFO.whatsappHref,
  onDark = false,
  size = 'lg',
  kind = 'outline',
  className = '',
  children = 'WhatsApp',
}: WhatsAppButtonProps) {
  const iconTone =
    kind === 'primary' ? 'text-white' : onDark ? 'text-[#34D399]' : 'text-[#047857]';

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${buttonClass({ kind, size, onDark })} ${className}`}
    >
      <MessageCircle
        className={`w-5 h-5 shrink-0 ${iconTone}`}
        strokeWidth={2.2}
        aria-hidden="true"
      />
      <span>{children}</span>
    </a>
  );
}

export function PhoneLine({ onDark = false }: { onDark?: boolean }) {
  return (
    <p className={`text-base ${onDark ? 'text-[#CBD5E1]' : 'text-[#334155]'}`}>
      o llama al{' '}
      <a
        href={BUSINESS_INFO.phoneHref}
        className={`font-bold underline underline-offset-4 tabular-nums ${
          onDark ? 'text-white' : 'text-[#0F172A] hover:text-[#1D4ED8]'
        }`}
      >
        {BUSINESS_INFO.phoneDisplay}
      </a>{' '}
      · {BUSINESS_INFO.hoursSummary}
    </p>
  );
}

type LinkTone = 'blue' | 'green' | 'dark';

const LINK_TONES: Record<LinkTone, string> = {
  blue: 'text-[#1D4ED8] hover:text-[#1E40AF]',
  green: 'text-[#047857] hover:text-[#065F46]',
  dark: 'text-[#7DD3FC] hover:text-white',
};

const LINK_BASE =
  'inline-flex items-center gap-2 min-h-11 text-base font-bold transition-colors';

interface TextLinkProps {
  route: AppRoute;
  onNavigate: (route: AppRoute, sectionId?: string) => void;
  sectionId?: string;
  tone?: LinkTone;
  className?: string;
  children: ReactNode;
}

export function TextLink({
  route,
  onNavigate,
  sectionId,
  tone = 'blue',
  className = '',
  children,
}: TextLinkProps) {
  return (
    <AppLink
      route={route}
      sectionId={sectionId}
      onNavigate={onNavigate}
      className={`${LINK_BASE} ${LINK_TONES[tone]} ${className}`}
    >
      <span>{children}</span>
      <ForwardArrow className="w-[18px] h-[18px]" />
    </AppLink>
  );
}

interface ExternalTextLinkProps {
  href: string;
  tone?: LinkTone;
  className?: string;
  children: ReactNode;
}

export function ExternalTextLink({
  href,
  tone = 'blue',
  className = '',
  children,
}: ExternalTextLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${LINK_BASE} ${LINK_TONES[tone]} ${className}`}
    >
      <span>{children}</span>
      <OutwardArrow className="w-[18px] h-[18px]" />
    </a>
  );
}
