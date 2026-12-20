import { useCallback, useEffect, useRef, useState } from 'react';
import { BrowserRouter, Route, Routes, useNavigate } from 'react-router-dom';
import { AlertCircle, Check, Info } from 'lucide-react';
import type {
  CardConfig,
  CardTemplate,
  RecentDesignItem,
  SavedCardRecord,
  ToastNotice,
} from './types/card';
import {
  DEFAULT_BG_SETTINGS,
  DEFAULT_CARD_CONFIG,
  INITIAL_RECENTS,
  INITIAL_SAVED_CARDS,
} from './data/presets';
import { buildShareUrl, readCardFromUrl } from './utils/shareLink';
import { CardExperience } from './components/CardExperience';
import { SiteLayout } from './components/SiteLayout';
import { HomePage } from './pages/HomePage';
import { StudioPage } from './pages/StudioPage';
import { TemplatesPage } from './pages/TemplatesPage';
import { SavedCardsPage } from './pages/SavedCardsPage';
import { SellerKitPage } from './pages/SellerKitPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';

const STORAGE_SAVED = 'noel_atelier_saved_cards_v3';
const STORAGE_SAVED_V2 = 'noel_atelier_saved_cards_v2';
const STORAGE_DRAFT = 'noel_atelier_draft_v3';
const STORAGE_FAVS = 'noel_atelier_favorites_v3';
const STORAGE_RECENTS = 'noel_atelier_recents_v3';

function getRouterBasename(): string | undefined {
  const rawBase = import.meta.env.BASE_URL || '/';
  if (rawBase === '/' || rawBase === './') return undefined;
  return rawBase.replace(/\/+$/, '');
}

function normalizeConfig(raw: Partial<CardConfig> | undefined): CardConfig {
  if (!raw || typeof raw !== 'object') return DEFAULT_CARD_CONFIG;
  return {
    ...DEFAULT_CARD_CONFIG,
    ...raw,
    bgSettings: {
      ...DEFAULT_BG_SETTINGS,
      ...(raw.bgSettings || {}),
    },
    extraTexts: Array.isArray(raw.extraTexts) ? raw.extraTexts : [],
    stickers: Array.isArray(raw.stickers) ? raw.stickers : [],
  };
}

function loadSavedCards(): SavedCardRecord[] {
  try {
    const rawV3 = window.localStorage.getItem(STORAGE_SAVED);
    if (rawV3) {
      const parsed = JSON.parse(rawV3) as SavedCardRecord[];
      if (Array.isArray(parsed)) {
        return parsed.map((r) => ({ ...r, config: normalizeConfig(r.config) }));
      }
    }
    const rawV2 = window.localStorage.getItem(STORAGE_SAVED_V2);
    if (rawV2) {
      const parsed = JSON.parse(rawV2) as SavedCardRecord[];
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.map((r) => ({ ...r, config: normalizeConfig(r.config) }));
      }
    }
    return INITIAL_SAVED_CARDS;
  } catch {
    return INITIAL_SAVED_CARDS;
  }
}

function loadDraft(): CardConfig {
  try {
    const raw = window.localStorage.getItem(STORAGE_DRAFT);
    if (!raw) return DEFAULT_CARD_CONFIG;
    return normalizeConfig(JSON.parse(raw) as Partial<CardConfig>);
  } catch {
    return DEFAULT_CARD_CONFIG;
  }
}

function loadFavorites(): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_FAVS);
    if (!raw) return ['classic-grand-tree', 'luxury-fireside-gold'];
    const parsed = JSON.parse(raw) as string[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadRecents(): RecentDesignItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_RECENTS);
    if (!raw) return INITIAL_RECENTS;
    const parsed = JSON.parse(raw) as RecentDesignItem[];
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed.map((r) => ({ ...r, config: normalizeConfig(r.config) }));
    }
    return INITIAL_RECENTS;
  } catch {
    return INITIAL_RECENTS;
  }
}

