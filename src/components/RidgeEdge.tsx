type RidgeVariant = 'hero' | 'header' | 'headerDark' | 'footer';
type RidgeTarget = 'white' | 'green';

interface RidgeEdgeProps {
  variant: RidgeVariant;
  to?: RidgeTarget;
}

const TARGET_FILL: Record<RidgeTarget, string> = {
  white: '#FFFFFF',
  green: '#ECFDF5',
};

export function RidgeEdge({ variant, to = 'white' }: RidgeEdgeProps) {
  const target = TARGET_FILL[to];

  if (variant === 'footer') {
    return (
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="block w-full h-10 md:h-20 -mb-px"
      >
        <path
          d="M0 80 L0 52 L160 24 L290 56 L430 14 L540 46 L660 28 L800 62 L940 30 L1060 54 L1200 18 L1310 48 L1440 30 L1440 80 Z"
          fill="#090E17"
        />
      </svg>
    );
  }

  if (variant === 'hero') {
    return (
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="block w-full h-12 md:h-[clamp(44px,10vh,120px)] -mb-px"
      >
        <path
          d="M0 120 L0 62 L180 22 L320 70 L520 12 L680 64 L860 20 L1010 62 L1180 10 L1330 52 L1440 28 L1440 120 Z"
          fill="#1E293B"
        />
        <path
          d="M0 120 L0 88 L140 54 L250 86 L380 34 L470 72 L560 48 L700 98 L840 60 L960 90 L1100 40 L1210 80 L1320 56 L1440 92 L1440 120 Z"
          fill="#2563EB"
        />
        <rect x="1118" y="14" width="14" height="14" rx="3" fill="#10B981" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 1440 90"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="block w-full h-9 md:h-[90px] -mb-px"
    >
      <path
        d="M0 90 L0 46 L180 16 L320 52 L520 10 L680 48 L860 14 L1010 46 L1180 8 L1330 40 L1440 20 L1440 90 Z"
        fill={variant === 'headerDark' ? '#1E293B' : '#DBEAFE'}
      />
      <path
        d="M0 90 L0 66 L140 40 L250 64 L380 26 L470 54 L560 36 L700 74 L840 44 L960 68 L1100 30 L1210 60 L1320 42 L1440 70 L1440 90 Z"
        fill={target}
      />
    </svg>
  );
}
