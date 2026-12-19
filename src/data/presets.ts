import type { CardConfig, CardTheme, MessagePreset, SavedCardRecord } from '../types/card';

export const CARD_THEMES: CardTheme[] = [
  {
    id: 'midnight-alpine',
    name: 'Midnight Alpine',
    seasonLabel: 'Christmas · Winter',
    description: 'Snow-covered evergreens at blue hour with soft amber cabin glow.',
    imageUrl: '/src/assets/images/midnight_alpine_christmas_1797710822192.jpg',
    fallbackGradient:
      'radial-gradient(circle at 50% 35%, #1d3247 0%, #0d1a26 52%, #070d12 100%)',
    scrimClass:
      'bg-gradient-to-b from-[#070D12]/55 via-[#070D12]/35 to-[#070D12]/72',
    accentHex: '#EBD09C',
    defaultOccasion: 'Merry Christmas',
    defaultSubtitle: 'December 2026',
    defaultSparkles: false,
    defaultSnow: 'gentle',
    bulbPalette: ['#FFE6B0', '#F5C469', '#FFF2D6'],
  },
  {
    id: 'fireside-gold',
    name: 'Fireside Gold',
    seasonLabel: 'Christmas · Luxury',
    description: 'Deep emerald pine garland framed by warm matte gold ornaments.',
    imageUrl: '/src/assets/images/fireside_gold_christmas_1797710822250.jpg',
    fallbackGradient:
      'radial-gradient(circle at 50% 45%, #163024 0%, #0a1812 58%, #060b09 100%)',
    scrimClass:
      'bg-[radial-gradient(circle_at_center,rgba(6,15,11,0.52)_0%,rgba(5,10,8,0.68)_100%)]',
    accentHex: '#DFBE7E',
    defaultOccasion: 'Merry Christmas',
    defaultSubtitle: 'Season’s Greetings',
    defaultSparkles: true,
    defaultSnow: 'gentle',
    bulbPalette: ['#FFD98E', '#F0B857', '#FFF0CF'],
  },
  {
    id: 'champagne-new-year',
    name: 'Champagne Midnight',
    seasonLabel: 'New Year · Celebration',
    description: 'Obsidian night sky illuminated by golden champagne fireworks.',
    imageUrl: '/src/assets/images/champagne_new_year_1797710824998.jpg',
    fallbackGradient:
      'radial-gradient(circle at 50% 25%, #2a241b 0%, #101215 58%, #06080a 100%)',
    scrimClass:
      'bg-gradient-to-b from-[#07090B]/50 via-[#07090B]/40 to-[#07090B]/70',
    accentHex: '#E9C984',
    defaultOccasion: 'Happy New Year',
    defaultSubtitle: 'Welcome 2027',
    defaultSparkles: true,
    defaultSnow: 'off',
    bulbPalette: ['#FFE9B8', '#E9C46A', '#FFFFFF'],
  },
  {
    id: 'winter-botanical',
    name: 'Nordic Slate',
    seasonLabel: 'Minimal · All Holiday',
    description: 'Frosted cedar and silver eucalyptus resting on matte charcoal slate.',
    imageUrl: '/src/assets/images/winter_botanical_frost_1797710824711.jpg',
    fallbackGradient:
      'radial-gradient(circle at 50% 45%, #252c30 0%, #12171a 60%, #090c0e 100%)',
    scrimClass:
      'bg-[radial-gradient(circle_at_center,rgba(9,13,16,0.58)_0%,rgba(7,10,12,0.72)_100%)]',
    accentHex: '#E8D2A4',
    defaultOccasion: 'Season’s Greetings',
    defaultSubtitle: 'Winter 2026',
    defaultSparkles: false,
    defaultSnow: 'gentle',
    bulbPalette: ['#FFF1D0', '#E8C57B', '#FDE9BE'],
  },
];

export const OCCASION_OPTIONS = [
  'Merry Christmas',
  'Happy New Year',
  'Season’s Greetings',
  'Happy Holidays',
];

