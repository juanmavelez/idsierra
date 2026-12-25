interface BrandLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

/**
 * Geometric twin-peak Sierra + emerald pixel mark.
 */
export function BrandMark({
  variant = 'light',
  className = 'w-9 h-[22px] shrink-0',
}: {
  variant?: 'light' | 'dark';
  className?: string;
}) {
  const peakColor = variant === 'dark' ? '#60A5FA' : '#2563EB';
  const pixelColor = variant === 'dark' ? '#34D399' : '#059669';

  return (
    <svg
      viewBox="0 0 60 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M6 30L21.5 7L31.5 22L39.5 11.5L52 30"
        stroke={peakColor}
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="46.5" y="3.5" width="9.5" height="9.5" rx="2.2" fill={pixelColor} />
    </svg>
  );
}

/**
 * Horizontal brand lockup combining the Sierra + pixel mark with
 * the two-line "Informática / de la Sierra" wordmark.
 */
export function BrandLogo({ variant = 'light', compact = false }: BrandLogoProps) {
  const titleColor = variant === 'dark' ? 'text-white' : 'text-[#0F172A]';
  const subtitleColor = variant === 'dark' ? 'text-[#60A5FA]' : 'text-[#2563EB]';

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <BrandMark
        variant={variant}
        className={compact ? 'w-8 h-[19px] shrink-0' : 'w-10 h-6 shrink-0'}
      />
      <span className="flex flex-col leading-[1.06] tracking-tight font-display">
        <span
          className={`${compact ? 'text-[16px]' : 'text-[18px]'} font-bold ${titleColor}`}
        >
          Informática
        </span>
        <span
          className={`${compact ? 'text-[12px]' : 'text-[13.5px]'} font-medium ${subtitleColor}`}
        >
          de la Sierra
        </span>
      </span>
    </span>
  );
}
