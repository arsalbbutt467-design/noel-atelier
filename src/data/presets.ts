import type {
  BackgroundSettings,
  BackdropId,
  CardBackdrop,
  CardConfig,
  CardFontFamily,
  CardTemplate,
  MessagePreset,
  RecentDesignItem,
  SavedCardRecord,
  TemplateCategory,
} from '../types/card';

export const TEMPLATE_CATEGORIES: TemplateCategory[] = [
  'Classic Christmas',
  'Luxury Christmas',
  'Romantic Christmas',
  'Cute Christmas',
  'Minimal Christmas',
  'Family Christmas',
  'Business Christmas',
  'New Year Celebration',
  'Luxury New Year',
  'Winter Wonderland',
];

export const CARD_FONTS: Array<{
  id: CardFontFamily;
  label: string;
  cssFamily: string;
  canvasFamily: string;
  previewNote: string;
}> = [
  {
    id: 'cormorant',
    label: 'Cormorant',
    cssFamily: '"Cormorant Garamond", Georgia, serif',
    canvasFamily: 'Cormorant Garamond, Georgia, serif',
    previewNote: 'Editorial serif',
  },
  {
    id: 'playfair',
    label: 'Playfair',
    cssFamily: '"Playfair Display", Georgia, serif',
    canvasFamily: 'Playfair Display, Georgia, serif',
    previewNote: 'Classic display',
  },
  {
    id: 'cinzel',
    label: 'Cinzel',
    cssFamily: '"Cinzel", Georgia, serif',
    canvasFamily: 'Cinzel, Georgia, serif',
    previewNote: 'Formal engraved',
  },
  {
    id: 'great-vibes',
    label: 'Calligraphy',
    cssFamily: '"Great Vibes", "Cormorant Garamond", cursive',
    canvasFamily: 'Great Vibes, Georgia, serif',
    previewNote: 'Handwritten script',
  },
  {
    id: 'dm-sans',
    label: 'Modern Sans',
    cssFamily: '"DM Sans", -apple-system, sans-serif',
    canvasFamily: 'DM Sans, Arial, sans-serif',
    previewNote: 'Minimal clean',
  },
];

export const TEXT_COLOR_SWATCHES = [
  { label: 'Warm Ivory', hex: '#FBF9F4' },
  { label: 'Champagne', hex: '#F2D9A6' },
  { label: 'Soft Silver', hex: '#E6EDF2' },
  { label: 'Rose Mist', hex: '#F6E1E4' },
  { label: 'Mint Frost', hex: '#E1F1EC' },
  { label: 'Antique Gold', hex: '#D8B26E' },
];

export const ACCENT_COLOR_SWATCHES = [
  { label: 'Champagne Gold', hex: '#EBD09C' },
  { label: 'Burnished Brass', hex: '#D8B26E' },
  { label: 'Rose Gold', hex: '#E4B3A4' },
  { label: 'Emerald Frost', hex: '#8CC9B0' },
  { label: 'Ice Blue', hex: '#B4D6EC' },
  { label: 'Warm Pearl', hex: '#F6F2E8' },
];

export const SITE_BACKGROUNDS = {
  heroChristmasTree: `${import.meta.env.BASE_URL}src/assets/images/hero_grand_christmas_tree_1797724161493.jpg`,
  studioWinterLodge: `${import.meta.env.BASE_URL}src/assets/images/studio_winter_lodge_bg_1797724158903.jpg`,
  midnightAlpine: `${import.meta.env.BASE_URL}src/assets/images/midnight_alpine_christmas_1797710822192.jpg`,
  firesideGold: `${import.meta.env.BASE_URL}src/assets/images/fireside_gold_christmas_1797710822250.jpg`,
  champagneNewYear: `${import.meta.env.BASE_URL}src/assets/images/champagne_new_year_1797710824998.jpg`,
  winterBotanical: `${import.meta.env.BASE_URL}src/assets/images/winter_botanical_frost_1797710824711.jpg`,
};

export const DEFAULT_BG_SETTINGS: BackgroundSettings = {
  brightness: 100,
  overlayOpacity: 42,
  blur: 0,
  position: 'center',
};

