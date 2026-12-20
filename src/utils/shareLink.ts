import type {
  BackgroundSettings,
  BackdropId,
  CardConfig,
  CardFontFamily,
  CardFontSize,
  CardFontWeight,
  CardLetterSpacing,
  CardStickerItem,
  CardTextAlign,
  ExtraTextBox,
  SnowIntensity,
  StickerId,
} from '../types/card';
import { DEFAULT_BG_SETTINGS, DEFAULT_CARD_CONFIG } from '../data/presets';

const VALID_BACKDROPS: BackdropId[] = [
  'midnight-alpine',
  'fireside-gold',
  'champagne-new-year',
  'winter-botanical',
  'hero-christmas-tree',
  'winter-lodge',
  'emerald-velvet',
  'crimson-hearth',
  'aurora-frost',
  'obsidian-gala',
];

const VALID_FONTS: CardFontFamily[] = [
  'cormorant',
  'playfair',
  'cinzel',
  'great-vibes',
  'dm-sans',
];

const VALID_WEIGHTS: CardFontWeight[] = [400, 500, 600, 700];
const VALID_SIZES: CardFontSize[] = ['compact', 'standard', 'large', 'grand'];
const VALID_SPACING: CardLetterSpacing[] = ['tight', 'normal', 'wide', 'airy'];
const VALID_ALIGNS: CardTextAlign[] = ['left', 'center', 'right'];
const VALID_SNOW: SnowIntensity[] = ['off', 'gentle', 'heavy'];
const VALID_POS = ['center', 'top', 'bottom', 'left', 'right'] as const;
const VALID_STICKERS: StickerId[] = [
  'gold-star',
  'snowflake',
  'holly',
  'pine-branch',
  'champagne',
  'wax-seal',
  'ornament',
  'heart',
];

const HEX_COLOR_RE = /^#[0-9a-fA-F]{6}$/;

function clamp(num: number, min: number, max: number, fallback: number): number {
  return typeof num === 'number' && Number.isFinite(num)
    ? Math.min(max, Math.max(min, num))
    : fallback;
}

