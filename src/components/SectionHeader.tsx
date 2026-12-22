import type { ReactNode } from 'react';

type Accent = 'blue' | 'green' | 'dark';

const ACCENTS: Record<Accent, { bar: string; label: string }> = {
  blue: { bar: 'bg-[#2563EB]', label: 'text-[#1D4ED8]' },
  green: { bar: 'bg-[#059669]', label: 'text-[#065F46]' },
  dark: { bar: 'bg-[#10B981]', label: 'text-[#6EE7B7]' },
};

interface SectionHeaderProps {
  label?: string;
  title: ReactNode;
  lead?: ReactNode;
  id?: string;
  as?: 'h1' | 'h2';
  accent?: Accent;
  action?: ReactNode;
  className?: string;
}

export function SectionHeader({
  label,
  title,
  lead,
  id,
  as: Heading = 'h2',
  accent = 'blue',
  action,
  className = '',
}: SectionHeaderProps) {
  const onDark = accent === 'dark';
  const colors = ACCENTS[accent];

  return (
    <div
      className={`flex flex-wrap items-end justify-between gap-x-8 gap-y-5 ${className}`}
    >
      <div className="max-w-[720px] min-w-0">
        {label && (
          <div className={`flex items-center gap-2.5 text-[15px] font-bold ${colors.label}`}>
            <span aria-hidden="true" className={`w-7 h-1 rounded-sm ${colors.bar}`} />
            {label}
          </div>
        )}
        <Heading
          id={id}
          className={`${label ? 'mt-3' : ''} text-[clamp(30px,3.2vw,42px)] leading-[1.1] tracking-[-0.025em] font-bold ${
            onDark ? 'text-white' : 'text-[#0F172A]'
          }`}
        >
          {title}
        </Heading>
        {lead && (
          <p
            className={`mt-3.5 text-lg leading-relaxed ${
              onDark ? 'text-[#CBD5E1]' : 'text-[#334155]'
            }`}
          >
            {lead}
          </p>
        )}
      </div>
      {action}
    </div>
  );
}