// All photographic backdrops resolve cleanly via import.meta.env.BASE_URL
// so they work identically locally, on Cloud Run, and on GitHub Pages (/noel-atelier/).
export const CARD_BACKDROPS: CardBackdrop[] = [
  {
    id: 'hero-christmas-tree',
    name: 'Grand Christmas Tree',
    kind: 'photo',
    description: 'Towering snow-dusted evergreen tree lit with champagne fairy lights.',
    imageUrl: SITE_BACKGROUNDS.heroChristmasTree,
    fallbackGradient:
      'radial-gradient(circle at 65% 40%, #1d4060 0%, #0b1c2d 55%, #050b12 100%)',
    scrimClass: 'bg-gradient-to-b from-[#040B14]/35 via-[#040B14]/30 to-[#040B14]/68',
    defaultAccentHex: '#F2D9A2',
    bulbPalette: ['#FFE6B0', '#F5C469', '#FFF2D6'],
  },
  {
    id: 'winter-lodge',
    name: 'Moonlit Winter Lodge',
    kind: 'photo',
    description: 'Deep snowy pine valley with moonlit mist and glowing cabin lanterns.',
    imageUrl: SITE_BACKGROUNDS.studioWinterLodge,
    fallbackGradient:
      'radial-gradient(circle at 50% 30%, #1c354c 0%, #0b1826 55%, #050b12 100%)',
    scrimClass: 'bg-gradient-to-b from-[#040A12]/42 via-[#040A12]/36 to-[#040A12]/72',
    defaultAccentHex: '#EBD09C',
    bulbPalette: ['#E8F4FF', '#FFE6B0', '#FFFFFF'],
  },
  {
    id: 'midnight-alpine',
    name: 'Midnight Alpine',
    kind: 'photo',
    description: 'Snow-covered evergreens at blue hour with soft amber cabin glow.',
    imageUrl: SITE_BACKGROUNDS.midnightAlpine,
    fallbackGradient:
      'radial-gradient(circle at 50% 35%, #1d3650 0%, #0d1d2e 54%, #060c13 100%)',
    scrimClass: 'bg-gradient-to-b from-[#060C14]/45 via-[#060C14]/35 to-[#060C14]/70',
    defaultAccentHex: '#EBD09C',
    bulbPalette: ['#FFE6B0', '#F5C469', '#FFF2D6'],
  },
  {
    id: 'fireside-gold',
    name: 'Fireside Gold',
    kind: 'photo',
    description: 'Deep emerald pine garland framed by warm matte gold ornaments.',
    imageUrl: SITE_BACKGROUNDS.firesideGold,
    fallbackGradient:
      'radial-gradient(circle at 50% 45%, #14362a 0%, #0a1b14 58%, #050b08 100%)',
    scrimClass:
      'bg-[radial-gradient(circle_at_center,rgba(5,16,12,0.45)_0%,rgba(4,9,7,0.68)_100%)]',
    defaultAccentHex: '#E3C382',
    bulbPalette: ['#FFD98E', '#F0B857', '#FFF0CF'],
  },
  {
    id: 'champagne-new-year',
    name: 'Champagne Midnight',
    kind: 'photo',
    description: 'Obsidian night sky illuminated by golden champagne fireworks.',
    imageUrl: SITE_BACKGROUNDS.champagneNewYear,
    fallbackGradient:
      'radial-gradient(circle at 50% 25%, #2e2519 0%, #111317 56%, #06080b 100%)',
    scrimClass: 'bg-gradient-to-b from-[#06090D]/42 via-[#06090D]/36 to-[#06090D]/70',
    defaultAccentHex: '#EFD08C',
    bulbPalette: ['#FFE9B8', '#E9C46A', '#FFFFFF'],
  },
  {
    id: 'winter-botanical',
    name: 'Nordic Slate',
    kind: 'photo',
    description: 'Frosted cedar and silver eucalyptus resting on dark slate stone.',
    imageUrl: SITE_BACKGROUNDS.winterBotanical,
    fallbackGradient:
      'radial-gradient(circle at 50% 45%, #242e35 0%, #11181d 60%, #080c10 100%)',
    scrimClass:
      'bg-[radial-gradient(circle_at_center,rgba(8,13,18,0.52)_0%,rgba(6,10,14,0.72)_100%)]',
    defaultAccentHex: '#E8D2A4',
    bulbPalette: ['#FFF1D0', '#E8C57B', '#FDE9BE'],
  },
  {
    id: 'emerald-velvet',
    name: 'Emerald Velvet',
    kind: 'gradient',
    description: 'Deep jewel-tone evergreen gradient with soft brass warmth.',
    fallbackGradient:
      'radial-gradient(ellipse at 50% 18%, #18513e 0%, #0a261d 48%, #04100c 100%)',
    scrimClass: 'bg-gradient-to-b from-[#040E0A]/22 via-transparent to-[#040E0A]/52',
    defaultAccentHex: '#EBD09C',
    bulbPalette: ['#FFE4A8', '#E8BD67', '#FFF4DC'],
  },
  {
    id: 'crimson-hearth',
    name: 'Crimson Hearth',
    kind: 'gradient',
    description: 'Rich burgundy candlelight ambiance for romantic and classic cards.',
    fallbackGradient:
      'radial-gradient(ellipse at 50% 30%, #5c1b29 0%, #2b0e15 54%, #110508 100%)',
    scrimClass: 'bg-gradient-to-b from-[#120508]/20 via-transparent to-[#0E0407]/55',
    defaultAccentHex: '#F0C7B4',
    bulbPalette: ['#FFE3C2', '#F2B880', '#FFF2DF'],
  },
  {
    id: 'aurora-frost',
    name: 'Aurora Navy',
    kind: 'animated',
    description: 'Midnight blue sky kissed by softly drifting winter aurora curtains.',
    fallbackGradient:
      'radial-gradient(ellipse at 25% 22%, rgba(44,142,135,0.5) 0%, transparent 55%), radial-gradient(ellipse at 80% 30%, rgba(56,102,168,0.46) 0%, transparent 55%), linear-gradient(180deg, #061221 0%, #0b2034 55%, #050c15 100%)',
    scrimClass: 'bg-gradient-to-b from-[#050C14]/30 via-transparent to-[#050C14]/56',
    defaultAccentHex: '#B6DCEE',
    bulbPalette: ['#E8F6FF', '#FFEBC2', '#C5E4F3'],
  },
  {
    id: 'obsidian-gala',
    name: 'Obsidian Gala',
    kind: 'animated',
    description: 'Tailored dark navy-black stage with subtle champagne luminescence.',
    fallbackGradient:
      'radial-gradient(circle at 50% 0%, rgba(216,178,110,0.28) 0%, transparent 50%), linear-gradient(180deg, #0e141c 0%, #070b10 65%, #040609 100%)',
    scrimClass: 'bg-gradient-to-b from-[#05080D]/16 via-transparent to-[#040609]/58',
    defaultAccentHex: '#F0D59D',
    bulbPalette: ['#FFF0C8', '#DFB868', '#FFFFFF'],
  },
];

