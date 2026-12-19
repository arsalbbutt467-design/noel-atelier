export type CardThemeId =
  | 'midnight-alpine'
  | 'fireside-gold'
  | 'champagne-new-year'
  | 'winter-botanical';

export type SnowIntensity = 'off' | 'gentle' | 'heavy';

export interface CardConfig {
  occasion: string;
  recipient: string;
  sender: string;
  subtitle: string;
  message: string;
  theme: CardThemeId;
  snow: SnowIntensity;
  lights: boolean;
  sparkles: boolean;
  envelopeReveal: boolean;
}

export interface CardTheme {
  id: CardThemeId;
  name: string;
  seasonLabel: string;
  description: string;
  imageUrl: string;
  fallbackGradient: string;
  scrimClass: string;
  accentHex: string;
  defaultOccasion: string;
  defaultSubtitle: string;
  defaultSparkles: boolean;
  defaultSnow: SnowIntensity;
  bulbPalette: string[];
}

export interface MessagePreset {
  id: string;
  label: string;
  occasion: string;
  text: string;
}

export interface SavedCardRecord {
  id: string;
  clientLabel: string;
  status: 'draft' | 'delivered';
  createdAt: number;
  config: CardConfig;
}
