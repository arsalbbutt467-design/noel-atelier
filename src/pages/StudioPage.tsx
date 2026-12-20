import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  FolderHeart,
  LayoutGrid,
  Mail,
  MailOpen,
  Monitor,
  RotateCcw,
  Smartphone,
} from 'lucide-react';
import type { CardConfig } from '../types/card';
import { SITE_BACKGROUNDS } from '../data/presets';
import { CardExperience } from '../components/CardExperience';
import { StudioPanel } from '../components/StudioPanel';

interface StudioPageProps {
  config: CardConfig;
  cardSide: 'front' | 'inside';
  onCardSideChange: (side: 'front' | 'inside') => void;
  envelopeOpen: boolean;
  onEnvelopeOpenChange: (open: boolean) => void;
  replaySignal: number;
  onReplay: () => void;
  canUndo: boolean;
  canRedo: boolean;
  onChange: (next: CardConfig) => void;
  onUndo: () => void;
  onRedo: () => void;
  onReset: () => void;
  onSaveCard: () => void;
  onPreviewFullScreen: () => void;
  onMoveExtraText: (id: string, x: number, y: number) => void;
  onMoveSticker: (id: string, x: number, y: number) => void;
  onNotify: (tone: 'success' | 'error' | 'info', message: string) => void;
}

export function StudioPage({
  config,
  cardSide,
  onCardSideChange,
  envelopeOpen,
  onEnvelopeOpenChange,
  replaySignal,
  onReplay,
  canUndo,
  canRedo,
  onChange,
  onUndo,
  onRedo,
  onReset,
  onSaveCard,
  onPreviewFullScreen,
  onMoveExtraText,
  onMoveSticker,
  onNotify,
}: StudioPageProps) {
  const [previewAspect, setPreviewAspect] = useState<'desktop' | 'mobile'>('desktop');
  const [studioBgFailed, setStudioBgFailed] = useState(false);

  return (
    <section className="relative min-h-[calc(100vh-65px)] overflow-hidden bg-[#050C15]">
      {!studioBgFailed && (
        <img
          src={SITE_BACKGROUNDS.studioWinterLodge}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          onError={() => setStudioBgFailed(true)}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-32"
        />
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050B12]/90 via-[#071523]/76 to-[#05100D]/92"
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-6 pb-16 pt-6 sm:pt-8 lg:px-10 lg:pb-20 lg:pt-8">
        <div className="no-print flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.24em] text-[#D8B26E]">
              Interactive Designer
            </p>
            <h1 className="mt-1.5 font-serif text-4xl font-medium tracking-tight text-[#F6F2E8] sm:text-5xl">
              Personalize your card
            </h1>
            <p className="mt-2 text-sm text-[#BAC5CE]">
              Drafts autosave in your browser. Drag stickers or extra text boxes
              directly on the preview.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              to="/templates"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#050C14]/80 px-3.5 py-2 text-xs font-medium text-[#E2DED4] backdrop-blur-md transition-colors hover:border-[#D8B26E]/55 hover:text-[#F2D9A2] whitespace-nowrap"
            >
              <LayoutGrid className="h-3.5 w-3.5 text-[#D8B26E]" />
              <span>Browse templates</span>
            </Link>
            <Link
              to="/saved"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#050C14]/80 px-3.5 py-2 text-xs font-medium text-[#E2DED4] backdrop-blur-md transition-colors hover:border-[#D8B26E]/55 hover:text-[#F2D9A2] whitespace-nowrap"
            >
              <FolderHeart className="h-3.5 w-3.5 text-[#D8B26E]" />
              <span>Saved cards</span>
            </Link>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Live Preview Stage */}
          <div className="flex flex-col lg:col-span-7 xl:col-span-8">
            <div className="no-print mb-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-1 rounded-xl bg-[#050C14]/85 p-1 backdrop-blur-md">
                  <button
                    type="button"
                    onClick={() => setPreviewAspect('desktop')}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium cursor-pointer ${
                      previewAspect === 'desktop'
                        ? 'bg-[#16293D] text-[#F2D9A2]'
                        : 'text-[#8FA0AE] hover:text-white'
                    }`}
                  >
                    <Monitor className="h-3.5 w-3.5" />
                    <span>Desktop</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewAspect('mobile')}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium cursor-pointer ${
                      previewAspect === 'mobile'
                        ? 'bg-[#16293D] text-[#F2D9A2]'
                        : 'text-[#8FA0AE] hover:text-white'
                    }`}
                  >
                    <Smartphone className="h-3.5 w-3.5" />
                    <span>Mobile</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onCardSideChange(cardSide === 'front' ? 'inside' : 'front')
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#D8B26E]/35 bg-[#050C14]/80 px-3 py-2 text-xs font-medium text-[#F2D9A2] backdrop-blur-md hover:bg-[#D8B26E]/15 cursor-pointer"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>{cardSide === 'front' ? 'View inside' : 'View front'}</span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                {config.envelopeReveal && (
                  <button
                    type="button"
                    onClick={() => onEnvelopeOpenChange(!envelopeOpen)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/12 bg-[#050C14]/80 px-3 py-2 text-xs font-medium text-[#E2DED4] backdrop-blur-md hover:border-[#D8B26E]/45 cursor-pointer"
                  >
                    {envelopeOpen ? (
                      <>
                        <Mail className="h-3.5 w-3.5 text-[#D8B26E]" />
                        <span>Envelope</span>
                      </>
                    ) : (
                      <>
                        <MailOpen className="h-3.5 w-3.5 text-[#D8B26E]" />
                        <span>Open card</span>
                      </>
                    )}
                  </button>
                )}
                <button
                  type="button"
                  onClick={onReplay}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/12 bg-[#050C14]/80 px-3 py-2 text-xs font-medium text-[#BAC5CE] backdrop-blur-md hover:text-white cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Replay</span>
                </button>
              </div>
            </div>

            <div className="glass-panel flex flex-1 items-center justify-center rounded-2xl p-3 sm:p-5">
              <CardExperience
                config={config}
                mode="preview"
                cardSide={cardSide}
                onCardSideChange={onCardSideChange}
                isEnvelopeOpen={envelopeOpen}
                onEnvelopeOpenChange={onEnvelopeOpenChange}
                previewAspect={previewAspect}
                replaySignal={replaySignal}
                draggableLayers
                onMoveExtraText={onMoveExtraText}
                onMoveSticker={onMoveSticker}
                onNotify={onNotify}
              />
            </div>
          </div>

          {/* 5-Tab Studio Panel */}
          <div className="no-print lg:col-span-5 xl:col-span-4">
            <StudioPanel
              config={config}
              cardSide={cardSide}
              canUndo={canUndo}
              canRedo={canRedo}
              onChange={onChange}
              onUndo={onUndo}
              onRedo={onRedo}
              onReset={onReset}
              onSaveCard={onSaveCard}
              onPreviewFullScreen={onPreviewFullScreen}
              onNotify={onNotify}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
