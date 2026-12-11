export default function Topic3DIllustration({ type = 'percentage', size = 140 }) {
  const commonProps = {
    width: size,
    height: size,
    viewBox: '0 0 160 160',
    fill: 'none',
    xmlns: 'http://www.w3.org/2000/svg',
    'aria-hidden': 'true',
    className: 'topic-3d-svg'
  };

  switch (type) {
    case 'percentage':
      return (
        <svg {...commonProps}>
          <defs>
            <linearGradient id="pct-g1" x1="20" y1="20" x2="140" y2="140" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FF7628" />
              <stop offset="55%" stopColor="#EC4899" />
              <stop offset="100%" stopColor="#5546E8" />
            </linearGradient>
            <linearGradient id="pct-g2" x1="0" y1="0" x2="160" y2="160" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#5546E8" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          <rect x="18" y="24" width="124" height="112" rx="26" fill="url(#pct-g2)" />
          <rect x="28" y="32" width="104" height="96" rx="22" fill="url(#pct-g1)" opacity="0.18" />
          <circle cx="54" cy="58" r="18" fill="url(#pct-g1)" />
          <circle cx="54" cy="58" r="8" fill="#FFFFFF" />
          <circle cx="106" cy="104" r="18" fill="#5546E8" />
          <circle cx="106" cy="104" r="8" fill="#FFFFFF" />
          <path d="M44 114L116 46" stroke="#FF7628" strokeWidth="14" strokeLinecap="round" />
          <rect x="96" y="22" width="44" height="24" rx="10" fill="#191B24" />
          <text x="118" y="38" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">+25%</text>
        </svg>
      );

    case 'age':
      return (
        <svg {...commonProps}>
          <defs>
            <linearGradient id="age-g1" x1="20" y1="20" x2="140" y2="140" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#5546E8" />
              <stop offset="100%" stopColor="#A855F7" />
            </linearGradient>
          </defs>
          <rect x="22" y="34" width="102" height="102" rx="22" fill="#5546E8" opacity="0.16" />
          <rect x="28" y="28" width="96" height="96" rx="20" fill="#191B24" />
          <rect x="28" y="28" width="96" height="28" rx="16" fill="url(#age-g1)" />
          <circle cx="52" cy="24" r="6" fill="#FF7628" />
          <circle cx="100" cy="24" r="6" fill="#FF7628" />
          <text x="76" y="96" textAnchor="middle" fill="#FFFFFF" fontSize="34" fontWeight="800">25</text>
          <circle cx="120" cy="112" r="24" fill="#FF7628" />
          <path d="M120 99V112L130 118" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case 'date-difference':
      return (
        <svg {...commonProps}>
          <rect x="16" y="34" width="76" height="84" rx="16" fill="#5546E8" opacity="0.2" />
          <rect x="22" y="28" width="72" height="80" rx="16" fill="#191B24" />
          <rect x="22" y="28" width="72" height="22" rx="12" fill="#5546E8" />
          <rect x="68" y="54" width="72" height="80" rx="16" fill="#FF7628" />
          <rect x="68" y="54" width="72" height="22" rx="12" fill="#111318" opacity="0.25" />
          <text x="58" y="88" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="800">01</text>
          <text x="104" y="114" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="800">31</text>
          <path d="M46 126H118" stroke="#06B6D4" strokeWidth="5" strokeLinecap="round" strokeDasharray="6 6" />
        </svg>
      );

    case 'time':
      return (
        <svg {...commonProps}>
          <circle cx="80" cy="84" r="56" fill="#5546E8" opacity="0.18" />
          <circle cx="80" cy="78" r="50" fill="#191B24" stroke="#5546E8" strokeWidth="6" />
          <circle cx="80" cy="78" r="38" fill="#222532" />
          <path d="M80 48V78L102 90" stroke="#FF7628" strokeWidth="6" strokeLinecap="round" />
          <circle cx="80" cy="78" r="6" fill="#06B6D4" />
          <rect x="64" y="14" width="32" height="12" rx="6" fill="#FF7628" />
        </svg>
      );

    case 'profit':
      return (
        <svg {...commonProps}>
          <rect x="20" y="24" width="120" height="112" rx="24" fill="#22C55E" opacity="0.14" />
          <rect x="34" y="92" width="20" height="34" rx="6" fill="#5546E8" />
          <rect x="64" y="72" width="20" height="54" rx="6" fill="#A855F7" />
          <rect x="94" y="46" width="20" height="80" rx="6" fill="#22C55E" />
          <path d="M34 76L68 54L114 28" stroke="#FF7628" strokeWidth="6" strokeLinecap="round" />
          <circle cx="114" cy="28" r="8" fill="#FF7628" />
        </svg>
      );

    case 'salary':
      return (
        <svg {...commonProps}>
          <rect x="18" y="38" width="124" height="84" rx="20" fill="#5546E8" opacity="0.2" />
          <rect x="24" y="32" width="112" height="78" rx="18" fill="#191B24" />
          <rect x="36" y="46" width="44" height="12" rx="6" fill="#FF7628" />
          <text x="40" y="92" fill="#FFFFFF" fontSize="26" fontWeight="800">$84K</text>
          <circle cx="118" cy="108" r="22" fill="#22C55E" />
          <text x="118" y="115" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="800">$</text>
        </svg>
      );

    case 'discount':
      return (
        <svg {...commonProps}>
          <path
            d="M30 42C30 34 36 28 44 28H84L134 78L82 130L30 78V42Z"
            fill="#FF7628"
          />
          <circle cx="54" cy="52" r="9" fill="#FFFFFF" />
          <text x="82" y="92" textAnchor="middle" fill="#FFFFFF" fontSize="26" fontWeight="800">-30%</text>
          <rect x="92" y="24" width="44" height="24" rx="10" fill="#5546E8" />
          <text x="114" y="40" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">SAVE</text>
        </svg>
      );

    case 'tip':
      return (
        <svg {...commonProps}>
          <rect x="34" y="22" width="84" height="114" rx="14" fill="#191B24" />
          <rect x="48" y="40" width="56" height="10" rx="5" fill="#5546E8" />
          <rect x="48" y="60" width="42" height="8" rx="4" fill="#9AA3B8" />
          <rect x="48" y="76" width="52" height="8" rx="4" fill="#9AA3B8" />
          <rect x="48" y="96" width="56" height="14" rx="6" fill="#FF7628" />
          <circle cx="118" cy="112" r="22" fill="#06B6D4" />
          <text x="118" y="118" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="800">18%</text>
        </svg>
      );

    case 'average':
      return (
        <svg {...commonProps}>
          <rect x="20" y="28" width="120" height="104" rx="22" fill="#5546E8" opacity="0.16" />
          <rect x="30" y="78" width="18" height="40" rx="6" fill="#06B6D4" />
          <rect x="56" y="48" width="18" height="70" rx="6" fill="#5546E8" />
          <rect x="82" y="34" width="18" height="84" rx="6" fill="#FF7628" />
          <rect x="108" y="62" width="18" height="56" rx="6" fill="#A855F7" />
          <path d="M26 64H134" stroke="#EC4899" strokeWidth="4" strokeDasharray="5 5" />
        </svg>
      );

    case 'ratio':
      return (
        <svg {...commonProps}>
          <rect x="22" y="36" width="64" height="64" rx="16" fill="#5546E8" />
          <rect x="74" y="62" width="64" height="64" rx="16" fill="#FF7628" opacity="0.92" />
          <text x="54" y="75" textAnchor="middle" fill="#FFFFFF" fontSize="24" fontWeight="800">16</text>
          <text x="106" y="102" textAnchor="middle" fill="#FFFFFF" fontSize="24" fontWeight="800">9</text>
        </svg>
      );

    case 'blog':
      return (
        <svg {...commonProps}>
          <rect x="24" y="28" width="112" height="104" rx="20" fill="#5546E8" opacity="0.18" />
          <rect x="32" y="22" width="96" height="104" rx="18" fill="#191B24" />
          <rect x="46" y="42" width="68" height="12" rx="6" fill="#FF7628" />
          <rect x="46" y="64" width="54" height="8" rx="4" fill="#9AA3B8" />
          <rect x="46" y="80" width="62" height="8" rx="4" fill="#9AA3B8" />
          <rect x="46" y="96" width="44" height="8" rx="4" fill="#06B6D4" />
        </svg>
      );

    case '404':
      return (
        <svg {...commonProps}>
          <circle cx="80" cy="80" r="58" fill="#FF7628" opacity="0.14" />
          <rect x="28" y="44" width="104" height="72" rx="20" fill="#191B24" stroke="#5546E8" strokeWidth="4" />
          <text x="80" y="90" textAnchor="middle" fill="#FFFFFF" fontSize="30" fontWeight="800">404</text>
        </svg>
      );

    default:
      return (
        <svg {...commonProps}>
          <rect x="24" y="24" width="112" height="112" rx="24" fill="#5546E8" opacity="0.18" />
          <rect x="34" y="34" width="92" height="92" rx="20" fill="#191B24" />
          <circle cx="80" cy="80" r="24" fill="#FF7628" />
        </svg>
      );
  }
}