export const OCCASION_OPTIONS = [
  'Merry Christmas',
  'Happy New Year',
  'Season’s Greetings',
  'Happy Holidays',
  'Warmest Wishes',
  'Joy to the World',
];

export const MESSAGE_PRESETS: MessagePreset[] = [
  {
    id: 'warm-christmas',
    label: 'Classic',
    occasion: 'Merry Christmas',
    text: 'Wishing you quiet snowfall, glowing lights, and a home filled with warmth and laughter. May the year ahead bring gentle joy and unforgettable memories.',
  },
  {
    id: 'new-year-toast',
    label: 'New Year',
    occasion: 'Happy New Year',
    text: 'Here is to bold new beginnings, peaceful mornings, and dreams that finally take shape. May 2027 be your brightest and happiest chapter yet.',
  },
  {
    id: 'romantic-note',
    label: 'Romantic',
    occasion: 'Merry Christmas',
    text: 'Every winter feels warmer with you beside me. Thank you for filling this year with laughter, calm, and a thousand little moments I will always keep.',
  },
  {
    id: 'client-note',
    label: 'Business',
    occasion: 'Season’s Greetings',
    text: 'Thank you for your trust and partnership throughout the year. Wishing you and your team a restful holiday season and continued success in 2027.',
  },
  {
    id: 'grateful-friend',
    label: 'Friendship',
    occasion: 'Happy Holidays',
    text: 'Grateful for every laugh, late conversation, and memory we shared this year. Sending warm wishes across the miles this holiday season.',
  },
  {
    id: 'family-home',
    label: 'Family',
    occasion: 'Merry Christmas',
    text: 'Home is brighter because of you. May our table stay full of stories, warm cocoa, and moments we will cherish for years to come.',
  },
];

const BASE_DEFAULTS = {
  recipient: 'Emma',
  sender: 'Daniel & Family',
  subtitle: 'December 2026',
  insideNote:
    'May peace follow you into every quiet morning, and may the New Year bring fresh laughter, good health, and memories worth keeping forever.',
  bgSettings: { ...DEFAULT_BG_SETTINGS },
  fontWeight: 500 as const,
  fontSize: 'standard' as const,
  letterSpacing: 'normal' as const,
  textShadow: true,
  textRotation: 0,
  textAlign: 'center' as const,
  aurora: false,
  glow: true,
  animationsEnabled: true,
  performanceMode: 'standard' as const,
  envelopeReveal: true,
  extraTexts: [],
  stickers: [],
};

export const DEFAULT_CARD_CONFIG: CardConfig = {
  ...BASE_DEFAULTS,
  templateId: 'classic-grand-tree',
  occasion: 'Merry Christmas',
  message: MESSAGE_PRESETS[0].text,
  backdrop: 'hero-christmas-tree',
  fontFamily: 'cormorant',
  textColor: '#FBF9F4',
  accentColor: '#F2D9A2',
  snow: 'gentle',
  lights: true,
  sparkles: true,
  fireworks: false,
  aurora: true,
  bgSettings: {
    brightness: 92,
    overlayOpacity: 40,
    blur: 0,
    position: 'center',
  },
};

