import type { CardConfig, CardThemeId, SnowIntensity } from '../types/card';
import { DEFAULT_CARD_CONFIG } from '../data/presets';

const VALID_THEMES: CardThemeId[] = [
  'midnight-alpine',
  'fireside-gold',
  'champagne-new-year',
  'winter-botanical',
];

const VALID_SNOW: SnowIntensity[] = ['off', 'gentle', 'heavy'];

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
    t: config.theme,
    n: config.snow,
    l: config.lights ? 1 : 0,
    k: config.sparkles ? 1 : 0,
    e: config.envelopeReveal ? 1 : 0,
  };
  return toBase64Url(JSON.stringify(compact));
}

export function decodeCardConfig(encoded: string): CardConfig | null {
  try {
    const raw = JSON.parse(fromBase64Url(encoded)) as Record<string, unknown>;
    if (!raw || typeof raw !== 'object') {
      return null;
    }
    const theme = VALID_THEMES.includes(raw.t as CardThemeId)
      ? (raw.t as CardThemeId)
      : DEFAULT_CARD_CONFIG.theme;
    const snow = VALID_SNOW.includes(raw.n as SnowIntensity)
      ? (raw.n as SnowIntensity)
      : DEFAULT_CARD_CONFIG.snow;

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
        typeof raw.s === 'string'
          ? raw.s.slice(0, 80)
          : DEFAULT_CARD_CONFIG.sender,
      subtitle:
        typeof raw.y === 'string'
          ? raw.y.slice(0, 60)
          : DEFAULT_CARD_CONFIG.subtitle,
      message:
        typeof raw.m === 'string'
          ? raw.m.slice(0, 600)
          : DEFAULT_CARD_CONFIG.message,
      theme,
      snow,
      lights: raw.l !== 0,
      sparkles: raw.k === 1,
      envelopeReveal: raw.e !== 0,
    };
  } catch {
    return null;
  }
}

export function buildShareUrl(config: CardConfig): string {
  const token = encodeCardConfig(config);
  const url = new URL(window.location.href);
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
