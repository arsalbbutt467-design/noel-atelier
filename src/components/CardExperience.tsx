import { useEffect, useRef, useState, type PointerEvent } from 'react';
import {
  RotateCcw,
  Snowflake,
  Sparkles,
  Volume2,
  VolumeX,
  MailOpen,
  Lightbulb,
  Flame,
  Download,
  Printer,
  BookOpen,
  Waves,
} from 'lucide-react';
import type { CardConfig, SnowIntensity } from '../types/card';
import { CARD_TEMPLATES, getBackdropById, getFontById } from '../data/presets';
import { HolidayCanvas } from './HolidayCanvas';
import { StringLights } from './StringLights';
import { StickerGraphic } from './Stickers';
import { holidayChime } from '../utils/chime';
import { exportCardAsPng } from '../utils/exportCard';

interface CardExperienceProps {
  config: CardConfig;
  mode: 'preview' | 'viewer';
  cardSide?: 'front' | 'inside';
  onCardSideChange?: (side: 'front' | 'inside') => void;
  isEnvelopeOpen?: boolean;
  onEnvelopeOpenChange?: (open: boolean) => void;
  onExitViewer?: () => void;
  previewAspect?: 'desktop' | 'mobile';
  replaySignal?: number;
  draggableLayers?: boolean;
  onMoveExtraText?: (id: string, x: number, y: number) => void;
  onMoveSticker?: (id: string, x: number, y: number) => void;
  onNotify?: (tone: 'success' | 'error' | 'info', message: string) => void;
}

const OBJECT_POS_MAP = {
  center: 'object-center',
  top: 'object-top',
  bottom: 'object-bottom',
  left: 'object-left',
  right: 'object-right',
} as const;

const LETTER_SPACING_MAP = {
  tight: '-0.02em',
  normal: '0em',
  wide: '0.05em',
  airy: '0.11em',
} as const;