export const CARD_TEMPLATES: CardTemplate[] = [
  // Classic Christmas (3)
  {
    id: 'classic-grand-tree',
    name: 'Grand Tree Twilight',
    category: 'Classic Christmas',
    description: 'Glowing evergreen Christmas tree inside a snowy midnight pine valley.',
    config: {
      ...DEFAULT_CARD_CONFIG,
      templateId: 'classic-grand-tree',
      backdrop: 'hero-christmas-tree',
      stickers: [
        { id: 'st-1', stickerId: 'gold-star', x: 14, y: 20, size: 34, rotation: -8, color: '#F2D9A2' },
      ],
    },
  },
  {
    id: 'classic-midnight-alpine',
    name: 'Midnight Alpine',
    category: 'Classic Christmas',
    description: 'Blue-hour pine forest with warm cabin glow and soft snowfall.',
    config: {
      ...DEFAULT_CARD_CONFIG,
      templateId: 'classic-midnight-alpine',
      occasion: 'Merry Christmas',
      subtitle: 'December 2026',
      backdrop: 'midnight-alpine',
      fontFamily: 'cormorant',
      textColor: '#FBF9F4',
      accentColor: '#EBD09C',
      snow: 'gentle',
      lights: true,
      sparkles: true,
      fireworks: false,
      aurora: false,
    },
  },
  {
    id: 'classic-victorian-crimson',
    name: 'Victorian Crimson',
    category: 'Classic Christmas',
    description: 'Deep burgundy parlor atmosphere with engraved gold serif styling.',
    config: {
      ...DEFAULT_CARD_CONFIG,
      templateId: 'classic-victorian-crimson',
      occasion: 'Joy to the World',
      subtitle: 'December 2026',
      message:
        'Sending timeless wishes for a merry Christmas filled with cherished carols, warm tea, and the gentle company of those you love most.',
      backdrop: 'crimson-hearth',
      fontFamily: 'cinzel',
      letterSpacing: 'wide',
      textColor: '#FBF9F4',
      accentColor: '#E8C589',
      snow: 'gentle',
      lights: true,
      sparkles: true,
      fireworks: false,
      aurora: false,
    },
  },

  // Luxury Christmas (3)
  {
    id: 'luxury-fireside-gold',
    name: 'Fireside Gold',
    category: 'Luxury Christmas',
    description: 'Signature emerald pine wreath accented with burnished gold lettering.',
    config: {
      ...DEFAULT_CARD_CONFIG,
      templateId: 'luxury-fireside-gold',
      occasion: 'Merry Christmas',
      subtitle: 'Winter Edition · 2026',
      message:
        'May your holidays shine with quiet luxury, timeless joy, and the unforgettable warmth of good company.',
      backdrop: 'fireside-gold',
      fontFamily: 'cormorant',
      textColor: '#FBF9F4',
      accentColor: '#D8B26E',
      snow: 'gentle',
      lights: true,
      sparkles: true,
      fireworks: false,
      aurora: false,
    },
  },
  {
    id: 'luxury-emerald-velvet',
    name: 'Emerald Velvet',
    category: 'Luxury Christmas',
    description: 'Rich jewel-toned emerald canvas with formal Cinzel gold framing.',
    config: {
      ...DEFAULT_CARD_CONFIG,
      templateId: 'luxury-emerald-velvet',
      occasion: 'Season’s Greetings',
      subtitle: 'With Distinction',
      message:
        'Wishing you an extraordinary holiday season wrapped in peace, gratitude, and golden moments worth savoring.',
      backdrop: 'emerald-velvet',
      fontFamily: 'cinzel',
      letterSpacing: 'wide',
      textColor: '#F2D9A6',
      accentColor: '#EBD09C',
      snow: 'off',
      lights: true,
      sparkles: true,
      fireworks: false,
      aurora: false,
    },
  },
  {
    id: 'luxury-noir-brass',
    name: 'Noir Brass Edition',
    category: 'Luxury Christmas',
    description: 'High-contrast obsidian backdrop with luminous champagne sparkle.',
    config: {
      ...DEFAULT_CARD_CONFIG,
      templateId: 'luxury-noir-brass',
      occasion: 'Merry Christmas',
      subtitle: 'Private Edition',
      message:
        'Under quiet winter skies, may every wish of yours find its brightest path home this Christmas.',
      backdrop: 'obsidian-gala',
      fontFamily: 'playfair',
      textColor: '#F6F2E8',
      accentColor: '#EBD09C',
      snow: 'gentle',
      lights: false,
      sparkles: true,
      fireworks: false,
      aurora: false,
    },
  },

  // Romantic Christmas (2)
  {
    id: 'romantic-mistletoe-rose',
    name: 'Mistletoe Rose',
    category: 'Romantic Christmas',
    description: 'Velvet crimson glow paired with delicate handwritten calligraphy.',
    config: {
      ...DEFAULT_CARD_CONFIG,
      templateId: 'romantic-mistletoe-rose',
      occasion: 'Merry Christmas',
      recipient: 'Claire',
      sender: 'Always yours, Liam',
      subtitle: 'Under the Mistletoe',
      message: MESSAGE_PRESETS[2].text,
      backdrop: 'crimson-hearth',
      fontFamily: 'great-vibes',
      fontWeight: 400,
      textColor: '#F6E1E4',
      accentColor: '#E4B3A4',
      snow: 'gentle',
      lights: true,
      sparkles: true,
      fireworks: false,
      aurora: false,
      stickers: [
        { id: 'st-h1', stickerId: 'heart', x: 84, y: 24, size: 32, rotation: 10, color: '#E4B3A4' },
      ],
    },
  },
  {
    id: 'romantic-starlight-two',
    name: 'Starlight for Two',
    category: 'Romantic Christmas',
    description: 'Moonlit winter lodge mist with flowing script and drifting snow.',
    overlayTint: 'rgba(32, 18, 38, 0.25)',
    config: {
      ...DEFAULT_CARD_CONFIG,
      templateId: 'romantic-starlight-two',
      occasion: 'Merry Christmas',
      recipient: 'My Love',
      sender: 'Forever yours',
      subtitle: 'December 2026',
      message:
        'No gift under the tree compares to waking up beside you on a snowy morning. Here is to our next hundred Christmases together.',
      backdrop: 'winter-lodge',
      fontFamily: 'great-vibes',
      fontWeight: 400,
      textColor: '#FBF9F4',
      accentColor: '#E4B3A4',
      snow: 'heavy',
      lights: true,
      sparkles: true,
      fireworks: false,
      aurora: true,
    },
  },

  // Cute Christmas (2)
  {
    id: 'cute-cocoa-eve',
    name: 'Hot Cocoa & Snow',
    category: 'Cute Christmas',
    description: 'Cozy cheerful greeting with heavy falling snow and glowing lights.',
    overlayTint: 'rgba(62, 34, 18, 0.2)',
    config: {
      ...DEFAULT_CARD_CONFIG,
      templateId: 'cute-cocoa-eve',
      occasion: 'Merry Christmas',
      recipient: 'Maya',
      sender: 'Hugs, Chloe',
      subtitle: 'Cookies & Cocoa',
      message:
        'Wishing you extra marshmallows in your cocoa, cozy wool socks, zero cold toes, and the happiest holiday giggle-filled days!',
      backdrop: 'fireside-gold',
      fontFamily: 'dm-sans',
      textColor: '#FBF9F4',
      accentColor: '#F2D9A6',
      snow: 'heavy',
      lights: true,
      sparkles: true,
      fireworks: false,
      aurora: false,
      stickers: [
        { id: 'st-c1', stickerId: 'holly', x: 16, y: 78, size: 42, rotation: -12, color: '#8CC9B0' },
      ],
    },
  },
  {
    id: 'cute-snowman-postcard',
    name: 'Snowy Postcard',
    category: 'Cute Christmas',
    description: 'Playful aurora blue snowstorm framed with bright twinkling bulbs.',
    config: {
      ...DEFAULT_CARD_CONFIG,
      templateId: 'cute-snowman-postcard',
      occasion: 'Happy Holidays',
      recipient: 'Noah & Mia',
      sender: 'With lots of cheer, Sam',
      subtitle: 'North Pole Express',
      message:
        'Sending a flurry of snowballs, candy canes, and big holiday smiles straight to your doorstep. Have a magically fun season!',
      backdrop: 'aurora-frost',
      fontFamily: 'playfair',
      textColor: '#E6EDF2',
      accentColor: '#B4D6EC',
      snow: 'heavy',
      lights: true,
      sparkles: false,
      fireworks: false,
      aurora: true,
    },
  },

  // Minimal Christmas (2)
  {
    id: 'minimal-nordic-slate',
    name: 'Nordic Slate',
    category: 'Minimal Christmas',
    description: 'Frosted botanical stone backdrop with restrained editorial typography.',
    config: {
      ...DEFAULT_CARD_CONFIG,
      templateId: 'minimal-nordic-slate',
      occasion: 'Season’s Greetings',
      subtitle: 'Winter 2026',
      message: 'Warmth, stillness, and good light for the winter days ahead.',
      backdrop: 'winter-botanical',
      fontFamily: 'cormorant',
      textColor: '#F6F2E8',
      accentColor: '#E8D2A4',
      snow: 'gentle',
      lights: false,
      sparkles: false,
      fireworks: false,
      aurora: false,
    },
  },
  {
    id: 'minimal-quiet-pine',
    name: 'Quiet Ivory Pine',
    category: 'Minimal Christmas',
    description: 'Modern left-aligned sans typography over a calm emerald backdrop.',
    config: {
      ...DEFAULT_CARD_CONFIG,
      templateId: 'minimal-quiet-pine',
      occasion: 'Warmest Wishes',
      subtitle: '2026 — 2027',
      message:
        'Wishing you simple joys, unhurried mornings, and a peaceful start to the new year.',
      backdrop: 'emerald-velvet',
      fontFamily: 'dm-sans',
      textColor: '#E1F1EC',
      accentColor: '#8CC9B0',
      textAlign: 'left',
      snow: 'off',
      lights: false,
      sparkles: false,
      fireworks: false,
      aurora: false,
    },
  },

  // Family Christmas (2)
  {
    id: 'family-warm-hearth',
    name: 'Warm Hearth Gathering',
    category: 'Family Christmas',
    description: 'Generous family card layout with sparkling ornaments and lights.',
    config: {
      ...DEFAULT_CARD_CONFIG,
      templateId: 'family-warm-hearth',
      occasion: 'Merry Christmas',
      recipient: 'The Miller Family',
      sender: 'Love, Sarah, David & Leo',
      subtitle: 'From Our Home to Yours',
      message: MESSAGE_PRESETS[5].text,
      backdrop: 'fireside-gold',
      fontFamily: 'cormorant',
      textColor: '#FBF9F4',
      accentColor: '#EBD09C',
      snow: 'gentle',
      lights: true,
      sparkles: true,
      fireworks: false,
      aurora: false,
    },
  },
  {
    id: 'family-evergreen-cabin',
    name: 'Evergreen Lodge',
    category: 'Family Christmas',
    description: 'Snowy alpine lodge valley evoking cozy cabin holidays together.',
    config: {
      ...DEFAULT_CARD_CONFIG,
      templateId: 'family-evergreen-cabin',
      occasion: 'Happy Holidays',
      recipient: 'Mom & Dad',
      sender: 'With all our love, Hannah & Ben',
      subtitle: 'Winter 2026',
      message:
        'Thank you for every warm meal, bedtime story, and holiday tradition you built for us. We cannot wait to celebrate together again soon.',
      backdrop: 'winter-lodge',
      fontFamily: 'playfair',
      textColor: '#FBF9F4',
      accentColor: '#F2D9A6',
      snow: 'heavy',
      lights: true,
      sparkles: false,
      fireworks: false,
      aurora: false,
    },
  },

  // Business Christmas (2)
  {
    id: 'business-executive-midnight',
    name: 'Executive Midnight',
    category: 'Business Christmas',
    description: 'Tailored corporate greeting designed for clients, founders, and teams.',
    config: {
      ...DEFAULT_CARD_CONFIG,
      templateId: 'business-executive-midnight',
      occasion: 'Season’s Greetings',
      recipient: 'Valued Partners',
      sender: 'Northstar Advisory Group',
      subtitle: 'Annual Appreciation · 2026',
      message: MESSAGE_PRESETS[3].text,
      backdrop: 'obsidian-gala',
      fontFamily: 'cinzel',
      letterSpacing: 'wide',
      textColor: '#F6F2E8',
      accentColor: '#D8B26E',
      snow: 'off',
      lights: false,
      sparkles: true,
      fireworks: false,
      aurora: false,
      envelopeReveal: false,
    },
  },
  {
    id: 'business-atelier-partner',
    name: 'Atelier Partner Card',
    category: 'Business Christmas',
    description: 'Refined botanical stone card ideal for design studios and agencies.',
    config: {
      ...DEFAULT_CARD_CONFIG,
      templateId: 'business-atelier-partner',
      occasion: 'Season’s Greetings',
      recipient: 'Elena & Team',
      sender: 'Atelier Studio',
      subtitle: 'Thank You for 2026',
      message:
        'It has been a pleasure collaborating with you this year. Wishing your entire organization a restorative holiday break and an inspiring 2027.',
      backdrop: 'winter-botanical',
      fontFamily: 'dm-sans',
      textColor: '#F6F2E8',
      accentColor: '#EBD09C',
      textAlign: 'left',
      snow: 'gentle',
      lights: false,
      sparkles: false,
      fireworks: false,
      aurora: false,
      envelopeReveal: false,
    },
  },

  // New Year Celebration (2)
  {
    id: 'nye-champagne-midnight',
    name: 'Champagne Midnight',
    category: 'New Year Celebration',
    description: 'Golden fireworks bursting over obsidian water with sparkling embers.',
    config: {
      ...DEFAULT_CARD_CONFIG,
      templateId: 'nye-champagne-midnight',
      occasion: 'Happy New Year',
      recipient: 'Liam & Sophie',
      sender: 'Hannah & Tom',
      subtitle: 'Welcome 2027',
      message: MESSAGE_PRESETS[1].text,
      backdrop: 'champagne-new-year',
      fontFamily: 'cormorant',
      textColor: '#FBF9F4',
      accentColor: '#EFD08C',
      snow: 'off',
      lights: true,
      sparkles: true,
      fireworks: true,
      aurora: false,
      stickers: [
        { id: 'st-ny1', stickerId: 'champagne', x: 84, y: 76, size: 42, rotation: 6, color: '#F0D59D' },
      ],
    },
  },
  {
    id: 'nye-midnight-countdown',
    name: 'Midnight Countdown',
    category: 'New Year Celebration',
    description: 'Festive midnight celebration with live fireworks and aurora shimmer.',
    overlayTint: 'rgba(12, 22, 38, 0.2)',
    config: {
      ...DEFAULT_CARD_CONFIG,
      templateId: 'nye-midnight-countdown',
      occasion: 'Happy New Year',
      recipient: 'Alex',
      sender: 'Cheers, Jordan',
      subtitle: 'Cheers to 2027',
      message:
        'Raise a glass to wild adventures, bold goals, and great friends by your side. May every month of 2027 surprise you in the best ways!',
      backdrop: 'aurora-frost',
      fontFamily: 'playfair',
      textColor: '#FBF9F4',
      accentColor: '#F0D59D',
      snow: 'off',
      lights: true,
      sparkles: true,
      fireworks: true,
      aurora: true,
    },
  },

  // Luxury New Year (2)
  {
    id: 'luxury-nye-golden-gala',
    name: 'Golden Gala 2027',
    category: 'Luxury New Year',
    description: 'Black-tie champagne invitation aesthetic with formal serif accents.',
    config: {
      ...DEFAULT_CARD_CONFIG,
      templateId: 'luxury-nye-golden-gala',
      occasion: 'Happy New Year',
      recipient: 'Victoria',
      sender: 'The Sterling Family',
      subtitle: 'MMXXVII',
      message:
        'Wishing you an extraordinary year defined by good health, quiet confidence, flourishing ambitions, and evenings filled with celebration.',
      backdrop: 'obsidian-gala',
      fontFamily: 'cinzel',
      letterSpacing: 'airy',
      textColor: '#F2D9A6',
      accentColor: '#EBD09C',
      snow: 'off',
      lights: false,
      sparkles: true,
      fireworks: true,
      aurora: false,
    },
  },
  {
    id: 'luxury-nye-obsidian-toast',
    name: 'Obsidian Toast',
    category: 'Luxury New Year',
    description: 'Dramatic fireworks photography paired with luminous ivory calligraphy.',
    config: {
      ...DEFAULT_CARD_CONFIG,
      templateId: 'luxury-nye-obsidian-toast',
      occasion: 'Happy New Year',
      recipient: 'Olivia & Marcus',
      sender: 'With warm regards, Sophia',
      subtitle: 'New Year’s Eve · 2027',
      message:
        'May the first toast of midnight mark the beginning of your most radiant, peaceful, and rewarding year yet.',
      backdrop: 'champagne-new-year',
      fontFamily: 'great-vibes',
      fontWeight: 400,
      textColor: '#FBF9F4',
      accentColor: '#EBD09C',
      snow: 'off',
      lights: false,
      sparkles: true,
      fireworks: true,
      aurora: false,
    },
  },

  // Winter Wonderland (2)
  {
    id: 'winter-frost-aurora',
    name: 'Frost & Aurora',
    category: 'Winter Wonderland',
    description: 'Northern lights navy shimmer paired with swirling crystal snowfall.',
    config: {
      ...DEFAULT_CARD_CONFIG,
      templateId: 'winter-frost-aurora',
      occasion: 'Warmest Wishes',
      recipient: 'Freya',
      sender: 'With love, Lukas',
      subtitle: 'Winter Solstice',
      message:
        'May the quiet magic of winter bring clarity, gentle rest, and silver-lined mornings until spring returns.',
      backdrop: 'aurora-frost',
      fontFamily: 'cormorant',
      textColor: '#E6EDF2',
      accentColor: '#B4D6EC',
      snow: 'heavy',
      lights: false,
      sparkles: true,
      fireworks: false,
      aurora: true,
      stickers: [
        { id: 'st-w1', stickerId: 'snowflake', x: 84, y: 22, size: 38, rotation: 15, color: '#DCEEF8' },
      ],
    },
  },
  {
    id: 'winter-crystal-snowfall',
    name: 'Crystal Snowfall',
    category: 'Winter Wonderland',
    description: 'Botanical frosted cedar enhanced with soft blue tint and drifting flakes.',
    overlayTint: 'rgba(12, 26, 38, 0.25)',
    config: {
      ...DEFAULT_CARD_CONFIG,
      templateId: 'winter-crystal-snowfall',
      occasion: 'Happy Holidays',
      recipient: 'Amelia',
      sender: 'Grace & Oliver',
      subtitle: 'First Snow · 2026',
      message:
        'Thinking of you beneath falling snow and wishing you a season filled with peace, beauty, and cozy winter afternoons.',
      backdrop: 'winter-botanical',
      fontFamily: 'playfair',
      textColor: '#E6EDF2',
      accentColor: '#B4D6EC',
      snow: 'heavy',
      lights: true,
      sparkles: true,
      fireworks: false,
      aurora: false,
    },
  },
];