function NoelAtelierShell() {
  const navigate = useNavigate();
  const returnUrlRef = useRef<string | null>(null);

  const [viewerConfig, setViewerConfig] = useState<CardConfig | null>(() =>
    typeof window !== 'undefined' ? readCardFromUrl() : null
  );
  const [config, setConfig] = useState<CardConfig>(() =>
    typeof window !== 'undefined' ? loadDraft() : DEFAULT_CARD_CONFIG
  );
  const [undoStack, setUndoStack] = useState<CardConfig[]>([]);
  const [redoStack, setRedoStack] = useState<CardConfig[]>([]);
  const [savedCards, setSavedCards] = useState<SavedCardRecord[]>(() =>
    typeof window !== 'undefined' ? loadSavedCards() : INITIAL_SAVED_CARDS
  );
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() =>
    typeof window !== 'undefined' ? loadFavorites() : []
  );
  const [recents, setRecents] = useState<RecentDesignItem[]>(() =>
    typeof window !== 'undefined' ? loadRecents() : INITIAL_RECENTS
  );

  const [cardSide, setCardSide] = useState<'front' | 'inside'>('front');
  const [envelopeOpen, setEnvelopeOpen] = useState<boolean>(true);
  const [replaySignal, setReplaySignal] = useState<number>(0);
  const [pageSnowOn, setPageSnowOn] = useState<boolean>(true);
  const [toast, setToast] = useState<ToastNotice | null>(null);

  const notify = useCallback(
    (tone: 'success' | 'error' | 'info', message: string) => {
      const id = Date.now();
      setToast({ id, tone, message });
      window.setTimeout(() => {
        setToast((current) => (current?.id === id ? null : current));
      }, 3200);
    },
    []
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_DRAFT, JSON.stringify(config));
    } catch {
      // Ignore storage quota issues
    }
  }, [config]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_SAVED, JSON.stringify(savedCards));
    } catch {
      notify('error', 'Browser storage is full. Remove old cards to save more.');
    }
  }, [savedCards, notify]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_FAVS, JSON.stringify(favoriteIds));
    } catch {
      // Ignore
    }
  }, [favoriteIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_RECENTS, JSON.stringify(recents));
    } catch {
      // Ignore
    }
  }, [recents]);

  useEffect(() => {
    const onPopState = () => setViewerConfig(readCardFromUrl());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (!config.envelopeReveal) setEnvelopeOpen(true);
  }, [config.envelopeReveal]);

  const applyConfig = useCallback((next: CardConfig) => {
    setConfig((current) => {
      setUndoStack((prev) => [...prev.slice(-29), current]);
      setRedoStack([]);
      return next;
    });
  }, []);

  const handleUndo = useCallback(() => {
    setUndoStack((prev) => {
      if (prev.length === 0) return prev;
      const last = prev[prev.length - 1];
      setConfig((current) => {
        setRedoStack((r) => [current, ...r.slice(0, 29)]);
        return last;
      });
      notify('info', 'Undid last change.');
      return prev.slice(0, -1);
    });
  }, [notify]);

  const handleRedo = useCallback(() => {
    setRedoStack((prev) => {
      if (prev.length === 0) return prev;
      const next = prev[0];
      setConfig((current) => {
        setUndoStack((u) => [...u.slice(-29), current]);
        return next;
      });
      notify('info', 'Redid change.');
      return prev.slice(1);
    });
  }, [notify]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const isMod = e.metaKey || e.ctrlKey;
      const target = e.target as HTMLElement | null;
      const inField =
        target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA');
      if (isMod && !inField && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        if (e.shiftKey) handleRedo();
        else handleUndo();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleUndo, handleRedo]);

  const pushRecent = (label: string, cfg: CardConfig) => {
    setRecents((prev) => {
      const filtered = prev.filter((item) => item.label !== label);
      return [
        { id: `rec-${Date.now()}`, label, timestamp: Date.now(), config: cfg },
        ...filtered,
      ].slice(0, 6);
    });
  };

  const handleReset = () => {
    applyConfig(DEFAULT_CARD_CONFIG);
    setCardSide('front');
    setEnvelopeOpen(true);
    setReplaySignal((n) => n + 1);
    notify('info', 'Reset card to Grand Tree Twilight default.');
  };

  const handleReplay = () => {
    setEnvelopeOpen(false);
    window.setTimeout(() => {
      setEnvelopeOpen(true);
      setReplaySignal((n) => n + 1);
    }, 180);
  };

  const handleOpenViewer = (target: CardConfig) => {
    try {
      returnUrlRef.current = window.location.pathname;
      const shareUrl = buildShareUrl(target);
      window.history.pushState({}, '', shareUrl);
    } catch {
      // Safe fallback
    }
    setViewerConfig(target);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleExitViewer = () => {
    const savedReturn = returnUrlRef.current;
    returnUrlRef.current = null;
    try {
      const url = new URL(window.location.href);
      if (savedReturn) {
        url.pathname = savedReturn;
      }
      url.search = '';
      url.hash = '';
      window.history.replaceState({}, '', url.toString());
    } catch {
      // Safe fallback
    }
    setViewerConfig(null);
  };

  const handleSaveCard = () => {
    const now = Date.now();
    const record: SavedCardRecord = {
      id: `card-${now}`,
      clientLabel: config.recipient.trim() || 'Untitled card',
      status: 'draft',
      isFavorite: false,
      createdAt: now,
      updatedAt: now,
      config: { ...config },
    };
    setSavedCards((prev) => [record, ...prev]);
    pushRecent(`${record.clientLabel} (${config.occasion})`, config);
    notify('success', `Saved card for ${record.clientLabel}.`);
  };

  const handleSelectTemplate = (template: CardTemplate) => {
    const nextConfig: CardConfig = {
      ...template.config,
      recipient: config.recipient.trim() || template.config.recipient,
      sender: config.sender.trim() || template.config.sender,
    };
    applyConfig(nextConfig);
    pushRecent(template.name, nextConfig);
    setCardSide('front');
    setEnvelopeOpen(true);
    setReplaySignal((n) => n + 1);
    notify('success', `Loaded "${template.name}" into Studio.`);
    navigate('/studio');
  };

  const handlePreviewTemplate = (template: CardTemplate) => {
    pushRecent(template.name, template.config);
    handleOpenViewer(template.config);
  };

  const handleSelectRecent = (cfg: CardConfig, label: string) => {
    applyConfig(cfg);
    setCardSide('front');
    setEnvelopeOpen(true);
    setReplaySignal((n) => n + 1);
    notify('info', `Restored "${label}" in Studio.`);
    navigate('/studio');
  };

  const handleToggleFavoriteTemplate = (templateId: string) => {
    setFavoriteIds((prev) =>
      prev.includes(templateId)
        ? prev.filter((id) => id !== templateId)
        : [...prev, templateId]
    );
  };

  const handleLoadRecord = (record: SavedCardRecord) => {
    applyConfig({ ...record.config });
    pushRecent(`${record.config.recipient} (${record.config.occasion})`, record.config);
    setCardSide('front');
    setEnvelopeOpen(true);
    setReplaySignal((n) => n + 1);
    notify('info', `Editing card for ${record.config.recipient}.`);
    navigate('/studio');
  };

  const handleDuplicateRecord = (record: SavedCardRecord) => {
    const now = Date.now();
    const copy: SavedCardRecord = {
      ...record,
      id: `card-${now}`,
      clientLabel: `${record.clientLabel} (Copy)`,
      status: 'draft',
      createdAt: now,
      updatedAt: now,
      config: {
        ...record.config,
        recipient: `${record.config.recipient} (Copy)`,
      },
    };
    setSavedCards((prev) => [copy, ...prev]);
    notify('success', `Duplicated card for ${record.config.recipient}.`);
  };

  const handleToggleSavedFavorite = (id: string) => {
    setSavedCards((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, isFavorite: !item.isFavorite } : item
      )
    );
  };

  const handleToggleStatus = (id: string) => {
    setSavedCards((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status: item.status === 'delivered' ? 'draft' : 'delivered',
              updatedAt: Date.now(),
            }
          : item
      )
    );
  };

  const handleDeleteRecord = (id: string) => {
    setSavedCards((prev) => prev.filter((item) => item.id !== id));
    notify('info', 'Saved card deleted from this browser.');
  };

  const handleImportProjectToSaved = (importedConfig: CardConfig) => {
    const now = Date.now();
    const record: SavedCardRecord = {
      id: `card-${now}`,
      clientLabel: importedConfig.recipient.trim() || 'Imported card',
      status: 'draft',
      isFavorite: false,
      createdAt: now,
      updatedAt: now,
      config: normalizeConfig(importedConfig),
    };
    setSavedCards((prev) => [record, ...prev]);
    pushRecent(`${record.clientLabel} (Imported)`, record.config);
    notify('success', `Imported "${record.clientLabel}" to Saved Cards.`);
  };

  const handleMoveExtraText = (id: string, x: number, y: number) => {
    setConfig((prev) => ({
      ...prev,
      extraTexts: prev.extraTexts.map((t) => (t.id === id ? { ...t, x, y } : t)),
    }));
  };

  const handleMoveSticker = (id: string, x: number, y: number) => {
    setConfig((prev) => ({
      ...prev,
      stickers: prev.stickers.map((s) => (s.id === id ? { ...s, x, y } : s)),
    }));
  };

  // Pure full-screen shared card viewer mode (preserves all ?card= and #card= links)
  if (viewerConfig) {
    return (
      <>
        <CardExperience
          config={viewerConfig}
          mode="viewer"
          onExitViewer={handleExitViewer}
          onNotify={notify}
        />
        {toast && (
          <div
            role="status"
            aria-live="polite"
            className="no-print animate-toast-in fixed bottom-20 right-5 z-50 flex items-center gap-2 rounded-xl border border-[#D8B26E]/35 bg-[#081320]/95 px-4 py-2.5 text-xs font-medium text-[#F6F2E8] shadow-2xl backdrop-blur-xl"
          >
            {toast.tone === 'success' && <Check className="h-3.5 w-3.5 text-[#D8B26E]" />}
            {toast.tone === 'error' && <AlertCircle className="h-3.5 w-3.5 text-red-300" />}
            {toast.tone === 'info' && <Info className="h-3.5 w-3.5 text-[#B4D6EC]" />}
            <span>{toast.message}</span>
          </div>
        )}
      </>
    );
  }

  return (
    <SiteLayout
      pageSnowOn={pageSnowOn}
      onTogglePageSnow={() => setPageSnowOn((v) => !v)}
      onPreviewCurrent={() => handleOpenViewer(config)}
      toast={toast}
    >
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              favoriteIds={favoriteIds}
              pageSnowOn={pageSnowOn}
              onTogglePageSnow={() => setPageSnowOn((v) => !v)}
              onToggleFavorite={handleToggleFavoriteTemplate}
              onUseTemplate={handleSelectTemplate}
              onPreviewTemplate={handlePreviewTemplate}
            />
          }
        />
        <Route
          path="/studio"
          element={
            <StudioPage
              config={config}
              cardSide={cardSide}
              onCardSideChange={setCardSide}
              envelopeOpen={envelopeOpen}
              onEnvelopeOpenChange={setEnvelopeOpen}
              replaySignal={replaySignal}
              onReplay={handleReplay}
              canUndo={undoStack.length > 0}
              canRedo={redoStack.length > 0}
              onChange={applyConfig}
              onUndo={handleUndo}
              onRedo={handleRedo}
              onReset={handleReset}
              onSaveCard={handleSaveCard}
              onPreviewFullScreen={() => handleOpenViewer(config)}
              onMoveExtraText={handleMoveExtraText}
              onMoveSticker={handleMoveSticker}
              onNotify={notify}
            />
          }
        />
        <Route
          path="/templates"
          element={
            <TemplatesPage
              activeTemplateId={config.templateId}
              favoriteIds={favoriteIds}
              recents={recents}
              onToggleFavorite={handleToggleFavoriteTemplate}
              onSelectTemplate={handleSelectTemplate}
              onPreviewTemplate={handlePreviewTemplate}
              onSelectRecent={handleSelectRecent}
            />
          }
        />
        <Route
          path="/saved"
          element={
            <SavedCardsPage
              records={savedCards}
              onLoad={handleLoadRecord}
              onPreview={(record) => handleOpenViewer(record.config)}
              onDuplicate={handleDuplicateRecord}
              onToggleFavorite={handleToggleSavedFavorite}
              onToggleStatus={handleToggleStatus}
              onDelete={handleDeleteRecord}
              onImportProject={handleImportProjectToSaved}
              onNotify={notify}
            />
          }
        />
        <Route
          path="/seller-kit"
          element={
            <SellerKitPage
              onPreviewSample={(sampleConfig) => handleOpenViewer(sampleConfig)}
              onNotify={notify}
            />
          }
        />
        <Route path="/contact" element={<ContactPage onNotify={notify} />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </SiteLayout>
  );
}

export default function App() {
  return (
    <BrowserRouter basename={getRouterBasename()}>
      <NoelAtelierShell />
    </BrowserRouter>
  );
}
