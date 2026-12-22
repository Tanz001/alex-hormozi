interface ChalkDoodlesProps {
  variant?: 'hero' | 'system' | 'roadmap';
}

export function ChalkDoodles({ variant = 'hero' }: ChalkDoodlesProps) {
  if (variant === 'system') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.06]"
        style={{ filter: 'url(#chalk-rough-soft)' }}
      >
        <svg viewBox="0 0 1440 800" className="h-full w-full" fill="none" stroke="#F1EFE8">
          <path d="M90 640 L310 590 L520 500 L790 410 L1080 260 L1320 120" strokeWidth="3" strokeDasharray="8 10" />
          <path d="M1280 120 L1324 118 L1310 162" strokeWidth="3" />
          <path d="M100 160 L290 160 L240 280 L150 280 Z" strokeWidth="2.5" />
          <path d="M150 280 L240 280 L215 370 L175 370 Z" strokeWidth="2.5" />
          <text
            x="1020"
            y="670"
            fill="#F1EFE8"
            stroke="none"
            fontFamily="Caveat Brush, cursive"
            fontSize="58"
            transform="rotate(-7 1020 670)"
          >
            Premium pricing
          </text>
        </svg>
      </div>
    );
  }

  if (variant === 'roadmap') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.06]"
        style={{ filter: 'url(#chalk-rough-soft)' }}
      >
        <svg viewBox="0 0 1440 760" className="h-full w-full" fill="none" stroke="#F1EFE8">
          <rect x="80" y="520" width="240" height="44" rx="6" strokeWidth="2.5" />
          <rect x="110" y="468" width="180" height="44" rx="6" strokeWidth="2.5" />
          <rect x="140" y="416" width="120" height="44" rx="6" strokeWidth="2.5" />
          <path d="M980 200 L1220 200 M1030 140 L1160 140 M1030 260 L1160 260" strokeWidth="2.5" />
          <text
            x="920"
            y="112"
            fill="#F1EFE8"
            stroke="none"
            fontFamily="Caveat Brush, cursive"
            fontSize="54"
            transform="rotate(-5 920 112)"
          >
            Execution
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.06]"
      style={{ filter: 'url(#chalk-rough)' }}
    >
      <svg viewBox="0 0 1440 900" className="h-full w-full" fill="none" stroke="#F1EFE8">
        {/* Oversized Value Equation sketch */}
        <g transform="translate(80, 120) rotate(-4)">
          <line x1="0" y1="74" x2="360" y2="74" strokeWidth="3.5" />
          <circle cx="95" cy="36" r="26" strokeWidth="2.5" />
          <line x1="168" y1="24" x2="196" y2="52" strokeWidth="2.5" />
          <line x1="196" y1="24" x2="168" y2="52" strokeWidth="2.5" />
          <rect x="235" y="14" width="60" height="42" rx="8" strokeWidth="2.5" />
          <circle cx="110" cy="118" r="20" strokeWidth="2.5" />
          <line x1="175" y1="106" x2="200" y2="132" strokeWidth="2.5" />
          <line x1="200" y1="106" x2="175" y2="132" strokeWidth="2.5" />
          <path d="M235 128 Q265 92 300 128" strokeWidth="2.5" />
        </g>

        {/* Funnel sketch */}
        <g transform="translate(1140, 110) rotate(6)">
          <path d="M0 0 L220 0 L155 120 L65 120 Z" strokeWidth="3" />
          <path d="M65 120 L155 120 L132 220 L88 220 Z" strokeWidth="3" />
          <path d="M110 232 L110 296 M92 276 L110 298 L128 276" strokeWidth="3" />
        </g>

        {/* Offer stack layers */}
        <g transform="translate(760, 560) rotate(-3)">
          <rect x="0" y="96" width="290" height="44" rx="6" strokeWidth="2.5" />
          <rect x="28" y="48" width="234" height="42" rx="6" strokeWidth="2.5" />
          <rect x="56" y="0" width="178" height="42" rx="6" strokeWidth="2.5" />
        </g>

        {/* Rising arrow */}
        <path
          d="M520 790 C610 730, 680 650, 770 540 C850 440, 960 350, 1110 245"
          strokeWidth="3.5"
          strokeDasharray="10 12"
        />
        <path d="M1068 242 L1114 242 L1098 286" strokeWidth="3.5" />

        {/* Handwritten doodle words */}
        <text
          x="120"
          y="742"
          fill="#F1EFE8"
          stroke="none"
          fontFamily="Caveat Brush, cursive"
          fontSize="68"
          transform="rotate(-9 120 742)"
        >
          Execution
        </text>
        <text
          x="990"
          y="768"
          fill="#F1EFE8"
          stroke="none"
          fontFamily="Caveat Brush, cursive"
          fontSize="56"
          transform="rotate(5 990 768)"
        >
          Premium pricing
        </text>
      </svg>
    </div>
  );
}
