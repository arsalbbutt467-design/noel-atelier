import { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Save,
  Send,
  Snowflake,
  Lightbulb,
  Sparkles,
  Mail,
} from 'lucide-react';
import type { CardConfig, CardThemeId, SnowIntensity } from '../types/card';
import {
  CARD_THEMES,
  MESSAGE_PRESETS,
  OCCASION_OPTIONS,
  SELLER_KIT,
} from '../data/presets';
import { buildShareUrl, copyTextToClipboard } from '../utils/shareLink';

interface StudioPanelProps {
  config: CardConfig;
  onChange: (next: CardConfig) => void;
  onSaveCard: () => void;
  onPreviewFullScreen: () => void;
  saveFeedback: boolean;
}

export function StudioPanel({
  config,
  onChange,
  onSaveCard,
  onPreviewFullScreen,
  saveFeedback,
}: StudioPanelProps) {
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedNote, setCopiedNote] = useState(false);

  const shareUrl = buildShareUrl(config);

  const updateField = <K extends keyof CardConfig>(key: K, value: CardConfig[K]) => {
    onChange({ ...config, [key]: value });
  };

  const handleSelectTheme = (themeId: CardThemeId) => {
    const picked = CARD_THEMES.find((t) => t.id === themeId);
    if (!picked) return;
    onChange({
      ...config,
      theme: picked.id,
      snow: picked.defaultSnow,
      sparkles: picked.defaultSparkles,
    });
  };

  const handleCopyLink = async () => {
    const ok = await copyTextToClipboard(shareUrl);
    if (ok) {
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2400);
    }
  };

  const handleCopyClientNote = async () => {
    const msg = SELLER_KIT.deliveryMessage(config.recipient.trim() || 'your friend', shareUrl);
    const ok = await copyTextToClipboard(msg);
    if (ok) {
      setCopiedNote(true);
      window.setTimeout(() => setCopiedNote(false), 2400);
    }
  };

  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#10171D] p-5 sm:p-6">
      <div className="space-y-5">
        {/* Occasion selector */}
        <div>
          <label className="mb-2 block text-xs font-medium text-[#9AA3A8]">
            Greeting occasion
          </label>
          <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-[#090E12] p-1">
            {OCCASION_OPTIONS.map((occasion) => {
              const active = config.occasion === occasion;
              return (
                <button
                  key={occasion}
                  type="button"
                  onClick={() => updateField('occasion', occasion)}
                  className={`rounded-lg px-2.5 py-2 text-xs font-medium transition-colors whitespace-nowrap truncate cursor-pointer ${
                    active
                      ? 'bg-[#1D2730] text-[#F5F2EA]'
                      : 'text-[#8C969C] hover:text-[#E2DED4]'
                  }`}
                >
                  {occasion}
                </button>
              );
            })}
          </div>
        </div>

        {/* Recipient & Sender */}
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="recipient-input"
              className="mb-1.5 block text-xs font-medium text-[#9AA3A8]"
            >
              Recipient name
            </label>
            <input
              id="recipient-input"
              type="text"
              maxLength={60}
              value={config.recipient}
              onChange={(e) => updateField('recipient', e.target.value)}
              placeholder="Emma"
              className="w-full rounded-lg border border-white/10 bg-[#090E12] px-3.5 py-2.5 text-sm text-[#F5F2EA] placeholder-[#5A656C] transition-colors focus:border-[#D8B26E] focus:outline-none"
            />
          </div>
          <div>
            <label
              htmlFor="sender-input"
              className="mb-1.5 block text-xs font-medium text-[#9AA3A8]"
            >
              From (sender)
            </label>
            <input
              id="sender-input"
              type="text"
              maxLength={60}
              value={config.sender}
              onChange={(e) => updateField('sender', e.target.value)}
              placeholder="Daniel & Family"
              className="w-full rounded-lg border border-white/10 bg-[#090E12] px-3.5 py-2.5 text-sm text-[#F5F2EA] placeholder-[#5A656C] transition-colors focus:border-[#D8B26E] focus:outline-none"
            />
          </div>
        </div>

        {/* Subtitle / Year */}
        <div>
          <label
            htmlFor="subtitle-input"
            className="mb-1.5 block text-xs font-medium text-[#9AA3A8]"
          >
            Year or top caption
          </label>
          <input
            id="subtitle-input"
            type="text"
            maxLength={50}
            value={config.subtitle}
            onChange={(e) => updateField('subtitle', e.target.value)}
            placeholder="December 2026"
            className="w-full rounded-lg border border-white/10 bg-[#090E12] px-3.5 py-2 text-sm text-[#F5F2EA] placeholder-[#5A656C] transition-colors focus:border-[#D8B26E] focus:outline-none"
          />
        </div>

        {/* Message + Presets */}
        <div>
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <label
              htmlFor="message-input"
              className="text-xs font-medium text-[#9AA3A8]"
            >
              Personal message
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
                  className="text-[11px] font-medium text-[#C8B287] underline-offset-4 transition-colors hover:text-[#EBD09C] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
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
            placeholder="Write a warm note for your customer's card..."
            className="w-full resize-none rounded-lg border border-white/10 bg-[#090E12] px-3.5 py-2.5 text-sm leading-relaxed text-[#F5F2EA] placeholder-[#5A656C] transition-colors focus:border-[#D8B26E] focus:outline-none"
          />
        </div>

        {/* Visual Theme Thumbnails */}
        <div>
          <span className="mb-2 block text-xs font-medium text-[#9AA3A8]">
            Backdrop theme
          </span>
          <div className="grid grid-cols-2 gap-2">
            {CARD_THEMES.map((theme) => {
              const selected = config.theme === theme.id;
              return (
                <button
                  key={theme.id}
                  type="button"
                  onClick={() => handleSelectTheme(theme.id)}
                  className={`group relative flex items-center gap-2.5 rounded-lg border p-2 text-left transition-all cursor-pointer ${
                    selected
                      ? 'border-[#D8B26E] bg-[#18222B]'
                      : 'border-white/10 bg-[#090E12] hover:border-white/25'
                  }`}
                >
                  <div
                    className="h-9 w-12 shrink-0 overflow-hidden rounded"
                    style={{ backgroundImage: theme.fallbackGradient }}
                  >
                    <img
                      src={theme.imageUrl}
                      alt={theme.name}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <span className="block truncate text-xs font-medium text-[#F5F2EA]">
                      {theme.name}
                    </span>
                    <span className="block truncate text-[11px] text-[#8C969C]">
                      {theme.seasonLabel.split(' · ')[0]}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Animation Controls */}
        <div className="space-y-3 border-t border-white/10 pt-4">
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B7BFC4]">
              <Snowflake className="h-3.5 w-3.5 text-[#D8B26E]" />
              Falling snow
            </span>
            <div className="flex items-center gap-1 rounded-lg bg-[#090E12] p-0.5">
              {(['off', 'gentle', 'heavy'] as SnowIntensity[]).map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => updateField('snow', level)}
                  className={`rounded-md px-2.5 py-1 text-[11px] font-medium capitalize transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    config.snow === level
                      ? 'bg-[#1D2730] text-[#F5F2EA]'
                      : 'text-[#8C969C] hover:text-[#E2DED4]'
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => updateField('lights', !config.lights)}
              className={`flex items-center justify-center gap-1.5 rounded-lg border px-2 py-2 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                config.lights
                  ? 'border-[#D8B26E]/60 bg-[#D8B26E]/12 text-[#EBD09C]'
                  : 'border-white/10 bg-[#090E12] text-[#8C969C] hover:text-[#F5F2EA]'
              }`}
            >
              <Lightbulb className="h-3.5 w-3.5" />
              <span>Lights</span>
            </button>
            <button
              type="button"
              onClick={() => updateField('sparkles', !config.sparkles)}
              className={`flex items-center justify-center gap-1.5 rounded-lg border px-2 py-2 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                config.sparkles
                  ? 'border-[#D8B26E]/60 bg-[#D8B26E]/12 text-[#EBD09C]'
                  : 'border-white/10 bg-[#090E12] text-[#8C969C] hover:text-[#F5F2EA]'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Sparkles</span>
            </button>
            <button
              type="button"
              onClick={() => updateField('envelopeReveal', !config.envelopeReveal)}
              className={`flex items-center justify-center gap-1.5 rounded-lg border px-2 py-2 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                config.envelopeReveal
                  ? 'border-[#D8B26E]/60 bg-[#D8B26E]/12 text-[#EBD09C]'
                  : 'border-white/10 bg-[#090E12] text-[#8C969C] hover:text-[#F5F2EA]'
              }`}
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Envelope</span>
            </button>
          </div>
        </div>
      </div>

      {/* Share & Delivery Actions */}
      <div className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
        <button
          type="button"
          onClick={handleCopyLink}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#D8B26E] px-4 py-3 text-sm font-semibold text-[#0B1014] transition-colors hover:bg-[#EBD09C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EBD09C] cursor-pointer"
        >
          {copiedLink ? (
            <>
              <Check className="h-4 w-4" />
              <span>Live card link copied</span>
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
            className="flex items-center justify-center gap-1.5 rounded-lg border border-white/12 bg-[#090E12] px-3 py-2.5 text-xs font-medium text-[#E8E4DA] transition-colors hover:border-white/25 hover:text-white whitespace-nowrap cursor-pointer"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span>Open card view</span>
          </button>
          <button
            type="button"
            onClick={onSaveCard}
            className="flex items-center justify-center gap-1.5 rounded-lg border border-white/12 bg-[#090E12] px-3 py-2.5 text-xs font-medium text-[#E8E4DA] transition-colors hover:border-white/25 hover:text-white whitespace-nowrap cursor-pointer"
          >
            {saveFeedback ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#D8B26E]" />
                <span className="text-[#EBD09C]">Saved</span>
              </>
            ) : (
              <>
                <Save className="h-3.5 w-3.5" />
                <span>Save to list</span>
              </>
            )}
          </button>
        </div>

        <button
          type="button"
          onClick={handleCopyClientNote}
          className="flex w-full items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium text-[#C8B287] transition-colors hover:bg-white/5 hover:text-[#EBD09C] cursor-pointer"
        >
          {copiedNote ? (
            <>
              <Check className="h-3.5 w-3.5" />
              <span>Client delivery message copied</span>
            </>
          ) : (
            <>
              <Send className="h-3.5 w-3.5" />
              <span>Copy ready-to-send client message</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