export function CardExperience({
  config,
  mode,
  cardSide,
  onCardSideChange,
  isEnvelopeOpen,
  onEnvelopeOpenChange,
  onExitViewer,
  previewAspect = 'desktop',
  replaySignal = 0,
  draggableLayers = false,
  onMoveExtraText,
  onMoveSticker,
  onNotify,
}: CardExperienceProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef<{ kind: 'text' | 'sticker'; id: string } | null>(null);

  const backdrop = getBackdropById(config.backdrop);
  const font = getFontById(config.fontFamily);
  const template = config.templateId
    ? CARD_TEMPLATES.find((t) => t.id === config.templateId)
    : undefined;

  const [imageFailed, setImageFailed] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [internalOpen, setInternalOpen] = useState(!config.envelopeReveal);
  const [internalSide, setInternalSide] = useState<'front' | 'inside'>('front');
  const [soundOn, setSoundOn] = useState(false);
  const [localSnow, setLocalSnow] = useState<SnowIntensity>(config.snow);
  const [localLights, setLocalLights] = useState<boolean>(config.lights);
  const [localSparkles, setLocalSparkles] = useState<boolean>(config.sparkles);
  const [localFireworks, setLocalFireworks] = useState<boolean>(config.fireworks);
  const [localAurora, setLocalAurora] = useState<boolean>(config.aurora);
  const [revealKey, setRevealKey] = useState(0);
  const [downloading, setDownloading] = useState(false);

  const open = isEnvelopeOpen !== undefined ? isEnvelopeOpen : internalOpen;
  const side = cardSide !== undefined ? cardSide : internalSide;

  useEffect(() => {
    setImageFailed(false);
    setImageLoaded(false);
  }, [backdrop.imageUrl]);

  useEffect(() => {
    setLocalSnow(config.snow);
    setLocalLights(config.lights);
    setLocalSparkles(config.sparkles);
    setLocalFireworks(config.fireworks);
    setLocalAurora(config.aurora);
  }, [config.snow, config.lights, config.sparkles, config.fireworks, config.aurora]);

  useEffect(() => {
    if (replaySignal > 0) setRevealKey((k) => k + 1);
  }, [replaySignal]);

  useEffect(() => {
    return () => {
      if (mode === 'viewer') holidayChime.stop();
    };
  }, [mode]);

  const setOpen = (next: boolean) => {
    if (onEnvelopeOpenChange) onEnvelopeOpenChange(next);
    else setInternalOpen(next);
  };

  const setSide = (next: 'front' | 'inside') => {
    if (onCardSideChange) onCardSideChange(next);
    else setInternalSide(next);
  };

  const handleOpenEnvelope = () => {
    setOpen(true);
    setRevealKey((k) => k + 1);
    if (mode === 'viewer' && !soundOn) {
      holidayChime.start();
      setSoundOn(true);
    }
  };

  const handleReplay = () => {
    if (config.envelopeReveal) {
      setOpen(false);
      window.setTimeout(() => setRevealKey((k) => k + 1), 60);
    } else {
      setRevealKey((k) => k + 1);
    }
  };

  const toggleSound = () => {
    if (soundOn) {
      holidayChime.stop();
      setSoundOn(false);
    } else {
      holidayChime.start();
      setSoundOn(true);
    }
  };

  const cycleSnow = () => {
    setLocalSnow((prev) =>
      prev === 'gentle' ? 'heavy' : prev === 'heavy' ? 'off' : 'gentle'
    );
  };

  const handleDownloadPng = async () => {
    if (downloading) return;
    setDownloading(true);
    try {
      const result = await exportCardAsPng(config, 'landscape', side);
      onNotify?.('success', `Downloaded ${result.filename}`);
    } catch {
      onNotify?.('error', 'Could not export PNG. Please try again.');
    } finally {
      setDownloading(false);
    }
  };

  // Dragging extra text / sticker layers cleanly with Pointer Events (mouse + touch)
  const handleLayerPointerDown = (
    e: PointerEvent<HTMLDivElement>,
    kind: 'text' | 'sticker',
    id: string
  ) => {
    if (!draggableLayers) return;
    e.stopPropagation();
    draggingRef.current = { kind, id };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleLayerPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const active = draggingRef.current;
    const container = containerRef.current;
    if (!active || !container) return;
    const rect = container.getBoundingClientRect();
    const xPct = Math.min(94, Math.max(6, ((e.clientX - rect.left) / rect.width) * 100));
    const yPct = Math.min(94, Math.max(6, ((e.clientY - rect.top) / rect.height) * 100));
    if (active.kind === 'text') {
      onMoveExtraText?.(active.id, Math.round(xPct), Math.round(yPct));
    } else {
      onMoveSticker?.(active.id, Math.round(xPct), Math.round(yPct));
    }
  };

  const handleLayerPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (draggingRef.current) {
      draggingRef.current = null;
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore if not captured
      }
    }
  };

  const activeSnow = mode === 'viewer' ? localSnow : config.snow;
  const activeLights = mode === 'viewer' ? localLights : config.lights;
  const activeSparkles = mode === 'viewer' ? localSparkles : config.sparkles;
  const activeFireworks = mode === 'viewer' ? localFireworks : config.fireworks;
  const activeAurora = mode === 'viewer' ? localAurora : config.aurora;
  const activeAnimations = config.animationsEnabled;

  const isMobilePreview = mode === 'preview' && previewAspect === 'mobile';

  const containerClasses =
    mode === 'viewer'
      ? 'print-card-only relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#050B12]'
      : isMobilePreview
        ? 'print-card-only relative mx-auto flex aspect-[9/15.5] w-full max-w-[360px] items-center justify-center overflow-hidden rounded-2xl border border-[#D8B26E]/30 bg-[#050B12] shadow-[0_24px_72px_rgba(0,0,0,0.65)] transition-all duration-300'
        : 'print-card-only relative flex aspect-[16/10] w-full min-h-[430px] items-center justify-center overflow-hidden rounded-2xl border border-[#D8B26E]/25 bg-[#050B12] shadow-[0_24px_72px_rgba(0,0,0,0.65)] transition-all duration-300';

  const recipientDisplay = config.recipient.trim() || 'Emma';
  const occasionDisplay = config.occasion.trim() || 'Merry Christmas';

  const alignClass =
    config.textAlign === 'left'
      ? 'items-start text-left'
      : config.textAlign === 'right'
        ? 'items-end text-right'
        : 'items-center text-center';

  const dividerAlignClass =
    config.textAlign === 'left'
      ? 'mr-auto'
      : config.textAlign === 'right'
        ? 'ml-auto'
        : 'mx-auto';

  const sizeMultiplier =
    config.fontSize === 'compact'
      ? 0.86
      : config.fontSize === 'large'
        ? 1.12
        : config.fontSize === 'grand'
          ? 1.24
          : 1;

  const headlinePx = isMobilePreview
    ? Math.round(34 * sizeMultiplier)
    : mode === 'viewer'
      ? Math.round(60 * sizeMultiplier)
      : Math.round(46 * sizeMultiplier);

  const recipientPx =
    config.fontFamily === 'great-vibes'
      ? Math.round(headlinePx * 1.32)
      : Math.round(headlinePx * 1.06);

  const messagePx = isMobilePreview
    ? Math.round(16 * Math.min(sizeMultiplier, 1.08))
    : mode === 'viewer'
      ? Math.round(22 * Math.min(sizeMultiplier, 1.08))
      : Math.round(19 * Math.min(sizeMultiplier, 1.08));

  const revealMain = activeAnimations ? 'animate-card-reveal' : '';
  const revealDelayed = activeAnimations ? 'animate-card-reveal-delayed' : '';
  const revealLate = activeAnimations ? 'animate-card-reveal-late' : '';

  const textShadowStyle = config.textShadow
    ? '0 4px 26px rgba(0, 0, 0, 0.62)'
    : 'none';

  return (
    <div
      ref={containerRef}
      className={containerClasses}
      style={{ backgroundImage: backdrop.fallbackGradient }}
    >
      {/* Customizable Backdrop Image */}
      {backdrop.imageUrl && !imageFailed && (
        <img
          src={backdrop.imageUrl}
          alt={`${backdrop.name} holiday scene`}
          referrerPolicy="no-referrer"
          onLoad={() => setImageLoaded(true)}
          onError={() => setImageFailed(true)}
          style={{
            filter: `brightness(${config.bgSettings.brightness}%) blur(${config.bgSettings.blur}px)`,
          }}
          className={`pointer-events-none absolute inset-0 h-full w-full object-cover ${
            OBJECT_POS_MAP[config.bgSettings.position] || 'object-center'
          } transition-all duration-700 ease-out ${
            imageLoaded
              ? open
                ? 'scale-[1.03] opacity-100'
                : 'scale-[1.06] opacity-80'
              : 'opacity-0'
          }`}
        />
      )}

      {/* Template Color-Grade Tint */}
      {template?.overlayTint && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ backgroundColor: template.overlayTint }}
        />
      )}

      {/* User-controlled Overlay Darkness */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundColor: `rgba(5, 11, 18, ${config.bgSettings.overlayOpacity / 100})`,
        }}
      />

      {/* Northern Lights Aurora Curtain */}
      {activeAurora && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div
            className={`absolute -inset-x-16 -top-12 h-[65%] rounded-full blur-3xl ${
              activeAnimations ? 'animate-aurora' : 'opacity-40'
            }`}
            style={{
              background:
                'radial-gradient(ellipse at 30% 45%, rgba(36, 178, 148, 0.34) 0%, rgba(32, 112, 168, 0.22) 48%, transparent 72%)',
            }}
          />
          <div
            className={`absolute -inset-x-12 top-6 h-[55%] rounded-full blur-3xl ${
              activeAnimations ? 'animate-aurora-delayed' : 'opacity-30'
            }`}
            style={{
              background:
                'radial-gradient(ellipse at 72% 40%, rgba(120, 198, 214, 0.25) 0%, rgba(216, 178, 110, 0.16) 52%, transparent 74%)',
            }}
          />
        </div>
      )}

      {/* Ambient Animated Halo Glow */}
      {config.glow && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 ${
            activeAnimations ? 'animate-halo-pulse' : 'opacity-45'
          }`}
          style={{
            background: `radial-gradient(ellipse at 50% 48%, ${config.accentColor}26 0%, transparent 62%)`,
          }}
        />
      )}

      {/* Twinkling Fairy String Lights */}
      <StringLights
        visible={activeLights && side === 'front'}
        animated={activeAnimations}
        palette={backdrop.bulbPalette}
      />

      {/* Snow, Sparkles & New Year Fireworks */}
      <HolidayCanvas
        snow={side === 'inside' && activeSnow === 'heavy' ? 'gentle' : activeSnow}
        sparkles={activeSparkles}
        fireworks={activeFireworks && side === 'front'}
        enabled={activeAnimations}
        performanceMode={config.performanceMode}
        accentHex={config.accentColor}
      />

      {/* Envelope Cover Reveal */}
      {!open ? (
        <div className="relative z-20 flex w-full max-w-md flex-col items-center px-6 py-12 text-center">
          <div
            className="relative w-full rounded-xl border bg-[#07121E]/82 px-8 py-10 shadow-2xl backdrop-blur-xl"
            style={{ borderColor: `${config.accentColor}58` }}
          >
            <div
              className="pointer-events-none absolute inset-3 rounded-lg border"
              style={{ borderColor: `${config.accentColor}2C` }}
            />
            <p
              className="text-xs font-medium tracking-[0.22em]"
              style={{ color: config.accentColor }}
            >
              {config.subtitle || 'Holiday Greeting'}
            </p>
            <h2
              className="mt-4 text-4xl font-medium tracking-tight sm:text-5xl"
              style={{ fontFamily: font.cssFamily, color: config.textColor }}
            >
              For {recipientDisplay}
            </h2>
            {config.sender.trim() && (
              <p className="mt-3 text-sm text-[#BAC5CE]">
                Sent by {config.sender.trim()}
              </p>
            )}

            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={handleOpenEnvelope}
                className={`group inline-flex items-center gap-2.5 rounded-full bg-[#D8B26E] px-7 py-3 text-sm font-semibold text-[#071018] shadow-[0_0_32px_rgba(216,178,110,0.42)] transition-all duration-200 hover:bg-[#F2D9A2] whitespace-nowrap shrink-0 cursor-pointer ${
                  activeAnimations ? 'animate-seal-float' : ''
                }`}
              >
                <MailOpen className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5" />
                <span>Open your card</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* Revealed Greeting Card Stage (Front or Inside) */
        <div
          key={`${revealKey}-${side}`}
          className={`relative z-20 flex w-full flex-col justify-center ${alignClass} ${
            isMobilePreview ? 'px-6 py-14' : 'max-w-3xl px-10 py-16 sm:px-14'
          }`}
          style={{
            transform: config.textRotation
              ? `rotate(${config.textRotation}deg)`
              : undefined,
          }}
        >
          {/* Editorial Corner Frame */}
          <div className="pointer-events-none absolute inset-4 sm:inset-7 md:inset-9">
            <span
              className="absolute left-0 top-0 h-5 w-5 border-l border-t"
              style={{ borderColor: `${config.accentColor}78` }}
            />
            <span
              className="absolute right-0 top-0 h-5 w-5 border-r border-t"
              style={{ borderColor: `${config.accentColor}78` }}
            />
            <span
              className="absolute bottom-0 left-0 h-5 w-5 border-b border-l"
              style={{ borderColor: `${config.accentColor}78` }}
            />
            <span
              className="absolute bottom-0 right-0 h-5 w-5 border-b border-r"
              style={{ borderColor: `${config.accentColor}78` }}
            />
          </div>

          {side === 'inside' ? (
            <div className={`w-full rounded-xl bg-[#06111B]/52 p-7 backdrop-blur-md border border-[#D8B26E]/22 ${revealMain}`}>
              <p
                className="text-xs font-medium tracking-[0.24em]"
                style={{ color: config.accentColor }}
              >
                Inside note · For {recipientDisplay}
              </p>
              <p
                className="mt-5 font-serif italic leading-relaxed"
                style={{
                  color: config.textColor,
                  fontSize: `${Math.max(18, messagePx + 1)}px`,
                  textShadow: textShadowStyle,
                }}
              >
                {config.insideNote.trim() || config.message.trim()}
              </p>
              {config.sender.trim() && (
                <p
                  className="mt-7 font-serif text-2xl italic"
                  style={{ color: config.accentColor }}
                >
                  — {config.sender.trim()}
                </p>
              )}
            </div>
          ) : (
            <>
              {config.subtitle.trim() && (
                <p
                  className={`${revealMain} text-xs font-medium tracking-[0.26em]`}
                  style={{ color: config.accentColor }}
                >
                  {config.subtitle.trim()}
                </p>
              )}

              <h1
                className={`${revealMain} mt-3 leading-[1.08]`}
                style={{
                  fontFamily: font.cssFamily,
                  fontWeight: config.fontFamily === 'great-vibes' ? 400 : config.fontWeight,
                  letterSpacing: LETTER_SPACING_MAP[config.letterSpacing],
                  color: config.textColor,
                  textShadow: textShadowStyle,
                  fontSize: `clamp(1.75rem, ${isMobilePreview ? '6vw' : '4.6vw'}, ${headlinePx}px)`,
                }}
              >
                <span className="block">{occasionDisplay},</span>
                <span
                  className={`mt-1 block ${
                    config.fontFamily === 'great-vibes' ? 'font-normal' : 'italic'
                  }`}
                  style={{
                    color: config.accentColor,
                    fontSize: `clamp(2rem, ${isMobilePreview ? '7.2vw' : '5.4vw'}, ${recipientPx}px)`,
                  }}
                >
                  {recipientDisplay}
                </span>
              </h1>

              <div
                aria-hidden="true"
                className={`${revealDelayed} ${dividerAlignClass} my-5 h-px w-24`}
                style={{
                  background: `linear-gradient(90deg, transparent, ${config.accentColor}D8, transparent)`,
                }}
              />

              <p
                className={`${revealDelayed} max-w-[52ch] font-serif leading-relaxed`}
                style={{
                  color: config.textColor,
                  fontSize: `${messagePx}px`,
                  textShadow: textShadowStyle,
                }}
              >
                {config.message.trim() ||
                  'Wishing you warmth, quiet snowfall, and joy throughout the coming year.'}
              </p>

              {config.sender.trim() && (
                <div
                  className={`${revealLate} mt-7 flex flex-col ${
                    config.textAlign === 'left'
                      ? 'items-start'
                      : config.textAlign === 'right'
                        ? 'items-end'
                        : 'items-center'
                  }`}
                >
                  <span className="text-[11px] tracking-[0.22em] text-[#CFD5DA]">
                    With warm wishes
                  </span>
                  <span
                    className="mt-1.5 font-serif text-xl italic sm:text-2xl"
                    style={{ color: config.textColor, textShadow: textShadowStyle }}
                  >
                    {config.sender.trim()}
                  </span>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* Draggable Decorative Stickers */}
      {open &&
        config.stickers.map((st) => (
          <div
            key={st.id}
            onPointerDown={(e) => handleLayerPointerDown(e, 'sticker', st.id)}
            onPointerMove={handleLayerPointerMove}
            onPointerUp={handleLayerPointerUp}
            style={{
              left: `${st.x}%`,
              top: `${st.y}%`,
              transform: `translate(-50%, -50%) rotate(${st.rotation}deg)`,
            }}
            className={`absolute z-25 select-none touch-none ${
              draggableLayers
                ? 'cursor-grab active:cursor-grabbing hover:ring-1 hover:ring-[#D8B26E]/60 rounded-lg p-0.5'
                : 'pointer-events-none'
            }`}
            title={draggableLayers ? 'Drag to reposition sticker' : undefined}
          >
            <StickerGraphic
              stickerId={st.stickerId}
              color={st.color}
              size={isMobilePreview ? Math.round(st.size * 0.8) : st.size}
            />
          </div>
        ))}

      {/* Draggable Extra Text Boxes */}
      {open &&
        config.extraTexts.map((box) => {
          const bf = getFontById(box.fontFamily);
          return (
            <div
              key={box.id}
              onPointerDown={(e) => handleLayerPointerDown(e, 'text', box.id)}
              onPointerMove={handleLayerPointerMove}
              onPointerUp={handleLayerPointerUp}
              style={{
                left: `${box.x}%`,
                top: `${box.y}%`,
                fontFamily: bf.cssFamily,
                fontSize: `${isMobilePreview ? Math.round(box.fontSize * 0.82) : box.fontSize}px`,
                color: box.color,
                textShadow: '0 2px 12px rgba(0,0,0,0.65)',
                transform: `translate(-50%, -50%) rotate(${box.rotation}deg)`,
              }}
              className={`absolute z-25 max-w-[75%] whitespace-nowrap select-none touch-none ${
                draggableLayers
                  ? 'cursor-grab active:cursor-grabbing rounded border border-dashed border-transparent px-2 py-0.5 hover:border-[#D8B26E]/70 hover:bg-black/20'
                  : 'pointer-events-none'
              }`}
              title={draggableLayers ? 'Drag to reposition text' : undefined}
            >
              {box.text || 'Custom text'}
            </div>
          );
        })}

      {/* Viewer Controls Bar (Full-Screen Shared Link Mode Only) */}
      {mode === 'viewer' && (
        <div className="no-print fixed inset-x-0 bottom-5 z-30 flex items-center justify-center px-3">
          <div className="flex max-w-full flex-wrap items-center justify-center gap-1 rounded-full border border-[#D8B26E]/25 bg-[#06101B]/82 px-2.5 py-1.5 shadow-2xl backdrop-blur-xl">
            <button
              type="button"
              onClick={() => setSide(side === 'front' ? 'inside' : 'front')}
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-[#F2D9A2] transition-colors hover:bg-white/10 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>{side === 'front' ? 'Open inside' : 'View front'}</span>
            </button>
            <button
              type="button"
              onClick={handleReplay}
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-[#E8E4DA] transition-colors hover:bg-white/10 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Replay</span>
            </button>
            <button
              type="button"
              onClick={cycleSnow}
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-[#E8E4DA] transition-colors hover:bg-white/10 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Snowflake className="h-3.5 w-3.5" />
              <span>
                {localSnow === 'off' ? 'No snow' : localSnow === 'gentle' ? 'Gentle' : 'Heavy'}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setLocalLights((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors hover:bg-white/10 whitespace-nowrap shrink-0 cursor-pointer ${
                localLights ? 'text-[#F2D9A2]' : 'text-[#9AA8B4]'
              }`}
            >
              <Lightbulb className="h-3.5 w-3.5" />
              <span>Lights</span>
            </button>
            <button
              type="button"
              onClick={() => setLocalAurora((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors hover:bg-white/10 whitespace-nowrap shrink-0 cursor-pointer ${
                localAurora ? 'text-[#8CC9B0]' : 'text-[#9AA8B4]'
              }`}
            >
              <Waves className="h-3.5 w-3.5" />
              <span>Aurora</span>
            </button>
            <button
              type="button"
              onClick={() => setLocalSparkles((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors hover:bg-white/10 whitespace-nowrap shrink-0 cursor-pointer ${
                localSparkles ? 'text-[#F2D9A2]' : 'text-[#9AA8B4]'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Sparkles</span>
            </button>
            <button
              type="button"
              onClick={() => setLocalFireworks((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors hover:bg-white/10 whitespace-nowrap shrink-0 cursor-pointer ${
                localFireworks ? 'text-[#F2D9A2]' : 'text-[#9AA8B4]'
              }`}
            >
              <Flame className="h-3.5 w-3.5" />
              <span>Fireworks</span>
            </button>
            <button
              type="button"
              onClick={toggleSound}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors hover:bg-white/10 whitespace-nowrap shrink-0 cursor-pointer ${
                soundOn ? 'text-[#F2D9A2]' : 'text-[#E8E4DA]'
              }`}
            >
              {soundOn ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
              <span>{soundOn ? 'Mute' : 'Chime'}</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadPng}
              disabled={downloading}
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-[#E8E4DA] transition-colors hover:bg-white/10 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{downloading ? 'Saving...' : 'PNG'}</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-[#E8E4DA] transition-colors hover:bg-white/10 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print</span>
            </button>
            {onExitViewer && (
              <>
                <span aria-hidden="true" className="mx-1 h-4 w-px bg-white/15" />
                <button
                  type="button"
                  onClick={() => {
                    holidayChime.stop();
                    setSoundOn(false);
                    onExitViewer();
                  }}
                  className="inline-flex items-center rounded-full px-3 py-1.5 text-xs font-medium text-[#D8B26E] transition-colors hover:bg-[#D8B26E]/15 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Create your own
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
