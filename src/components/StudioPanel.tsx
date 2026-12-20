import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import QRCode from 'qrcode';
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  FileDown,
  FileUp,
  Flame,
  Image as ImageIcon,
  Layers,
  Lightbulb,
  Mail,
  MessageCircle,
  Plus,
  Printer,
  Redo2,
  RotateCcw,
  Save,
  Send,
  Share2,
  Snowflake,
  Sparkles,
  Sun,
  Trash2,
  Type,
  Undo2,
  Waves,
} from 'lucide-react';
import type {
  BackdropId,
  BgPosition,
  CardConfig,
  CardFontFamily,
  CardFontSize,
  CardFontWeight,
  CardLetterSpacing,
  CardTextAlign,
  SnowIntensity,
  StickerId,
} from '../types/card';
import {
  ACCENT_COLOR_SWATCHES,
  CARD_BACKDROPS,
  CARD_FONTS,
  DEFAULT_BG_SETTINGS,
  MESSAGE_PRESETS,
  OCCASION_OPTIONS,
  SELLER_KIT,
  TEXT_COLOR_SWATCHES,
} from '../data/presets';
import {
  buildShareUrl,
  copyTextToClipboard,
  exportProjectJson,
  parseImportedProjectJson,
} from '../utils/shareLink';
import { exportCardAsPng } from '../utils/exportCard';
import { STICKER_LIBRARY, StickerGraphic } from './Stickers';

type EditorTab = 'content' | 'text' | 'back' | 'layers' | 'share';

interface StudioPanelProps {
  config: CardConfig;
  cardSide: 'front' | 'inside';
  canUndo: boolean;
  canRedo: boolean;
  onChange: (next: CardConfig) => void;
  onUndo: () => void;
  onRedo: () => void;
  onReset: () => void;
  onSaveCard: () => void;
  onPreviewFullScreen: () => void;
  onNotify: (tone: 'success' | 'error' | 'info', message: string) => void;
}

