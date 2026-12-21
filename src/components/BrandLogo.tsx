interface BrandLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

/**
 * Geometric twin-peak Sierra + cyan pixel icon matching the
 * 01-minimal-peak-pixel brand mark.
 */
export function BrandMark({
  variant = 'light',
  className = 'w-9 h-[22px] shrink-0',
}: {
  variant?: 'light' | 'dark';
  className?: string;
}) {
  const peakColor = variant === 'dark' ? '#A5B4FC' : '#4338CA';
  const pixelColor = '#38BDF8';

  return (
    <svg
      viewBox="0 0 60 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M6.5 29.5L22.5 6.8L32 23.2L40 12.8L52 29.5"
        stroke={peakColor}
        strokeWidth="5.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="47.5" y="3.8" width="8.5" height="8.5" rx="1.6" fill={pixelColor} />
    </svg>
  );
}

/**
 * Horizontal brand lockup combining the Sierra + pixel mark with
 * the two-line "Informática / de la Sierra" wordmark.
 */
export function BrandLogo({ variant = 'light', compact = false }: BrandLogoProps) {
  const titleColor = variant === 'dark' ? 'text-white' : 'text-[#0F172A]';
  const subtitleColor = variant === 'dark' ? 'text-[#A5B4FC]' : 'text-[#4338CA]';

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
