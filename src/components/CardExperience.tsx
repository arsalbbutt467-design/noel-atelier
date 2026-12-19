import { useEffect, useState } from 'react';
import {
  RotateCcw,
  Snowflake,
  Sparkles,
  Volume2,
  VolumeX,
  MailOpen,
  Lightbulb,
} from 'lucide-react';
import type { CardConfig, SnowIntensity } from '../types/card';
import { getThemeById } from '../data/presets';
import { HolidayCanvas } from './HolidayCanvas';
import { StringLights } from './StringLights';
import { holidayChime } from '../utils/chime';

interface CardExperienceProps {
  config: CardConfig;
  mode: 'preview' | 'viewer';
  isEnvelopeOpen?: boolean;
  onEnvelopeOpenChange?: (open: boolean) => void;
  onExitViewer?: () => void;
  previewAspect?: 'desktop' | 'mobile';
}

export function CardExperience({
  config,
  mode,
  isEnvelopeOpen,
  onEnvelopeOpenChange,
  onExitViewer,
  previewAspect = 'desktop',
}: CardExperienceProps) {
  const theme = getThemeById(config.theme);
  const [imageFailed, setImageFailed] = useState(false);
  const [internalOpen, setInternalOpen] = useState(!config.envelopeReveal);
  const [soundOn, setSoundOn] = useState(false);
  const [localSnow, setLocalSnow] = useState<SnowIntensity>(config.snow);
  const [localLights, setLocalLights] = useState<boolean>(config.lights);
  const [localSparkles, setLocalSparkles] = useState<boolean>(config.sparkles);
  const [revealKey, setRevealKey] = useState(0);

  const open = isEnvelopeOpen !== undefined ? isEnvelopeOpen : internalOpen;

  useEffect(() => {
    setImageFailed(false);
  }, [theme.imageUrl]);

  useEffect(() => {
    setLocalSnow(config.snow);
    setLocalLights(config.lights);
    setLocalSparkles(config.sparkles);
  }, [config.snow, config.lights, config.sparkles]);

  useEffect(() => {
    return () => {
      if (mode === 'viewer') {
        holidayChime.stop();
      }
    };
  }, [mode]);

  const setOpen = (next: boolean) => {
    if (onEnvelopeOpenChange) {
      onEnvelopeOpenChange(next);
    } else {
      setInternalOpen(next);
    }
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

  const activeSnow = mode === 'viewer' ? localSnow : config.snow;
  const activeLights = mode === 'viewer' ? localLights : config.lights;
  const activeSparkles = mode === 'viewer' ? localSparkles : config.sparkles;
  const isNewYear = theme.id === 'champagne-new-year';

  const containerClasses =
    mode === 'viewer'
      ? 'relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#070B0E]'
      : previewAspect === 'mobile'
        ? 'relative mx-auto flex aspect-[9/15.5] w-full max-w-[360px] items-center justify-center overflow-hidden rounded-2xl border border-white/12 bg-[#070B0E] shadow-2xl transition-all duration-300'
        : 'relative flex aspect-[16/10] w-full min-h-[420px] items-center justify-center overflow-hidden rounded-2xl border border-white/12 bg-[#070B0E] shadow-2xl transition-all duration-300';

  const recipientDisplay = config.recipient.trim() || 'Emma';
  const occasionDisplay = config.occasion.trim() || 'Merry Christmas';

  return (
    <div
      className={containerClasses}
      style={{ backgroundImage: theme.fallbackGradient }}
    >
      {/* Background Photography */}
      {!imageFailed && (
        <img
          src={theme.imageUrl}
          alt={`${theme.name} holiday scene`}
          referrerPolicy="no-referrer"
          onError={() => setImageFailed(true)}
          className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-transform duration-1000 ease-out ${
            open ? 'scale-100 opacity-100' : 'scale-105 opacity-75'
          }`}
        />
      )}

      {/* Contrast Scrim */}
      <div className={`pointer-events-none absolute inset-0 ${theme.scrimClass}`} />

      {/* Subtle Warm Horizon Halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          background:
            'radial-gradient(ellipse at 50% 48%, rgba(216,178,110,0.12) 0%, transparent 62%)',
        }}
      />

      {/* Twinkling Fairy Lights */}
      <StringLights visible={activeLights} palette={theme.bulbPalette} />

      {/* Falling Snow & Golden Sparkles / Fireworks */}
      <HolidayCanvas
        snow={activeSnow}
        sparkles={activeSparkles}
        fireworkMode={isNewYear}
        accentHex={theme.accentHex}
      />

      {/* Envelope / Wax Seal Reveal Cover */}
      {!open ? (
        <div className="relative z-20 flex w-full max-w-md flex-col items-center px-6 py-12 text-center">
          <div className="relative w-full rounded-xl border border-[#D8B26E]/35 bg-[#0C1217]/82 px-8 py-10 backdrop-blur-md shadow-2xl">
            <div className="pointer-events-none absolute inset-3 rounded-lg border border-[#D8B26E]/18" />

            <p className="text-xs font-medium tracking-[0.22em] text-[#D8B26E]">
              {config.subtitle || 'Holiday Greeting'}
            </p>
            <h2 className="mt-4 font-serif text-4xl font-medium tracking-tight text-[#F5F2EA] sm:text-5xl">
              For {recipientDisplay}
            </h2>
            {config.sender.trim() && (
              <p className="mt-3 text-sm text-[#B7BFC4]">
                Sent by {config.sender.trim()}
              </p>
            )}

            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={handleOpenEnvelope}
                className="animate-seal-float group inline-flex items-center gap-2.5 rounded-full bg-[#D8B26E] px-7 py-3 text-sm font-semibold text-[#0B1014] shadow-[0_0_28px_rgba(216,178,110,0.35)] transition-all duration-200 hover:bg-[#EBD09C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EBD09C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C1217] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <MailOpen className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5" />
                <span>Open your card</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* Revealed Greeting Card Stage */
        <div
          key={revealKey}
          className={`relative z-20 flex w-full flex-col items-center justify-center text-center ${
            previewAspect === 'mobile' && mode === 'preview'
              ? 'px-6 py-14'
              : 'max-w-3xl px-8 py-16 sm:px-12'
          }`}
        >
          {/* Delicate Editorial Frame Corners */}
          <div className="pointer-events-none absolute inset-4 sm:inset-7 md:inset-9">
            <span className="absolute left-0 top-0 h-5 w-5 border-l border-t border-[#D8B26E]/45" />
            <span className="absolute right-0 top-0 h-5 w-5 border-r border-t border-[#D8B26E]/45" />
            <span className="absolute bottom-0 left-0 h-5 w-5 border-b border-l border-[#D8B26E]/45" />
            <span className="absolute bottom-0 right-0 h-5 w-5 border-b border-r border-[#D8B26E]/45" />
          </div>

          {config.subtitle.trim() && (
            <p className="animate-card-reveal text-xs font-medium tracking-[0.26em] text-[#E8CF9C]">
              {config.subtitle.trim()}
            </p>
          )}

          <h1
            className={`animate-card-reveal font-serif font-medium tracking-tight text-[#FBF9F4] drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)] ${
              previewAspect === 'mobile' && mode === 'preview'
                ? 'mt-3 text-4xl leading-[1.08]'
                : mode === 'viewer'
                  ? 'mt-4 text-5xl leading-[1.06] sm:text-6xl md:text-7xl'
                  : 'mt-3 text-4xl leading-[1.08] sm:text-5xl lg:text-6xl'
            }`}
          >
            <span className="block">{occasionDisplay},</span>
            <span
              className="mt-1 block italic"
              style={{ color: theme.accentHex }}
            >
              {recipientDisplay}
            </span>
          </h1>

          {/* Fine Gold Divider */}
          <div
            aria-hidden="true"
            className="animate-card-reveal-delayed mx-auto my-5 h-px w-20 bg-gradient-to-r from-transparent via-[#D8B26E]/80 to-transparent"
          />

          <p
            className={`animate-card-reveal-delayed mx-auto max-w-[52ch] font-serif leading-relaxed text-[#EFEBE1] drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)] ${
              previewAspect === 'mobile' && mode === 'preview'
                ? 'text-base'
                : mode === 'viewer'
                  ? 'text-xl sm:text-2xl'
                  : 'text-lg sm:text-xl'
            }`}
          >
            {config.message.trim() ||
              'Wishing you warmth, quiet snowfall, and joy throughout the coming year.'}
          </p>

          {config.sender.trim() && (
            <div className="animate-card-reveal-late mt-7 flex flex-col items-center">
              <span className="text-[11px] tracking-[0.22em] text-[#C8C3B8]">
                With warm wishes
              </span>
              <span className="mt-1.5 font-serif text-xl italic text-[#F5F2EA] sm:text-2xl">
                {config.sender.trim()}
              </span>
            </div>
          )}
        </div>
      )}

      {/* Unobtrusive Viewer Controls (only in full-screen shareable link mode) */}
      {mode === 'viewer' && (
        <div className="fixed inset-x-0 bottom-5 z-30 flex items-center justify-center px-4">
          <div className="flex flex-wrap items-center justify-center gap-1 rounded-full border border-white/15 bg-[#0A1015]/72 px-2 py-1.5 backdrop-blur-md">
            <button
              type="button"
              onClick={handleReplay}
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-[#E8E4DA] transition-colors hover:bg-white/10 whitespace-nowrap shrink-0 cursor-pointer"
              title="Replay reveal"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Replay</span>
            </button>
            <button
              type="button"
              onClick={cycleSnow}
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-[#E8E4DA] transition-colors hover:bg-white/10 whitespace-nowrap shrink-0 cursor-pointer"
              title="Cycle snow intensity"
            >
              <Snowflake className="h-3.5 w-3.5" />
              <span>
                Snow: {localSnow === 'off' ? 'Off' : localSnow === 'gentle' ? 'Gentle' : 'Heavy'}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setLocalLights((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors hover:bg-white/10 whitespace-nowrap shrink-0 cursor-pointer ${
                localLights ? 'text-[#EBD09C]' : 'text-[#9AA3A8]'
              }`}
              title="Toggle lights"
            >
              <Lightbulb className="h-3.5 w-3.5" />
              <span>Lights</span>
            </button>
            <button
              type="button"
              onClick={() => setLocalSparkles((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors hover:bg-white/10 whitespace-nowrap shrink-0 cursor-pointer ${
                localSparkles ? 'text-[#EBD09C]' : 'text-[#9AA3A8]'
              }`}
              title="Toggle sparkles"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Sparkles</span>
            </button>
            <button
              type="button"
              onClick={toggleSound}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors hover:bg-white/10 whitespace-nowrap shrink-0 cursor-pointer ${
                soundOn ? 'text-[#EBD09C]' : 'text-[#E8E4DA]'
              }`}
              title={soundOn ? 'Mute holiday chime' : 'Play holiday chime'}
            >
              {soundOn ? (
                <Volume2 className="h-3.5 w-3.5" />
              ) : (
                <VolumeX className="h-3.5 w-3.5" />
              )}
              <span>{soundOn ? 'Chime on' : 'Chime'}</span>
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