const NOW = Date.now();

export const INITIAL_SAVED_CARDS: SavedCardRecord[] = [
  {
    id: 'seed-emma',
    clientLabel: 'Emma Carter',
    status: 'delivered',
    createdAt: NOW - 1000 * 60 * 60 * 14,
    updatedAt: NOW - 1000 * 60 * 60 * 12,
    config: CARD_TEMPLATES[0].config,
  },
  {
    id: 'seed-liam',
    clientLabel: 'Liam & Sophie NYE',
    status: 'draft',
    createdAt: NOW - 1000 * 60 * 60 * 3,
    updatedAt: NOW - 1000 * 60 * 60 * 3,
    config: CARD_TEMPLATES[16].config,
  },
  {
    id: 'seed-apex',
    clientLabel: 'Executive Partner Card',
    status: 'draft',
    createdAt: NOW - 1000 * 60 * 60 * 1,
    updatedAt: NOW - 1000 * 60 * 60 * 1,
    config: CARD_TEMPLATES[14].config,
  },
];

export const INITIAL_RECENTS: RecentDesignItem[] = [
  {
    id: 'rec-tree',
    label: 'Grand Tree Twilight',
    timestamp: NOW - 1000 * 60 * 25,
    config: CARD_TEMPLATES[0].config,
  },
  {
    id: 'rec-nye',
    label: 'Champagne Midnight',
    timestamp: NOW - 1000 * 60 * 80,
    config: CARD_TEMPLATES[16].config,
  },
];

