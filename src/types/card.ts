export type BackdropId =
  | 'midnight-alpine'
  | 'fireside-gold'
  | 'champagne-new-year'
  | 'winter-botanical'
  | 'hero-christmas-tree'
  | 'winter-lodge'
  | 'emerald-velvet'
  | 'crimson-hearth'
  | 'aurora-frost'
  | 'obsidian-gala';

export type CardFontFamily =
  | 'cormorant'
  | 'playfair'
  | 'cinzel'
  | 'great-vibes'
  | 'dm-sans';

export type CardFontWeight = 400 | 500 | 600 | 700;
export type CardFontSize = 'compact' | 'standard' | 'large' | 'grand';
export type CardLetterSpacing = 'tight' | 'normal' | 'wide' | 'airy';
export type CardTextAlign = 'left' | 'center' | 'right';
export type SnowIntensity = 'off' | 'gentle' | 'heavy';
export type BgPosition = 'center' | 'top' | 'bottom' | 'left' | 'right';
export type PerformanceMode = 'standard' | 'lite';

export type StickerId =
  | 'gold-star'
  | 'snowflake'
  | 'holly'
  | 'pine-branch'
  | 'champagne'
  | 'wax-seal'
  | 'ornament'
  | 'heart';

export type TemplateCategory =
  | 'Classic Christmas'
  | 'Luxury Christmas'
  | 'Romantic Christmas'
  | 'Cute Christmas'
  | 'Minimal Christmas'
  | 'Family Christmas'
  | 'Business Christmas'
  | 'New Year Celebration'
  | 'Luxury New Year'
  | 'Winter Wonderland';

export interface BackgroundSettings {
  brightness: number; // 50 - 140
  overlayOpacity: number; // 0 - 85
  blur: number; // 0 - 16 px
  position: BgPosition;
}

export interface ExtraTextBox {
  id: string;
  text: string;
  x: number; // percentage 0 - 100
  y: number; // percentage 0 - 100
  fontSize: number; // px relative to preview
  color: string;
  fontFamily: CardFontFamily;
  rotation: number; // degrees -45 to 45
}

export interface CardStickerItem {
  id: string;
  stickerId: StickerId;
  x: number; // percentage 0 - 100
  y: number; // percentage 0 - 100
  size: number; // px 28 - 96
  rotation: number; // degrees -45 to 45
  color: string;
}

export interface CardConfig {
  occasion: string;
  recipient: string;
  sender: string;
  subtitle: string;
  message: string;
  insideNote: string;
  backdrop: BackdropId;
  bgSettings: BackgroundSettings;
  templateId?: string;
  fontFamily: CardFontFamily;
  fontWeight: CardFontWeight;
  fontSize: CardFontSize;
  letterSpacing: CardLetterSpacing;
  textShadow: boolean;
  textRotation: number; // degrees -15 to 15
  textColor: string;
  accentColor: string;
  textAlign: CardTextAlign;
  snow: SnowIntensity;
  lights: boolean;
  sparkles: boolean;
  fireworks: boolean;
  aurora: boolean;
  glow: boolean;
  animationsEnabled: boolean;
  performanceMode: PerformanceMode;
  envelopeReveal: boolean;
  extraTexts: ExtraTextBox[];
  stickers: CardStickerItem[];
}

export interface CardBackdrop {
  id: BackdropId;
  name: string;
  kind: 'photo' | 'gradient' | 'animated';
  description: string;
  imageUrl?: string;
  fallbackGradient: string;
  scrimClass: string;
  defaultAccentHex: string;
  bulbPalette: string[];
}

export interface CardTemplate {
  id: string;
  name: string;
  category: TemplateCategory;
  description: string;
  overlayTint?: string;
  config: CardConfig;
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
  isFavorite?: boolean;
  createdAt: number;
  updatedAt: number;
  config: CardConfig;
}

export interface RecentDesignItem {
  id: string;
  label: string;
  timestamp: number;
  config: CardConfig;
}

export interface ToastNotice {
  id: number;
  tone: 'success' | 'error' | 'info';
  message: string;
}
