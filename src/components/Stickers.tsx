import type { StickerId } from '../types/card';

export interface StickerMeta {
  id: StickerId;
  label: string;
  defaultColor: string;
}

export const STICKER_LIBRARY: StickerMeta[] = [
  { id: 'gold-star', label: 'Starburst', defaultColor: '#EBD09C' },
  { id: 'snowflake', label: 'Snowflake', defaultColor: '#DCEEF8' },
  { id: 'holly', label: 'Holly Sprig', defaultColor: '#8CC9B0' },
  { id: 'pine-branch', label: 'Pine Crest', defaultColor: '#90BFA8' },
  { id: 'champagne', label: 'Toast', defaultColor: '#F0D59D' },
  { id: 'wax-seal', label: 'Wax Seal', defaultColor: '#B84A52' },
  { id: 'ornament', label: 'Ornament', defaultColor: '#D8B26E' },
  { id: 'heart', label: 'Heart', defaultColor: '#E4B3A4' },
];

export function StickerGraphic({
  stickerId,
  color,
  size = 44,
}: {
  stickerId: StickerId;
  color: string;
  size?: number;
}) {
  const props = {
    width: size,
    height: size,
    viewBox: '0 0 64 64',
    fill: 'none',
    'aria-hidden': true as const,
  };

  switch (stickerId) {
    case 'gold-star':
      return (
        <svg {...props}>
          <path
            d="M32 4L37.5 24.5L58 32L37.5 39.5L32 60L26.5 39.5L6 32L26.5 24.5L32 4Z"
            fill={color}
            fillOpacity="0.92"
          />
          <circle cx="32" cy="32" r="3.5" fill="#FFFFFF" fillOpacity="0.85" />
        </svg>
      );
    case 'snowflake':
      return (
        <svg {...props}>
          <g stroke={color} strokeWidth="2.4" strokeLinecap="round">
            <line x1="32" y1="6" x2="32" y2="58" />
            <line x1="10" y1="19" x2="54" y2="45" />
            <line x1="54" y1="19" x2="10" y2="45" />
            <polyline points="26,13 32,19 38,13" />
            <polyline points="26,51 32,45 38,51" />
            <polyline points="14,26 20,25 18,18" />
            <polyline points="50,38 44,39 46,46" />
            <polyline points="50,26 44,25 46,18" />
            <polyline points="14,38 20,39 18,46" />
          </g>
          <circle cx="32" cy="32" r="3.5" fill={color} />
        </svg>
      );
    case 'holly':
      return (
        <svg {...props}>
          <path
            d="M32 34C24 22 14 20 8 28C14 34 22 38 32 34Z"
            fill={color}
            fillOpacity="0.88"
          />
          <path
            d="M32 34C40 22 50 20 56 28C50 34 42 38 32 34Z"
            fill={color}
            fillOpacity="0.88"
          />
          <path
            d="M32 34C26 46 28 54 32 58C36 54 38 46 32 34Z"
            fill={color}
            fillOpacity="0.7"
          />
          <circle cx="32" cy="32" r="4.5" fill="#D1545E" />
          <circle cx="27" cy="37" r="3.8" fill="#B8414C" />
          <circle cx="37" cy="37" r="3.8" fill="#E06670" />
        </svg>
      );
    case 'pine-branch':
      return (
        <svg {...props}>
          <g stroke={color} strokeWidth="2.4" strokeLinecap="round">
            <path d="M12 50C22 38 36 24 52 12" />
            <line x1="20" y1="42" x2="14" y2="30" />
            <line x1="20" y1="42" x2="32" y2="46" />
            <line x1="30" y1="32" x2="24" y2="18" />
            <line x1="30" y1="32" x2="44" y2="36" />
            <line x1="40" y1="22" x2="36" y2="10" />
            <line x1="40" y1="22" x2="52" y2="25" />
          </g>
          <circle cx="24" cy="40" r="2.6" fill="#EBD09C" />
          <circle cx="36" cy="28" r="2.6" fill="#EBD09C" />
        </svg>
      );
    case 'champagne':
      return (
        <svg {...props}>
          <g stroke={color} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 14L18 30C17.2 33.4 19.6 37 23 37C26.4 37 28.8 33.4 28 30L24 14H22Z" fill={color} fillOpacity="0.28" />
            <line x1="23" y1="37" x2="23" y2="52" />
            <line x1="17" y1="52" x2="29" y2="52" />
            <path d="M40 14L36 30C35.2 33.4 37.6 37 41 37C44.4 37 46.8 33.4 46 30L42 14H40Z" fill={color} fillOpacity="0.28" />
            <line x1="41" y1="37" x2="41" y2="52" />
            <line x1="35" y1="52" x2="47" y2="52" />
          </g>
          <circle cx="32" cy="10" r="2.2" fill="#FFF4D8" />
          <circle cx="29" cy="17" r="1.4" fill={color} />
          <circle cx="35" cy="16" r="1.4" fill={color} />
        </svg>
      );
    case 'wax-seal':
      return (
        <svg {...props}>
          <circle cx="32" cy="32" r="23" fill={color} fillOpacity="0.92" />
          <circle cx="32" cy="32" r="17" stroke="#F0D59D" strokeOpacity="0.85" strokeWidth="1.8" strokeDasharray="3 2" />
          <path d="M32 21L34.5 29.5L43 32L34.5 34.5L32 43L29.5 34.5L21 32L29.5 29.5L32 21Z" fill="#F0D59D" />
        </svg>
      );
    case 'ornament':
      return (
        <svg {...props}>
          <line x1="32" y1="4" x2="32" y2="14" stroke={color} strokeWidth="2" />
          <rect x="27" y="13" width="10" height="5" rx="1.5" fill={color} />
          <circle cx="32" cy="36" r="18" fill={color} fillOpacity="0.25" stroke={color} strokeWidth="2.4" />
          <path d="M16 36C22 30 42 30 48 36" stroke={color} strokeWidth="1.8" strokeOpacity="0.85" />
          <circle cx="25" cy="28" r="2.4" fill="#FFFFFF" fillOpacity="0.65" />
        </svg>
      );
    case 'heart':
      return (
        <svg {...props}>
          <path
            d="M32 52C32 52 10 38.5 10 23C10 15.8 15.6 11 22 11C26.4 11 30 13.6 32 17C34 13.6 37.6 11 42 11C48.4 11 54 15.8 54 23C54 38.5 32 52 32 52Z"
            fill={color}
            fillOpacity="0.9"
          />
        </svg>
      );
  }
}