export function StudioPanel({
  config,
  cardSide,
  canUndo,
  canRedo,
  onChange,
  onUndo,
  onRedo,
  onReset,
  onSaveCard,
  onPreviewFullScreen,
  onNotify,
}: StudioPanelProps) {
  const [activeTab, setActiveTab] = useState<EditorTab>('content');
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedNote, setCopiedNote] = useState(false);
  const [exporting, setExporting] = useState<'landscape' | 'portrait' | null>(null);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [bgFilter, setBgFilter] = useState<'all' | 'photo' | 'gradient' | 'animated'>('all');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const shareUrl = buildShareUrl(config);
  const canNativeShare =
    typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  useEffect(() => {
    if (activeTab !== 'share') return;
    let cancelled = false;
    QRCode.toDataURL(shareUrl, {
      width: 220,
      margin: 1,
      color: { dark: '#07101A', light: '#F6F2E8' },
    })
      .then((url) => {
        if (!cancelled) setQrDataUrl(url);
      })
      .catch(() => {
        if (!cancelled) setQrDataUrl('');
      });
    return () => {
      cancelled = true;
    };
  }, [activeTab, shareUrl]);

  const updateField = <K extends keyof CardConfig>(key: K, value: CardConfig[K]) => {
    onChange({ ...config, [key]: value });
  };

  const updateBgSetting = <K extends keyof CardConfig['bgSettings']>(
    key: K,
    value: CardConfig['bgSettings'][K]
  ) => {
    onChange({
      ...config,
      bgSettings: { ...config.bgSettings, [key]: value },
    });
  };

  const handleSelectBackdrop = (backdropId: BackdropId) => {
    const picked = CARD_BACKDROPS.find((b) => b.id === backdropId);
    if (!picked) return;
    onChange({
      ...config,
      backdrop: picked.id,
      accentColor: picked.defaultAccentHex,
      aurora: picked.id === 'aurora-frost' || config.aurora,
    });
  };

  const handleAddTextBox = () => {
    if (config.extraTexts.length >= 6) {
      onNotify('info', 'Maximum 6 extra text layers per card.');
      return;
    }
    const id = `txt-${Date.now()}`;
    onChange({
      ...config,
      extraTexts: [
        ...config.extraTexts,
        {
          id,
          text: 'Warmest Wishes',
          x: 50,
          y: 84,
          fontSize: 18,
          color: config.accentColor,
          fontFamily: config.fontFamily,
          rotation: 0,
        },
      ],
    });
    onNotify('success', 'Text layer added. Drag it on the card to position.');
  };

  const handleAddSticker = (stickerId: StickerId) => {
    if (config.stickers.length >= 10) {
      onNotify('info', 'Maximum 10 stickers per card.');
      return;
    }
    const meta = STICKER_LIBRARY.find((s) => s.id === stickerId);
    const offset = (config.stickers.length % 4) * 6;
    onChange({
      ...config,
      stickers: [
        ...config.stickers,
        {
          id: `stk-${Date.now()}`,
          stickerId,
          x: 18 + offset,
          y: 24 + offset,
          size: 40,
          rotation: 0,
          color: meta?.defaultColor || config.accentColor,
        },
      ],
    });
    onNotify('success', `Added ${meta?.label || 'sticker'}. Drag it on the card.`);
  };

  const handleCopyLink = async () => {
    const ok = await copyTextToClipboard(shareUrl);
    if (ok) {
      setCopiedLink(true);
      onNotify('success', 'Shareable live link copied.');
      window.setTimeout(() => setCopiedLink(false), 2200);
    } else {
      onNotify('error', 'Could not copy automatically.');
    }
  };

  const handleCopyClientNote = async () => {
    const msg = SELLER_KIT.deliveryMessage(
      config.recipient.trim() || 'your recipient',
      shareUrl
    );
    const ok = await copyTextToClipboard(msg);
    if (ok) {
      setCopiedNote(true);
      onNotify('success', 'Client delivery message copied.');
      window.setTimeout(() => setCopiedNote(false), 2200);
    }
  };

  const handleExportPng = async (orientation: 'landscape' | 'portrait') => {
    if (exporting) return;
    setExporting(orientation);
    try {
      const result = await exportCardAsPng(config, orientation, cardSide);
      onNotify('success', `Saved ${result.filename}`);
    } catch {
      onNotify('error', 'PNG export failed. Please try again.');
    } finally {
      setExporting(null);
    }
  };

  const handleDownloadQr = () => {
    if (!qrDataUrl) return;
    const a = document.createElement('a');
    a.href = qrDataUrl;
    a.download = `noel-atelier-qr-${(config.recipient || 'card').toLowerCase().replace(/[^a-z0-9]+/g, '-')}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    onNotify('success', 'QR code PNG downloaded.');
  };

  const handleImportFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = parseImportedProjectJson(text);
      if (!parsed) {
        onNotify('error', 'Invalid Noel Atelier project JSON file.');
        return;
      }
      onChange(parsed);
      onNotify('success', `Imported project for ${parsed.recipient}.`);
    } catch {
      onNotify('error', 'Could not read that JSON file.');
    } finally {
      e.target.value = '';
    }
  };

  const visibleBackdrops =
    bgFilter === 'all'
      ? CARD_BACKDROPS
      : CARD_BACKDROPS.filter((b) => b.kind === bgFilter);

  const tabs: Array<{ id: EditorTab; label: string; icon: typeof Type }> = [
    { id: 'content', label: 'Text', icon: Type },
    { id: 'text', label: 'Style', icon: Sun },
    { id: 'back', label: 'Scene', icon: ImageIcon },
    { id: 'layers', label: 'Layers', icon: Layers },
    { id: 'share', label: 'Share', icon: Share2 },
  ];

  return (
    <div className="glass-panel flex h-full flex-col justify-between rounded-2xl p-5">
      <div className="space-y-4">
        {/* Header + Undo / Redo / Reset */}
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-serif text-xl font-medium text-[#F6F2E8]">
            Studio editor
          </h2>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={onUndo}
              disabled={!canUndo}
              title="Undo (Ctrl+Z)"
              aria-label="Undo"
              className="rounded-lg border border-white/10 p-1.5 text-[#BAC5CE] transition-colors hover:border-[#D8B26E]/45 hover:text-[#F6F2E8] disabled:opacity-35 cursor-pointer"
            >
              <Undo2 className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={onRedo}
              disabled={!canRedo}
              title="Redo (Ctrl+Shift+Z)"
              aria-label="Redo"
              className="rounded-lg border border-white/10 p-1.5 text-[#BAC5CE] transition-colors hover:border-[#D8B26E]/45 hover:text-[#F6F2E8] disabled:opacity-35 cursor-pointer"
            >
              <Redo2 className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={onReset}
              title="Reset card"
              className="inline-flex items-center gap-1 rounded-lg border border-white/10 px-2.5 py-1.5 text-xs font-medium text-[#BAC5CE] transition-colors hover:border-[#D8B26E]/45 hover:text-[#F6F2E8] cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* 5-Tab Bar */}
        <div
          role="tablist"
          aria-label="Editor tabs"
          className="grid grid-cols-5 gap-1 rounded-xl bg-[#050C14]/85 p-1"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`flex flex-col items-center justify-center gap-1 rounded-lg px-1 py-1.5 text-[10px] font-medium transition-colors cursor-pointer sm:flex-row sm:text-[11px] ${
                  active
                    ? 'bg-[#16293D] text-[#F2D9A2]'
                    : 'text-[#8FA0AE] hover:text-[#F6F2E8]'
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Scrollable Tab Body */}
        <div className="max-h-[430px] overflow-y-auto pr-1 space-y-4">
          {/* TAB 1: CONTENT */}
          {activeTab === 'content' && (
            <div className="space-y-3.5">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#A1B0BC]">
                  Occasion greeting
                </label>
                <div className="grid grid-cols-2 gap-1.5">
                  {OCCASION_OPTIONS.map((occasion) => (
                    <button
                      key={occasion}
                      type="button"
                      onClick={() => updateField('occasion', occasion)}
                      className={`truncate rounded-lg border px-2.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                        config.occasion === occasion
                          ? 'border-[#D8B26E]/65 bg-[#D8B26E]/14 text-[#F2D9A2]'
                          : 'border-white/8 bg-[#050C14]/80 text-[#9FB0BC] hover:text-[#F6F2E8]'
                      }`}
                    >
                      {occasion}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="recipient-input" className="mb-1 block text-xs font-medium text-[#A1B0BC]">
                    Recipient
                  </label>
                  <input
                    id="recipient-input"
                    type="text"
                    maxLength={60}
                    value={config.recipient}
                    onChange={(e) => updateField('recipient', e.target.value)}
                    placeholder="Emma"
                    className="w-full rounded-lg border border-white/12 bg-[#050C14]/85 px-3 py-2 text-sm text-[#F6F2E8] focus:border-[#D8B26E] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="sender-input" className="mb-1 block text-xs font-medium text-[#A1B0BC]">
                    From (sender)
                  </label>
                  <input
                    id="sender-input"
                    type="text"
                    maxLength={60}
                    value={config.sender}
                    onChange={(e) => updateField('sender', e.target.value)}
                    placeholder="Daniel & Family"
                    className="w-full rounded-lg border border-white/12 bg-[#050C14]/85 px-3 py-2 text-sm text-[#F6F2E8] focus:border-[#D8B26E] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subtitle-input" className="mb-1 block text-xs font-medium text-[#A1B0BC]">
                  Top caption / year
                </label>
                <input
                  id="subtitle-input"
                  type="text"
                  maxLength={50}
                  value={config.subtitle}
                  onChange={(e) => updateField('subtitle', e.target.value)}
                  className="w-full rounded-lg border border-white/12 bg-[#050C14]/85 px-3 py-2 text-sm text-[#F6F2E8] focus:border-[#D8B26E] focus:outline-none"
                />
              </div>

              <div>
                <div className="mb-1 flex items-center justify-between gap-2">
                  <label htmlFor="message-input" className="text-xs font-medium text-[#A1B0BC]">
                    Front message
                  </label>
                  <div className="flex items-center gap-2 overflow-x-auto">
                    {MESSAGE_PRESETS.map((preset) => (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() =>
                          onChange({
                            ...config,
                            occasion: preset.occasion,
                            message: preset.text,
                          })
                        }
                        className="text-[11px] font-medium text-[#D8B26E] hover:text-[#F2D9A2] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>
                <textarea
                  id="message-input"
                  rows={3}
                  maxLength={420}
                  value={config.message}
                  onChange={(e) => updateField('message', e.target.value)}
                  className="w-full resize-none rounded-lg border border-white/12 bg-[#050C14]/85 px-3 py-2 text-sm leading-relaxed text-[#F6F2E8] focus:border-[#D8B26E] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="inside-input" className="mb-1 block text-xs font-medium text-[#A1B0BC]">
                  Inside card note
                </label>
                <textarea
                  id="inside-input"
                  rows={3}
                  maxLength={420}
                  value={config.insideNote}
                  onChange={(e) => updateField('insideNote', e.target.value)}
                  placeholder="A heartfelt note shown when opening the inside view..."
                  className="w-full resize-none rounded-lg border border-white/12 bg-[#050C14]/85 px-3 py-2 text-sm leading-relaxed text-[#F6F2E8] focus:border-[#D8B26E] focus:outline-none"
                />
              </div>
            </div>
          )}

          {/* TAB 2: TYPOGRAPHY & STYLE */}
          {activeTab === 'text' && (
            <div className="space-y-4">
              <div>
                <span className="mb-1.5 block text-xs font-medium text-[#A1B0BC]">
                  Typeface
                </span>
                <div className="grid grid-cols-2 gap-1.5">
                  {CARD_FONTS.map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => updateField('fontFamily', f.id as CardFontFamily)}
                      className={`rounded-lg border px-3 py-2 text-left transition-colors cursor-pointer ${
                        config.fontFamily === f.id
                          ? 'border-[#D8B26E] bg-[#16293D]'
                          : 'border-white/8 bg-[#050C14]/80 hover:border-white/25'
                      }`}
                    >
                      <span
                        className="block text-base leading-tight text-[#F6F2E8]"
                        style={{ fontFamily: f.cssFamily }}
                      >
                        {f.label}
                      </span>
                      <span className="block text-[10px] text-[#8FA0AE]">{f.previewNote}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <span className="mb-1.5 block text-xs font-medium text-[#A1B0BC]">Size</span>
                  <div className="grid grid-cols-4 gap-1 rounded-lg bg-[#050C14]/85 p-0.5">
                    {(['compact', 'standard', 'large', 'grand'] as CardFontSize[]).map((sz, i) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => updateField('fontSize', sz)}
                        className={`rounded py-1.5 text-xs font-medium cursor-pointer ${
                          config.fontSize === sz
                            ? 'bg-[#16293D] text-[#F2D9A2]'
                            : 'text-[#8FA0AE] hover:text-white'
                        }`}
                      >
                        {['S', 'M', 'L', 'XL'][i]}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <span className="mb-1.5 block text-xs font-medium text-[#A1B0BC]">Weight</span>
                  <div className="grid grid-cols-4 gap-1 rounded-lg bg-[#050C14]/85 p-0.5">
                    {([400, 500, 600, 700] as CardFontWeight[]).map((wt) => (
                      <button
                        key={wt}
                        type="button"
                        onClick={() => updateField('fontWeight', wt)}
                        className={`rounded py-1.5 text-[11px] font-medium tabular-nums cursor-pointer ${
                          config.fontWeight === wt
                            ? 'bg-[#16293D] text-[#F2D9A2]'
                            : 'text-[#8FA0AE] hover:text-white'
                        }`}
                      >
                        {wt}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <span className="mb-1.5 block text-xs font-medium text-[#A1B0BC]">
                    Letter spacing
                  </span>
                  <div className="grid grid-cols-4 gap-1 rounded-lg bg-[#050C14]/85 p-0.5">
                    {(
                      [
                        { id: 'tight', l: 'T' },
                        { id: 'normal', l: 'N' },
                        { id: 'wide', l: 'W' },
                        { id: 'airy', l: 'A' },
                      ] as Array<{ id: CardLetterSpacing; l: string }>
                    ).map((sp) => (
                      <button
                        key={sp.id}
                        type="button"
                        title={sp.id}
                        onClick={() => updateField('letterSpacing', sp.id)}
                        className={`rounded py-1.5 text-xs font-medium cursor-pointer ${
                          config.letterSpacing === sp.id
                            ? 'bg-[#16293D] text-[#F2D9A2]'
                            : 'text-[#8FA0AE] hover:text-white'
                        }`}
                      >
                        {sp.l}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <span className="mb-1.5 block text-xs font-medium text-[#A1B0BC]">
                    Alignment
                  </span>
                  <div className="grid grid-cols-3 gap-1 rounded-lg bg-[#050C14]/85 p-0.5">
                    {(
                      [
                        { id: 'left', icon: AlignLeft },
                        { id: 'center', icon: AlignCenter },
                        { id: 'right', icon: AlignRight },
                      ] as Array<{ id: CardTextAlign; icon: typeof AlignLeft }>
                    ).map(({ id, icon: Icon }) => (
                      <button
                        key={id}
                        type="button"
                        aria-label={`Align ${id}`}
                        onClick={() => updateField('textAlign', id)}
                        className={`flex items-center justify-center rounded py-1.5 cursor-pointer ${
                          config.textAlign === id
                            ? 'bg-[#16293D] text-[#F2D9A2]'
                            : 'text-[#8FA0AE] hover:text-white'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <div className="mb-1 flex items-center justify-between text-xs text-[#A1B0BC]">
                  <span>Text tilt / rotation</span>
                  <span className="tabular-nums text-[#F2D9A2]">{config.textRotation}°</span>
                </div>
                <input
                  type="range"
                  min={-12}
                  max={12}
                  step={1}
                  value={config.textRotation}
                  onChange={(e) => updateField('textRotation', Number(e.target.value))}
                  className="w-full accent-[#D8B26E]"
                />
              </div>

              <label className="flex items-center justify-between rounded-lg border border-white/10 bg-[#050C14]/75 px-3 py-2 text-xs text-[#CFD5DA] cursor-pointer">
                <span>Text drop shadow for contrast</span>
                <input
                  type="checkbox"
                  checked={config.textShadow}
                  onChange={(e) => updateField('textShadow', e.target.checked)}
                  className="h-4 w-4 accent-[#D8B26E]"
                />
              </label>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <span className="mb-1.5 block text-xs font-medium text-[#A1B0BC]">Text color</span>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {TEXT_COLOR_SWATCHES.map((sw) => (
                      <button
                        key={sw.hex}
                        type="button"
                        aria-label={`Text color ${sw.label}`}
                        onClick={() => updateField('textColor', sw.hex)}
                        className={`h-6 w-6 rounded-full border cursor-pointer ${
                          config.textColor.toLowerCase() === sw.hex.toLowerCase()
                            ? 'border-[#D8B26E] ring-2 ring-[#D8B26E]/50'
                            : 'border-white/25'
                        }`}
                        style={{ backgroundColor: sw.hex }}
                      />
                    ))}
                    <input
                      type="color"
                      aria-label="Custom text color"
                      value={config.textColor}
                      onChange={(e) => updateField('textColor', e.target.value)}
                      className="h-6 w-6 cursor-pointer rounded border border-white/20 bg-transparent"
                    />
                  </div>
                </div>
                <div>
                  <span className="mb-1.5 block text-xs font-medium text-[#A1B0BC]">Accent color</span>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {ACCENT_COLOR_SWATCHES.map((sw) => (
                      <button
                        key={sw.hex}
                        type="button"
                        aria-label={`Accent color ${sw.label}`}
                        onClick={() => updateField('accentColor', sw.hex)}
                        className={`h-6 w-6 rounded-full border cursor-pointer ${
                          config.accentColor.toLowerCase() === sw.hex.toLowerCase()
                            ? 'border-white ring-2 ring-[#D8B26E]/50'
                            : 'border-white/25'
                        }`}
                        style={{ backgroundColor: sw.hex }}
                      />
                    ))}
                    <input
                      type="color"
                      aria-label="Custom accent color"
                      value={config.accentColor}
                      onChange={(e) => updateField('accentColor', e.target.value)}
                      className="h-6 w-6 cursor-pointer rounded border border-white/20 bg-transparent"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: BACKGROUND & EFFECTS */}
          {activeTab === 'back' && (
            <div className="space-y-4">
              <div className="flex items-center gap-1 rounded-lg bg-[#050C14]/85 p-0.5">
                {(['all', 'photo', 'gradient', 'animated'] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setBgFilter(cat)}
                    className={`flex-1 rounded-md py-1 text-[11px] font-medium capitalize cursor-pointer ${
                      bgFilter === cat
                        ? 'bg-[#16293D] text-[#F2D9A2]'
                        : 'text-[#8FA0AE] hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-1.5">
                {visibleBackdrops.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => handleSelectBackdrop(b.id)}
                    className={`flex items-center gap-2 rounded-lg border p-1.5 text-left cursor-pointer ${
                      config.backdrop === b.id
                        ? 'border-[#D8B26E] bg-[#16293D]'
                        : 'border-white/8 bg-[#050C14]/80 hover:border-white/25'
                    }`}
                  >
                    <div
                      className="h-8 w-11 shrink-0 overflow-hidden rounded"
                      style={{ backgroundImage: b.fallbackGradient }}
                    >
                      {b.imageUrl && (
                        <img
                          src={b.imageUrl}
                          alt={b.name}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover"
                        />
                      )}
                    </div>
                    <div className="min-w-0">
                      <span className="block truncate text-[11px] font-medium text-[#F6F2E8]">
                        {b.name}
                      </span>
                      <span className="block truncate text-[10px] capitalize text-[#8FA0AE]">
                        {b.kind}
                      </span>
                    </div>
                  </button>
                ))}
              </div>

              {/* Background Sliders */}
              <div className="space-y-2.5 rounded-xl border border-white/10 bg-[#050C14]/70 p-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-[#CFD5DA]">Backdrop tuning</span>
                  <button
                    type="button"
                    onClick={() => updateField('bgSettings', { ...DEFAULT_BG_SETTINGS })}
                    className="text-[11px] font-medium text-[#D8B26E] hover:underline cursor-pointer"
                  >
                    Reset background
                  </button>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] text-[#9FB0BC]">
                    <span>Brightness</span>
                    <span className="tabular-nums">{config.bgSettings.brightness}%</span>
                  </div>
                  <input
                    type="range"
                    min={50}
                    max={140}
                    value={config.bgSettings.brightness}
                    onChange={(e) => updateBgSetting('brightness', Number(e.target.value))}
                    className="w-full accent-[#D8B26E]"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-[11px] text-[#9FB0BC]">
                    <span>Overlay darkness</span>
                    <span className="tabular-nums">{config.bgSettings.overlayOpacity}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={85}
                    value={config.bgSettings.overlayOpacity}
                    onChange={(e) => updateBgSetting('overlayOpacity', Number(e.target.value))}
                    className="w-full accent-[#D8B26E]"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-[11px] text-[#9FB0BC]">
                    <span>Blur</span>
                    <span className="tabular-nums">{config.bgSettings.blur}px</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={16}
                    value={config.bgSettings.blur}
                    onChange={(e) => updateBgSetting('blur', Number(e.target.value))}
                    className="w-full accent-[#D8B26E]"
                  />
                </div>

                <div>
                  <span className="mb-1 block text-[11px] text-[#9FB0BC]">Position</span>
                  <div className="grid grid-cols-5 gap-1">
                    {(['center', 'top', 'bottom', 'left', 'right'] as BgPosition[]).map((pos) => (
                      <button
                        key={pos}
                        type="button"
                        onClick={() => updateBgSetting('position', pos)}
                        className={`rounded py-1 text-[10px] font-medium capitalize cursor-pointer ${
                          config.bgSettings.position === pos
                            ? 'bg-[#D8B26E] text-[#071018]'
                            : 'bg-[#0E1B29] text-[#9FB0BC] hover:text-white'
                        }`}
                      >
                        {pos}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Animation & Effects Controls */}
              <div className="space-y-2.5 border-t border-white/10 pt-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#CFD5DA]">
                    <Snowflake className="h-3.5 w-3.5 text-[#D8B26E]" />
                    Snowfall
                  </span>
                  <div className="flex gap-1 rounded-lg bg-[#050C14] p-0.5">
                    {(['off', 'gentle', 'heavy'] as SnowIntensity[]).map((lvl) => (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => updateField('snow', lvl)}
                        className={`rounded px-2 py-1 text-[11px] capitalize cursor-pointer ${
                          config.snow === lvl
                            ? 'bg-[#16293D] text-[#F2D9A2]'
                            : 'text-[#8FA0AE] hover:text-white'
                        }`}
                      >
                        {lvl}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-1.5">
                  {(
                    [
                      { key: 'lights', label: 'Fairy lights', icon: Lightbulb },
                      { key: 'aurora', label: 'Northern lights', icon: Waves },
                      { key: 'sparkles', label: 'Gold sparkles', icon: Sparkles },
                      { key: 'fireworks', label: 'Fireworks', icon: Flame },
                      { key: 'glow', label: 'Ambient glow', icon: Sun },
                      { key: 'envelopeReveal', label: 'Envelope', icon: Mail },
                    ] as const
                  ).map(({ key, label, icon: Icon }) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => updateField(key, !config[key])}
                      className={`flex items-center gap-2 rounded-lg border px-2.5 py-2 text-xs font-medium cursor-pointer ${
                        config[key]
                          ? 'border-[#D8B26E]/60 bg-[#D8B26E]/12 text-[#F2D9A2]'
                          : 'border-white/10 bg-[#050C14]/80 text-[#8FA0AE] hover:text-white'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">{label}</span>
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => updateField('animationsEnabled', !config.animationsEnabled)}
                    className={`rounded-lg border px-2.5 py-2 text-xs font-medium cursor-pointer ${
                      config.animationsEnabled
                        ? 'border-[#8CC9B0]/50 bg-[#8CC9B0]/12 text-[#8CC9B0]'
                        : 'border-white/10 bg-[#050C14] text-[#9FB0BC]'
                    }`}
                  >
                    Motion: {config.animationsEnabled ? 'On' : 'Paused'}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      updateField(
                        'performanceMode',
                        config.performanceMode === 'standard' ? 'lite' : 'standard'
                      )
                    }
                    className="rounded-lg border border-white/10 bg-[#050C14] px-2.5 py-2 text-xs font-medium text-[#CFD5DA] hover:border-white/25 cursor-pointer"
                  >
                    Mode: {config.performanceMode === 'standard' ? 'Standard' : 'Mobile Lite'}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: DRAGGABLE LAYERS & STICKERS */}
          {activeTab === 'layers' && (
            <div className="space-y-4">
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-medium text-[#A1B0BC]">
                    Extra text boxes ({config.extraTexts.length}/6)
                  </span>
                  <button
                    type="button"
                    onClick={handleAddTextBox}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#D8B26E]/18 px-2.5 py-1 text-[11px] font-medium text-[#F2D9A2] hover:bg-[#D8B26E]/28 cursor-pointer"
                  >
                    <Plus className="h-3 w-3" />
                    <span>Add text</span>
                  </button>
                </div>
                {config.extraTexts.length === 0 ? (
                  <p className="rounded-lg border border-dashed border-white/12 px-3 py-3 text-xs text-[#8FA0AE]">
                    Add a floating text line and drag it directly on the card preview.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {config.extraTexts.map((box) => (
                      <div
                        key={box.id}
                        className="rounded-lg border border-white/10 bg-[#050C14]/80 p-2.5 space-y-2"
                      >
                        <div className="flex items-center gap-1.5">
                          <input
                            type="text"
                            maxLength={80}
                            value={box.text}
                            onChange={(e) =>
                              updateField(
                                'extraTexts',
                                config.extraTexts.map((t) =>
                                  t.id === box.id ? { ...t, text: e.target.value } : t
                                )
                              )
                            }
                            className="flex-1 rounded border border-white/10 bg-[#0A1624] px-2 py-1 text-xs text-[#F6F2E8] focus:border-[#D8B26E] focus:outline-none"
                          />
                          <button
                            type="button"
                            aria-label="Remove text box"
                            onClick={() =>
                              updateField(
                                'extraTexts',
                                config.extraTexts.filter((t) => t.id !== box.id)
                              )
                            }
                            className="rounded p-1 text-[#8FA0AE] hover:text-red-300 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <div className="grid grid-cols-3 gap-2 items-center text-[10px] text-[#8FA0AE]">
                          <label className="flex flex-col gap-0.5">
                            <span>Size ({box.fontSize})</span>
                            <input
                              type="range"
                              min={12}
                              max={38}
                              value={box.fontSize}
                              onChange={(e) =>
                                updateField(
                                  'extraTexts',
                                  config.extraTexts.map((t) =>
                                    t.id === box.id
                                      ? { ...t, fontSize: Number(e.target.value) }
                                      : t
                                  )
                                )
                              }
                              className="accent-[#D8B26E]"
                            />
                          </label>
                          <label className="flex flex-col gap-0.5">
                            <span>Tilt ({box.rotation}°)</span>
                            <input
                              type="range"
                              min={-30}
                              max={30}
                              value={box.rotation}
                              onChange={(e) =>
                                updateField(
                                  'extraTexts',
                                  config.extraTexts.map((t) =>
                                    t.id === box.id
                                      ? { ...t, rotation: Number(e.target.value) }
                                      : t
                                  )
                                )
                              }
                              className="accent-[#D8B26E]"
                            />
                          </label>
                          <input
                            type="color"
                            value={box.color}
                            aria-label="Text layer color"
                            onChange={(e) =>
                              updateField(
                                'extraTexts',
                                config.extraTexts.map((t) =>
                                  t.id === box.id ? { ...t, color: e.target.value } : t
                                )
                              )
                            }
                            className="h-6 w-full cursor-pointer rounded border border-white/15 bg-transparent"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="border-t border-white/10 pt-3">
                <span className="mb-2 block text-xs font-medium text-[#A1B0BC]">
                  Add holiday sticker
                </span>
                <div className="grid grid-cols-4 gap-1.5">
                  {STICKER_LIBRARY.map((meta) => (
                    <button
                      key={meta.id}
                      type="button"
                      onClick={() => handleAddSticker(meta.id)}
                      className="flex flex-col items-center gap-1 rounded-lg border border-white/8 bg-[#050C14]/80 p-2 text-center transition-colors hover:border-[#D8B26E]/60 cursor-pointer"
                    >
                      <StickerGraphic stickerId={meta.id} color={meta.defaultColor} size={26} />
                      <span className="truncate text-[10px] text-[#B7C3CD]">{meta.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {config.stickers.length > 0 && (
                <div className="space-y-1.5 border-t border-white/10 pt-3">
                  <span className="block text-xs font-medium text-[#A1B0BC]">
                    Active stickers ({config.stickers.length})
                  </span>
                  {config.stickers.map((st) => (
                    <div
                      key={st.id}
                      className="flex items-center gap-2 rounded-lg border border-white/10 bg-[#050C14]/80 px-2.5 py-1.5"
                    >
                      <StickerGraphic stickerId={st.stickerId} color={st.color} size={20} />
                      <input
                        type="range"
                        min={24}
                        max={84}
                        value={st.size}
                        aria-label="Sticker size"
                        onChange={(e) =>
                          updateField(
                            'stickers',
                            config.stickers.map((s) =>
                              s.id === st.id ? { ...s, size: Number(e.target.value) } : s
                            )
                          )
                        }
                        className="flex-1 accent-[#D8B26E]"
                      />
                      <button
                        type="button"
                        aria-label="Remove sticker"
                        onClick={() =>
                          updateField(
                            'stickers',
                            config.stickers.filter((s) => s.id !== st.id)
                          )
                        }
                        className="p-1 text-[#8FA0AE] hover:text-red-300 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 5: SHARE, QR & IMPORT/EXPORT */}
          {activeTab === 'share' && (
            <div className="space-y-3.5">
              <div>
                <label htmlFor="share-url-preview" className="mb-1 block text-xs font-medium text-[#A1B0BC]">
                  Shareable card URL
                </label>
                <input
                  id="share-url-preview"
                  type="text"
                  readOnly
                  value={shareUrl}
                  onFocus={(e) => e.currentTarget.select()}
                  className="w-full rounded-lg border border-white/12 bg-[#050C14]/85 px-3 py-2 text-xs text-[#CFD5DA] focus:border-[#D8B26E] focus:outline-none"
                />
              </div>

              {/* QR Code Card */}
              {qrDataUrl && (
                <div className="flex items-center gap-3.5 rounded-xl border border-[#D8B26E]/25 bg-[#050C14]/80 p-3">
                  <img
                    src={qrDataUrl}
                    alt="QR code for this greeting card link"
                    className="h-20 w-20 shrink-0 rounded-lg bg-[#F6F2E8] p-1"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#F6F2E8]">Instant QR code</p>
                    <p className="mt-0.5 text-[11px] leading-snug text-[#9FB0BC]">
                      Generated offline in your browser—scan to open this card on any phone.
                    </p>
                    <button
                      type="button"
                      onClick={handleDownloadQr}
                      className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-medium text-[#D8B26E] hover:text-[#F2D9A2] cursor-pointer"
                    >
                      <Download className="h-3 w-3" />
                      <span>Download QR PNG</span>
                    </button>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const text = encodeURIComponent(
                      `${config.occasion}, ${config.recipient || 'friend'}! Open your animated card: ${shareUrl}`
                    );
                    window.open(`https://wa.me/?text=${text}`, '_blank', 'noopener,noreferrer');
                  }}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/12 bg-[#050C14]/85 px-3 py-2 text-xs font-medium text-[#E8E4DA] hover:border-[#8CC9B0]/50 hover:text-[#8CC9B0] cursor-pointer"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>WhatsApp</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    window.open(
                      `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
                      '_blank',
                      'noopener,noreferrer'
                    );
                  }}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/12 bg-[#050C14]/85 px-3 py-2 text-xs font-medium text-[#E8E4DA] hover:border-[#B4D6EC]/50 hover:text-[#B4D6EC] cursor-pointer"
                >
                  <Share2 className="h-3.5 w-3.5" />
                  <span>Facebook</span>
                </button>
              </div>

              {canNativeShare && (
                <button
                  type="button"
                  onClick={() => {
                    navigator
                      .share({
                        title: `${config.occasion}, ${config.recipient}`,
                        text: config.message.slice(0, 120),
                        url: shareUrl,
                      })
                      .catch(() => {});
                  }}
                  className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-white/12 bg-[#050C14]/85 px-3 py-2 text-xs font-medium text-[#E8E4DA] hover:border-[#D8B26E]/50 cursor-pointer"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Share via device menu</span>
                </button>
              )}

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => handleExportPng('landscape')}
                  disabled={exporting !== null}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#D8B26E]/45 bg-[#D8B26E]/10 px-3 py-2 text-xs font-medium text-[#F2D9A2] hover:bg-[#D8B26E]/20 disabled:opacity-50 cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>{exporting === 'landscape' ? 'Saving...' : 'PNG Landscape'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleExportPng('portrait')}
                  disabled={exporting !== null}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/12 bg-[#050C14]/85 px-3 py-2 text-xs font-medium text-[#E8E4DA] hover:border-white/25 disabled:opacity-50 cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>{exporting === 'portrait' ? 'Saving...' : 'PNG Story'}</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => window.print()}
                className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-white/12 bg-[#050C14]/85 px-3 py-2 text-xs font-medium text-[#CFD5DA] hover:text-white cursor-pointer"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>Print-friendly card view</span>
              </button>

              {/* JSON Project Import / Export */}
              <div className="grid grid-cols-2 gap-2 border-t border-white/10 pt-3">
                <button
                  type="button"
                  onClick={() => {
                    exportProjectJson(config);
                    onNotify('success', 'Exported project JSON backup.');
                  }}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/12 bg-[#050C14]/85 px-3 py-2 text-xs font-medium text-[#CFD5DA] hover:border-white/25 cursor-pointer"
                >
                  <FileDown className="h-3.5 w-3.5" />
                  <span>Export JSON</span>
                </button>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/12 bg-[#050C14]/85 px-3 py-2 text-xs font-medium text-[#CFD5DA] hover:border-white/25 cursor-pointer"
                >
                  <FileUp className="h-3.5 w-3.5" />
                  <span>Import JSON</span>
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="application/json,.json"
                  onChange={handleImportFile}
                  className="hidden"
                />
              </div>

              <button
                type="button"
                onClick={handleCopyClientNote}
                className="flex w-full items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-[#D8B26E] hover:bg-white/5 cursor-pointer"
              >
                {copiedNote ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>Delivery note copied</span>
                  </>
                ) : (
                  <>
                    <Send className="h-3.5 w-3.5" />
                    <span>Copy client delivery message</span>
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Persistent Actions */}
      <div className="mt-4 space-y-2 border-t border-white/10 pt-4">
        <button
          type="button"
          onClick={handleCopyLink}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#D8B26E] px-4 py-2.5 text-sm font-semibold text-[#071018] transition-colors hover:bg-[#F2D9A2] cursor-pointer"
        >
          {copiedLink ? (
            <>
              <Check className="h-4 w-4" />
              <span>Shareable link copied</span>
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" />
              <span>Copy shareable card link</span>
            </>
          )}
        </button>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={onPreviewFullScreen}
            className="flex items-center justify-center gap-1.5 rounded-lg border border-white/12 bg-[#050C14]/85 px-3 py-2 text-xs font-medium text-[#E8E4DA] hover:border-white/25 whitespace-nowrap cursor-pointer"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span>Open live view</span>
          </button>
          <button
            type="button"
            onClick={onSaveCard}
            className="flex items-center justify-center gap-1.5 rounded-lg border border-white/12 bg-[#050C14]/85 px-3 py-2 text-xs font-medium text-[#E8E4DA] hover:border-white/25 whitespace-nowrap cursor-pointer"
          >
            <Save className="h-3.5 w-3.5" />
            <span>Save card</span>
          </button>
        </div>
      </div>
    </div>
  );
}
