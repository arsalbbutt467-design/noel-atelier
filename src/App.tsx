import { useEffect, useState } from 'react';
import { Monitor, Smartphone, Mail, MailOpen, RotateCcw } from 'lucide-react';
import type { CardConfig, CardTheme, SavedCardRecord } from './types/card';
import {
  CARD_THEMES,
  DEFAULT_CARD_CONFIG,
  INITIAL_SAVED_CARDS,
} from './data/presets';
import { buildShareUrl, readCardFromUrl } from './utils/shareLink';
import { CardExperience } from './components/CardExperience';
import { StudioPanel } from './components/StudioPanel';
import { SavedCardsSection } from './components/SavedCardsSection';
import { SellerKitSection } from './components/SellerKitSection';

const STORAGE_KEY = 'noel_atelier_saved_cards_v1';

function loadSavedCards(): SavedCardRecord[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_SAVED_CARDS;
    const parsed = JSON.parse(raw) as SavedCardRecord[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_SAVED_CARDS;
  } catch {
    return INITIAL_SAVED_CARDS;
  }
}

export default function App() {
  const [viewerConfig, setViewerConfig] = useState<CardConfig | null>(() =>
    typeof window !== 'undefined' ? readCardFromUrl() : null
  );
  const [config, setConfig] = useState<CardConfig>(DEFAULT_CARD_CONFIG);
  const [savedCards, setSavedCards] = useState<SavedCardRecord[]>(() =>
    typeof window !== 'undefined' ? loadSavedCards() : INITIAL_SAVED_CARDS
  );
  const [previewAspect, setPreviewAspect] = useState<'desktop' | 'mobile'>('desktop');
  const [envelopeOpen, setEnvelopeOpen] = useState<boolean>(true);
  const [saveFeedback, setSaveFeedback] = useState<boolean>(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(savedCards));
    } catch {
      // Ignore quota errors
    }
  }, [savedCards]);

  useEffect(() => {
    const onPopState = () => {
      setViewerConfig(readCardFromUrl());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (!config.envelopeReveal) {
      setEnvelopeOpen(true);
    }
  }, [config.envelopeReveal]);

  const handleOpenViewer = (target: CardConfig) => {
    try {
      const shareUrl = buildShareUrl(target);
      window.history.pushState({}, '', shareUrl);
    } catch {
      // Safe fallback if pushState is restricted
    }
    setViewerConfig(target);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleExitViewer = () => {
    try {
      const url = new URL(window.location.href);
      url.search = '';
      url.hash = '';
      window.history.pushState({}, '', url.toString());
    } catch {
      // Safe fallback
    }
    setViewerConfig(null);
  };

  const handleSaveCard = () => {
    const newRecord: SavedCardRecord = {
      id: `card-${Date.now()}`,
      clientLabel: config.recipient.trim() || 'Untitled card',
      status: 'draft',
      createdAt: Date.now(),
      config: { ...config },
    };
    setSavedCards((prev) => [newRecord, ...prev]);
    setSaveFeedback(true);
    window.setTimeout(() => setSaveFeedback(false), 2000);
  };

  const handleApplyTemplate = (theme: CardTheme) => {
    setConfig((prev) => ({
      ...prev,
      theme: theme.id,
      occasion: theme.defaultOccasion,
      subtitle: theme.defaultSubtitle,
      snow: theme.defaultSnow,
      sparkles: theme.defaultSparkles,
    }));
    setEnvelopeOpen(true);
    const el = document.getElementById('studio');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleLoadRecord = (record: SavedCardRecord) => {
    setConfig({ ...record.config });
    setEnvelopeOpen(true);
    const el = document.getElementById('studio');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleToggleStatus = (id: string) => {
    setSavedCards((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status: item.status === 'delivered' ? 'draft' : 'delivered',
            }
          : item
      )
    );
  };

  const handleDeleteRecord = (id: string) => {
    setSavedCards((prev) => prev.filter((item) => item.id !== id));
  };

  // Pure full-screen recipient view when opened via shared ?card= link
  if (viewerConfig) {
    return (
      <CardExperience
        config={viewerConfig}
        mode="viewer"
        onExitViewer={handleExitViewer}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#090E12] text-[#F5F2EA]">
      {/* Strictly Compliant 3-Zone Top Bar */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#090E12]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-8 px-6 py-4 lg:px-10">
          <a
            href="#studio"
            className="font-serif text-2xl font-semibold tracking-tight text-[#F5F2EA] whitespace-nowrap shrink-0"
          >
            Noel Atelier
          </a>

          <nav className="hidden items-center gap-7 text-sm font-medium text-[#9AA3A8] md:flex">
            <a
              href="#studio"
              className="transition-colors hover:text-[#F5F2EA] whitespace-nowrap shrink-0"
            >
              Studio
            </a>
            <a
              href="#templates"
              className="transition-colors hover:text-[#F5F2EA] whitespace-nowrap shrink-0"
            >
              Templates
            </a>
            <a
              href="#saved"
              className="transition-colors hover:text-[#F5F2EA] whitespace-nowrap shrink-0"
            >
              Saved Cards
            </a>
            <a
              href="#seller-kit"
              className="transition-colors hover:text-[#F5F2EA] whitespace-nowrap shrink-0"
            >
              Seller Kit
            </a>
          </nav>

          <button
            type="button"
            onClick={() => handleOpenViewer(config)}
            className="rounded-lg bg-[#D8B26E] px-4 py-2 text-xs font-semibold text-[#0B1014] transition-colors hover:bg-[#EBD09C] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Preview Card
          </button>
        </div>
      </header>

      <main>
        {/* Hero & Live Interactive Studio Split */}
        <section
          id="studio"
          className="mx-auto max-w-[1280px] px-6 pb-20 pt-10 lg:px-10 lg:pt-12"
        >
          <div className="max-w-2xl">
            <h1 className="font-serif text-[clamp(2.25rem,4vw,3.5rem)] font-medium leading-[1.08] tracking-tight text-[#F5F2EA]">
              Custom animated holiday cards, delivered as a single link
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[#9AA3A8]">
              Personalize the name, message, falling snow, and twinkling fairy lights.
              Copy one live link and send your client a full-screen card ready for
              Christmas or New Year.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
            {/* Live Card Preview Stage (Dominant Anchor) */}
            <div className="flex flex-col lg:col-span-7 xl:col-span-8">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-1 rounded-lg bg-[#10171D] p-1">
                  <button
                    type="button"
                    onClick={() => setPreviewAspect('desktop')}
                    className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      previewAspect === 'desktop'
                        ? 'bg-[#1D2730] text-[#F5F2EA]'
                        : 'text-[#8C969C] hover:text-[#E2DED4]'
                    }`}
                  >
                    <Monitor className="h-3.5 w-3.5" />
                    <span>Desktop</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewAspect('mobile')}
                    className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      previewAspect === 'mobile'
                        ? 'bg-[#1D2730] text-[#F5F2EA]'
                        : 'text-[#8C969C] hover:text-[#E2DED4]'
                    }`}
                  >
                    <Smartphone className="h-3.5 w-3.5" />
                    <span>Mobile</span>
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  {config.envelopeReveal && (
                    <button
                      type="button"
                      onClick={() => setEnvelopeOpen((v) => !v)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#10171D] px-3 py-1.5 text-xs font-medium text-[#E2DED4] transition-colors hover:border-white/25 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {envelopeOpen ? (
                        <>
                          <Mail className="h-3.5 w-3.5 text-[#D8B26E]" />
                          <span>Show envelope</span>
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
                    onClick={() => {
                      setEnvelopeOpen(false);
                      window.setTimeout(() => setEnvelopeOpen(true), 180);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#10171D] px-3 py-1.5 text-xs font-medium text-[#9AA3A8] transition-colors hover:border-white/25 hover:text-[#F5F2EA] whitespace-nowrap shrink-0 cursor-pointer"
                    title="Replay text reveal"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Replay</span>
                  </button>
                </div>
              </div>

              <div className="flex flex-1 items-center justify-center rounded-2xl border border-white/8 bg-[#0C1217] p-3 sm:p-5">
                <CardExperience
                  config={config}
                  mode="preview"
                  isEnvelopeOpen={envelopeOpen}
                  onEnvelopeOpenChange={setEnvelopeOpen}
                  previewAspect={previewAspect}
                />
              </div>
            </div>

            {/* Studio Editor Panel */}
            <div className="lg:col-span-5 xl:col-span-4">
              <StudioPanel
                config={config}
                onChange={setConfig}
                onSaveCard={handleSaveCard}
                onPreviewFullScreen={() => handleOpenViewer(config)}
                saveFeedback={saveFeedback}
              />
            </div>
          </div>
        </section>

        {/* Curated Templates Collection */}
        <section
          id="templates"
          className="mx-auto max-w-[1280px] border-t border-white/10 px-6 py-20 lg:px-10"
        >
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-serif text-3xl font-medium tracking-tight text-[#F5F2EA] sm:text-4xl">
                Curated seasonal scenes
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#9AA3A8]">
                Select any backdrop to load its lighting, snowfall, and typography
                pairing directly into the studio.
              </p>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {CARD_THEMES.map((theme) => {
              const active = config.theme === theme.id;
              return (
                <button
                  key={theme.id}
                  type="button"
                  onClick={() => handleApplyTemplate(theme)}
                  className={`group flex flex-col overflow-hidden rounded-2xl border text-left transition-all cursor-pointer ${
                    active
                      ? 'border-[#D8B26E]/70 bg-[#141D24]'
                      : 'border-white/10 bg-[#10171D] hover:border-white/25'
                  }`}
                >
                  <div
                    className="relative aspect-[16/9] w-full overflow-hidden"
                    style={{ backgroundImage: theme.fallbackGradient }}
                  >
                    <img
                      src={theme.imageUrl}
                      alt={theme.name}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                    <div className={`absolute inset-0 ${theme.scrimClass}`} />
                    <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
                      <span className="text-[11px] tracking-[0.22em] text-[#E8CF9C]">
                        {theme.defaultSubtitle}
                      </span>
                      <span className="mt-2 font-serif text-3xl font-medium text-[#FBF9F4] sm:text-4xl">
                        {theme.defaultOccasion},{' '}
                        <span className="italic" style={{ color: theme.accentHex }}>
                          Emma
                        </span>
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="font-serif text-2xl font-medium text-[#F5F2EA]">
                          {theme.name}
                        </h3>
                        <span className="text-xs text-[#9AA3A8] whitespace-nowrap">
                          {theme.seasonLabel}
                        </span>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-[#9AA3A8]">
                        {theme.description}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center text-xs font-medium text-[#D8B26E] transition-colors group-hover:text-[#EBD09C]">
                      {active ? 'Active in studio' : 'Use this scene'}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Saved Client Cards */}
        <SavedCardsSection
          records={savedCards}
          onLoad={handleLoadRecord}
          onPreview={(record) => handleOpenViewer(record.config)}
          onToggleStatus={handleToggleStatus}
          onDelete={handleDeleteRecord}
        />

        {/* Fiverr & Upwork Seller Kit */}
        <SellerKitSection />
      </main>

      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-4 px-6 py-8 text-xs text-[#8C969C] sm:flex-row lg:px-10">
          <span className="font-serif text-base font-medium text-[#E2DED4]">
            Noel Atelier
          </span>
          <div className="flex items-center gap-6">
            <a href="#studio" className="transition-colors hover:text-[#F5F2EA]">
              Studio
            </a>
            <a href="#templates" className="transition-colors hover:text-[#F5F2EA]">
              Templates
            </a>
            <a href="#saved" className="transition-colors hover:text-[#F5F2EA]">
              Saved Cards
            </a>
            <a href="#seller-kit" className="transition-colors hover:text-[#F5F2EA]">
              Seller Kit
            </a>
          </div>
          <span>Personalized holiday greeting studio</span>
        </div>
      </footer>
    </div>
  );
}