export const SELLER_KIT = {
  fiverrTitle:
    'I will create a custom animated Christmas and New Year greeting card website link',
  upworkTitle:
    'Bespoke Animated Holiday Greeting Card Webpage (Custom Name, Snow, Lights, QR & PNG)',
  pricingTiers: [
    {
      name: 'Basic',
      price: '$10',
      turnaround: '24 hr delivery',
      features: [
        '1 custom animated live card link + QR code',
        'Recipient name, message & sender signature',
        'Falling snow, fairy lights & PNG export',
      ],
    },
    {
      name: 'Standard',
      price: '$25',
      turnaround: '12 hr delivery',
      features: [
        '3 custom cards with front & inside messages',
        'Wax-seal envelope reveal & music-box chime',
        'Custom stickers, northern lights, fireworks & PNGs',
      ],
    },
    {
      name: 'Premium',
      price: '$45',
      turnaround: 'Same day',
      features: [
        '10 personalized client or corporate holiday cards',
        'Unique links, QR codes & high-res print layouts',
        'Priority edits & WhatsApp/Facebook share setup',
      ],
    },
  ],
  fiverrDescription: `Make someone smile this holiday season with a private, animated greeting card webpage—no bulky PDFs or generic e-cards.

What you receive:
- A clean, shareable live link + downloadable QR code personalized with your recipient's name (e.g., "Merry Christmas, Emma")
- Choice of 22 luxury templates across Classic, Luxury, Romantic, Cute, Minimal, Family, Business, New Year, and Winter themes
- Front & inside card views with draggable extra text boxes and luxury SVG stickers
- Falling snow, northern lights aurora, twinkling fairy lights, champagne sparkles, and optional New Year fireworks
- High-resolution PNG export (Landscape & Story) + print-ready view included

Simply share the recipient's name, your message, signature, and preferred theme after ordering.`,
  upworkDescription: `I create bespoke, responsive animated Christmas and New Year digital greeting cards for individuals, executives, and small businesses.

Each card is delivered as a zero-login, mobile-friendly web link with QR code that preserves custom typography, stickers, backdrop tuning, messages, and animations right inside the URL—plus crisp PNG exports ready for email signatures or print.

Ideal for:
- Client appreciation & corporate year-end wishes
- Romantic Christmas or New Year’s Eve surprises
- Family holiday letters across international time zones`,
  customerInstructions: [
    'Pick one of the 22 templates or describe your occasion (Christmas, New Year, or Season’s Greetings).',
    'Share the recipient’s name, front greeting, optional inside note, and how to sign the card.',
    'Receive your private animated live link, QR code, and high-res PNG downloads ready for WhatsApp, email, or printing.',
  ],
  faqs: [
    {
      question: 'Are saved cards, favorites, and drafts synced across devices?',
      answer:
        'No. Saved cards, favorite templates, recently used designs, and editor drafts are stored privately in your browser’s localStorage on this device only. Use Export JSON or the Copy Link button to move or share a card across devices.',
    },
    {
      question: 'Do recipients need an account to view a shared card?',
      answer:
        'No. Anyone opening the live link or scanning the QR code sees the full-screen animated greeting card directly in their browser with zero sign-up.',
    },
    {
      question: 'How does the QR code work without an external API?',
      answer:
        'QR codes are generated directly inside your browser using the local qrcode library. Nothing is sent to third-party QR servers.',
    },
    {
      question: 'Does this website collect payments?',
      answer:
        'No. Pricing tiers displayed in the Seller Kit are suggested proposals for your Fiverr or Upwork listings. No checkout or payment processing happens here.',
    },
    {
      question: 'Will all six photographic backdrops load on GitHub Pages?',
      answer:
        'Yes. Every backdrop image resolves via Vite’s import.meta.env.BASE_URL and ships with a matching atmospheric gradient fallback so cards never display broken images.',
    },
  ],
  deliveryMessage: (recipient: string, link: string) =>
    `Hi! Your custom animated holiday card for ${recipient || 'your recipient'} is ready.\n\nOpen the private live link below to preview the envelope reveal, falling snow, twinkling lights, and music-box chime:\n${link}\n\nIt works smoothly on phones, tablets, and desktops—simply share the link whenever you are ready. Let me know if you would like any text or theme adjustments!`,
};

export function getBackdropById(id: BackdropId | string): CardBackdrop {
  return CARD_BACKDROPS.find((b) => b.id === id) || CARD_BACKDROPS[0];
}

export function getFontById(id: CardFontFamily | string) {
  return CARD_FONTS.find((f) => f.id === id) || CARD_FONTS[0];
}