function toBase64Url(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(encoded: string): string {
  const normalized = encoded.replace(/-/g, '+').replace(/_/g, '/');
  const padded = normalized + '='.repeat((4 - (normalized.length % 4)) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

export function encodeCardConfig(config: CardConfig): string {
  const compact = {
    o: config.occasion,
    r: config.recipient,
    s: config.sender,
    y: config.subtitle,
    m: config.message,
    in: config.insideNote,
    t: config.backdrop,
    id: config.templateId || '',
    bg: {
      br: config.bgSettings.brightness,
      op: config.bgSettings.overlayOpacity,
      bl: config.bgSettings.blur,
      po: config.bgSettings.position,
    },
    f: config.fontFamily,
    fwg: config.fontWeight,
    z: config.fontSize,
    ls: config.letterSpacing,
    ts: config.textShadow ? 1 : 0,
    rot: config.textRotation,
    c: config.textColor,
    ac: config.accentColor,
    a: config.textAlign,
    n: config.snow,
    l: config.lights ? 1 : 0,
    k: config.sparkles ? 1 : 0,
    fw: config.fireworks ? 1 : 0,
    au: config.aurora ? 1 : 0,
    g: config.glow ? 1 : 0,
    an: config.animationsEnabled ? 1 : 0,
    pm: config.performanceMode === 'lite' ? 'l' : 's',
    e: config.envelopeReveal ? 1 : 0,
    et: config.extraTexts.slice(0, 6),
    st: config.stickers.slice(0, 10),
  };
  return toBase64Url(JSON.stringify(compact));
}

export function decodeCardConfig(encoded: string): CardConfig | null {
  try {
    const raw = JSON.parse(fromBase64Url(encoded)) as Record<string, unknown>;
    if (!raw || typeof raw !== 'object') {
      return null;
    }

    const backdrop = VALID_BACKDROPS.includes(raw.t as BackdropId)
      ? (raw.t as BackdropId)
      : DEFAULT_CARD_CONFIG.backdrop;
    const fontFamily = VALID_FONTS.includes(raw.f as CardFontFamily)
      ? (raw.f as CardFontFamily)
      : DEFAULT_CARD_CONFIG.fontFamily;
    const fontWeight = VALID_WEIGHTS.includes(raw.fwg as CardFontWeight)
      ? (raw.fwg as CardFontWeight)
      : DEFAULT_CARD_CONFIG.fontWeight;
    const fontSize = VALID_SIZES.includes(raw.z as CardFontSize)
      ? (raw.z as CardFontSize)
      : DEFAULT_CARD_CONFIG.fontSize;
    const letterSpacing = VALID_SPACING.includes(raw.ls as CardLetterSpacing)
      ? (raw.ls as CardLetterSpacing)
      : DEFAULT_CARD_CONFIG.letterSpacing;
    const textAlign = VALID_ALIGNS.includes(raw.a as CardTextAlign)
      ? (raw.a as CardTextAlign)
      : DEFAULT_CARD_CONFIG.textAlign;
    const snow = VALID_SNOW.includes(raw.n as SnowIntensity)
      ? (raw.n as SnowIntensity)
      : DEFAULT_CARD_CONFIG.snow;

    const rawBg = (raw.bg as Record<string, unknown> | undefined) || {};
    const bgSettings: BackgroundSettings = {
      brightness: clamp(
        rawBg.br as number,
        50,
        140,
        DEFAULT_BG_SETTINGS.brightness
      ),
      overlayOpacity: clamp(
        rawBg.op as number,
        0,
        85,
        DEFAULT_BG_SETTINGS.overlayOpacity
      ),
      blur: clamp(rawBg.bl as number, 0, 16, DEFAULT_BG_SETTINGS.blur),
      position: VALID_POS.includes(rawBg.po as (typeof VALID_POS)[number])
        ? (rawBg.po as BackgroundSettings['position'])
        : DEFAULT_BG_SETTINGS.position,
    };

    const extraTexts: ExtraTextBox[] = Array.isArray(raw.et)
      ? raw.et
          .slice(0, 6)
          .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
          .map((item, idx) => ({
            id: typeof item.id === 'string' ? item.id : `txt-${idx}`,
            text: typeof item.text === 'string' ? item.text.slice(0, 120) : '',
            x: clamp(item.x as number, 5, 95, 50),
            y: clamp(item.y as number, 5, 95, 82),
            fontSize: clamp(item.fontSize as number, 12, 48, 18),
            color:
              typeof item.color === 'string' && HEX_COLOR_RE.test(item.color)
                ? item.color
                : '#F6F2E8',
            fontFamily: VALID_FONTS.includes(item.fontFamily as CardFontFamily)
              ? (item.fontFamily as CardFontFamily)
              : 'cormorant',
            rotation: clamp(item.rotation as number, -45, 45, 0),
          }))
      : [];

    const stickers: CardStickerItem[] = Array.isArray(raw.st)
      ? raw.st
          .slice(0, 10)
          .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
          .map((item, idx) => ({
            id: typeof item.id === 'string' ? item.id : `stk-${idx}`,
            stickerId: VALID_STICKERS.includes(item.stickerId as StickerId)
              ? (item.stickerId as StickerId)
              : 'gold-star',
            x: clamp(item.x as number, 5, 95, 16),
            y: clamp(item.y as number, 5, 95, 22),
            size: clamp(item.size as number, 24, 96, 38),
            rotation: clamp(item.rotation as number, -45, 45, 0),
            color:
              typeof item.color === 'string' && HEX_COLOR_RE.test(item.color)
                ? item.color
                : '#EBD09C',
          }))
      : [];

    const textColor =
      typeof raw.c === 'string' && HEX_COLOR_RE.test(raw.c)
        ? raw.c
        : DEFAULT_CARD_CONFIG.textColor;
    const accentColor =
      typeof raw.ac === 'string' && HEX_COLOR_RE.test(raw.ac)
        ? raw.ac
        : DEFAULT_CARD_CONFIG.accentColor;

    const fireworks =
      raw.fw !== undefined
        ? raw.fw === 1
        : backdrop === 'champagne-new-year' && raw.k === 1;

    return {
      occasion:
        typeof raw.o === 'string' && raw.o.trim()
          ? raw.o.slice(0, 80)
          : DEFAULT_CARD_CONFIG.occasion,
      recipient:
        typeof raw.r === 'string' && raw.r.trim()
          ? raw.r.slice(0, 80)
          : DEFAULT_CARD_CONFIG.recipient,
      sender:
        typeof raw.s === 'string' ? raw.s.slice(0, 80) : DEFAULT_CARD_CONFIG.sender,
      subtitle:
        typeof raw.y === 'string'
          ? raw.y.slice(0, 60)
          : DEFAULT_CARD_CONFIG.subtitle,
      message:
        typeof raw.m === 'string'
          ? raw.m.slice(0, 600)
          : DEFAULT_CARD_CONFIG.message,
      insideNote:
        typeof raw.in === 'string'
          ? raw.in.slice(0, 500)
          : DEFAULT_CARD_CONFIG.insideNote,
      backdrop,
      bgSettings,
      templateId: typeof raw.id === 'string' && raw.id ? raw.id : undefined,
      fontFamily,
      fontWeight,
      fontSize,
      letterSpacing,
      textShadow: raw.ts !== 0,
      textRotation: clamp(raw.rot as number, -15, 15, 0),
      textColor,
      accentColor,
      textAlign,
      snow,
      lights: raw.l !== 0,
      sparkles: raw.k === 1,
      fireworks,
      aurora: raw.au === 1,
      glow: raw.g !== 0,
      animationsEnabled: raw.an !== 0,
      performanceMode: raw.pm === 'l' ? 'lite' : 'standard',
      envelopeReveal: raw.e !== 0,
      extraTexts,
      stickers,
    };
  } catch {
    return null;
  }
}

export function buildShareUrl(config: CardConfig): string {
  const token = encodeCardConfig(config);
  const url = new URL(window.location.href);
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.startsWith('/') ? base : '/';
  url.pathname = normalizedBase;
  url.search = `?card=${token}`;
  url.hash = '';
  return url.toString();
}

export function readCardFromUrl(): CardConfig | null {
  try {
    const params = new URLSearchParams(window.location.search);
    const fromQuery = params.get('card');
    if (fromQuery) {
      return decodeCardConfig(fromQuery);
    }
    if (window.location.hash.startsWith('#card=')) {
      return decodeCardConfig(window.location.hash.slice('#card='.length));
    }
    return null;
  } catch {
    return null;
  }
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function exportProjectJson(config: CardConfig) {
  const payload = {
    app: 'Noel Atelier',
    version: 3,
    exportedAt: new Date().toISOString(),
    config,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);
  const slug = (config.recipient.trim() || 'card')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  const a = document.createElement('a');
  a.href = url;
  a.download = `noel-atelier-${slug || 'project'}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function parseImportedProjectJson(rawText: string): CardConfig | null {
  try {
    const parsed = JSON.parse(rawText) as Record<string, unknown>;
    const cfg = (parsed.config ?? parsed) as Record<string, unknown>;
    if (!cfg || typeof cfg !== 'object') return null;
    // Reuse robust validator by packing via encode/decode
    const candidate: CardConfig = {
      ...DEFAULT_CARD_CONFIG,
      ...(cfg as Partial<CardConfig>),
      bgSettings: {
        ...DEFAULT_BG_SETTINGS,
        ...((cfg.bgSettings as Partial<BackgroundSettings>) || {}),
      },
      extraTexts: Array.isArray(cfg.extraTexts)
        ? (cfg.extraTexts as ExtraTextBox[])
        : [],
      stickers: Array.isArray(cfg.stickers)
        ? (cfg.stickers as CardStickerItem[])
        : [],
    };
    return decodeCardConfig(encodeCardConfig(candidate));
  } catch {
    return null;
  }
}