export const MESSAGE_PRESETS: MessagePreset[] = [
  {
    id: 'warm-christmas',
    label: 'Warm & Classic',
    occasion: 'Merry Christmas',
    text: 'Wishing you quiet snowfall, glowing lights, and a home filled with warmth and laughter. May the year ahead bring gentle joy and unforgettable memories.',
  },
  {
    id: 'new-year-toast',
    label: 'New Year Toast',
    occasion: 'Happy New Year',
    text: 'Here is to bold new beginnings, peaceful mornings, and dreams that finally take shape. May 2027 be your brightest and happiest chapter yet.',
  },
  {
    id: 'heartfelt-friend',
    label: 'Close Friend',
    occasion: 'Merry Christmas',
    text: 'Grateful beyond words for every laugh, late conversation, and memory we shared this year. Sending you all my warmth across the miles this holiday season.',
  },
  {
    id: 'client-note',
    label: 'Client & Team',
    occasion: 'Season’s Greetings',
    text: 'Thank you for your trust and partnership throughout the year. Wishing you and your family a restful holiday break and a prosperous New Year.',
  },
];

export const DEFAULT_CARD_CONFIG: CardConfig = {
  occasion: 'Merry Christmas',
  recipient: 'Emma',
  sender: 'Daniel & Family',
  subtitle: 'December 2026',
  message:
    'Wishing you quiet snowfall, glowing lights, and a home filled with warmth and laughter. May the year ahead bring gentle joy and unforgettable memories.',
  theme: 'midnight-alpine',
  snow: 'gentle',
  lights: true,
  sparkles: true,
  envelopeReveal: true,
};

export const INITIAL_SAVED_CARDS: SavedCardRecord[] = [
  {
    id: 'seed-emma',
    clientLabel: 'Emma Carter',
    status: 'delivered',
    createdAt: Date.now() - 1000 * 60 * 60 * 14,
    config: {
      occasion: 'Merry Christmas',
      recipient: 'Emma',
      sender: 'Daniel',
      subtitle: 'December 2026',
      message:
        'Wishing you quiet snowfall, glowing lights, and a home filled with warmth and laughter. May the year ahead bring gentle joy and unforgettable memories.',
      theme: 'midnight-alpine',
      snow: 'gentle',
      lights: true,
      sparkles: true,
      envelopeReveal: true,
    },
  },
  {
    id: 'seed-liam',
    clientLabel: 'Liam & Sophie NYE',
    status: 'draft',
    createdAt: Date.now() - 1000 * 60 * 60 * 3,
    config: {
      occasion: 'Happy New Year',
      recipient: 'Liam & Sophie',
      sender: 'Hannah & Tom',
      subtitle: 'Welcome 2027',
      message:
        'Here is to bold new beginnings, peaceful mornings, and dreams that finally take shape. May 2027 be your brightest and happiest chapter yet.',
      theme: 'champagne-new-year',
      snow: 'off',
      lights: true,
      sparkles: true,
      envelopeReveal: true,
    },
  },
];

export const SELLER_KIT = {
  gigTitle:
    'I will create a custom animated Christmas and New Year greeting card website link',
  gigPriceTiers: [
    {
      name: 'Basic',
      price: '$10',
      turnaround: '24 hr delivery',
      details: '1 personalized live card link, custom name & message, falling snow & lights.',
    },
    {
      name: 'Standard',
      price: '$25',
      turnaround: '12 hr delivery',
      details: '3 custom cards for family or friends, wax seal reveal, fireworks & chime toggle.',
    },
    {
      name: 'Premium',
      price: '$45',
      turnaround: 'Same day',
      details: '10 personalized client or family cards with unique links and priority revisions.',
    },
  ],
  gigDescription: `Make someone smile this holiday season with a private, animated greeting card webpage—no bulky PDFs or generic templates.

What you receive:
- A clean, shareable live web link personalized with your recipient's name (for example: "Merry Christmas, Emma")
- Soft falling snow, warm twinkling fairy lights, and optional New Year champagne fireworks
- An interactive wax-seal envelope reveal that opens smoothly on both mobile and desktop
- Optional gentle music-box chime controlled by the recipient
- Instant viewing in any browser with no app download or sign-up required

Just send me the recipient's name, your custom message, your signature, and preferred theme after ordering.`,
  deliveryMessage: (recipient: string, link: string) =>
    `Hi! Your custom animated holiday card for ${recipient || 'your recipient'} is ready.\n\nOpen the private live link below to preview the envelope reveal, falling snow, twinkling lights, and music-box chime:\n${link}\n\nIt works on phones, tablets, and desktops—simply forward the link whenever you are ready. Let me know if you would like any text or theme adjustments!`,
};

export function getThemeById(id: string): CardTheme {
  return CARD_THEMES.find((t) => t.id === id) || CARD_THEMES[0];
}
