import { useRef, useState, type ChangeEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  Check,
  CheckCircle2,
  Copy,
  CopyPlus,
  ExternalLink,
  FileDown,
  FileUp,
  Heart,
  Pencil,
  Search,
  Trash2,
} from 'lucide-react';
import type { CardConfig, SavedCardRecord } from '../types/card';
import { SITE_BACKGROUNDS, getBackdropById } from '../data/presets';
import {
  buildShareUrl,
  copyTextToClipboard,
  exportProjectJson,
  parseImportedProjectJson,
} from '../utils/shareLink';

interface SavedCardsSectionProps {
  records: SavedCardRecord[];
  onLoad: (record: SavedCardRecord) => void;
  onPreview: (record: SavedCardRecord) => void;
  onDuplicate: (record: SavedCardRecord) => void;
  onToggleFavorite: (id: string) => void;
  onToggleStatus: (id: string) => void;
  onDelete: (id: string) => void;
  onImportProject: (config: CardConfig) => void;
  onNotify: (tone: 'success' | 'error' | 'info', message: string) => void;
}

export function SavedCardsSection({
  records,
  onLoad,
  onPreview,
  onDuplicate,
  onToggleFavorite,
  onToggleStatus,
  onDelete,
  onImportProject,
  onNotify,
}: SavedCardsSectionProps) {
  const [filter, setFilter] = useState<'all' | 'draft' | 'delivered' | 'favorites'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const [bgFailed, setBgFailed] = useState(false);
  const importInputRef = useRef<HTMLInputElement | null>(null);

  const normalizedSearch = searchQuery.trim().toLowerCase();
  const visibleRecords = records.filter((item) => {
    const matchesStatus =
      filter === 'all'
        ? true
        : filter === 'favorites'
          ? Boolean(item.isFavorite)
          : item.status === filter;
    if (!matchesStatus) return false;
    if (!normalizedSearch) return true;
    return (
      item.config.recipient.toLowerCase().includes(normalizedSearch) ||
      item.config.occasion.toLowerCase().includes(normalizedSearch) ||
      item.clientLabel.toLowerCase().includes(normalizedSearch) ||
      item.config.sender.toLowerCase().includes(normalizedSearch)
    );
  });

  const handleCopy = async (record: SavedCardRecord) => {
    const url = buildShareUrl(record.config);
    const ok = await copyTextToClipboard(url);
    if (ok) {
      setCopiedId(record.id);
      onNotify('success', `Copied link for ${record.config.recipient}.`);
      window.setTimeout(() => setCopiedId(null), 2200);
    } else {
      onNotify('error', 'Unable to copy link automatically.');
    }
  };

  const handleImportJson = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = parseImportedProjectJson(text);
      if (!parsed) {
        onNotify('error', 'Invalid Noel Atelier project JSON file.');
        return;
      }
      onImportProject(parsed);
    } catch {
      onNotify('error', 'Could not read that JSON file.');
    } finally {
      e.target.value = '';
    }
  };

  const handleExportAll = () => {
    const payload = {
      app: 'Noel Atelier',
      type: 'saved-cards-backup',
      version: 3,
      exportedAt: new Date().toISOString(),
      cards: records,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `noel-atelier-saved-cards-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    onNotify('success', `Exported ${records.length} saved card${records.length === 1 ? '' : 's'} as JSON.`);
  };

  const formatDate = (ts: number) =>
    new Date(ts).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

  const favoriteCount = records.filter((r) => r.isFavorite).length;

  return (
    <section
      className="no-print relative min-h-[calc(100vh-65px)] overflow-hidden bg-[#050C15]"
    >
      {/* Alpine snowy twilight backdrop */}
      {!bgFailed && (
        <img
          src={SITE_BACKGROUNDS.midnightAlpine}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          onError={() => setBgFailed(true)}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-26"
        />
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050D17]/88 via-[#071322]/78 to-[#050B12]/92"
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-6 pb-16 pt-6 sm:pt-8 lg:px-10 lg:pb-20 lg:pt-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.24em] text-[#D8B26E]">
              Your Workspace
            </p>
            <h1 className="mt-1.5 font-serif text-4xl font-medium tracking-tight text-[#F6F2E8] sm:text-5xl">
              Saved cards &amp; orders
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#BAC5CE]">
              Saved cards and editor drafts are stored locally in this browser and
              are not synchronized across devices. Use Copy link or Export JSON to
              back up or share them anywhere.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <input
              ref={importInputRef}
              type="file"
              accept="application/json,.json"
              onChange={handleImportJson}
              className="sr-only"
              aria-label="Import card project JSON"
            />
            <button
              type="button"
              onClick={() => importInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#050C14]/80 px-3.5 py-2 text-xs font-medium text-[#E2DED4] backdrop-blur-md transition-colors hover:border-[#D8B26E]/55 hover:text-[#F2D9A2] whitespace-nowrap cursor-pointer"
            >
              <FileUp className="h-3.5 w-3.5 text-[#D8B26E]" />
              <span>Import JSON</span>
            </button>
            <button
              type="button"
              onClick={handleExportAll}
              disabled={records.length === 0}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#050C14]/80 px-3.5 py-2 text-xs font-medium text-[#E2DED4] backdrop-blur-md transition-colors hover:border-[#D8B26E]/55 hover:text-[#F2D9A2] disabled:cursor-not-allowed disabled:opacity-45 whitespace-nowrap cursor-pointer"
            >
              <FileDown className="h-3.5 w-3.5 text-[#D8B26E]" />
              <span>Export backup</span>
            </button>
            <Link
              to="/studio"
              className="inline-flex items-center rounded-xl bg-[#D8B26E] px-4 py-2 text-xs font-semibold text-[#071018] transition-colors hover:bg-[#F2D9A2] whitespace-nowrap"
            >
              Create Card
            </Link>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1 overflow-x-auto rounded-xl bg-[#050C14]/85 p-1 backdrop-blur-md">
            {(
              [
                { id: 'all', label: `All (${records.length})` },
                { id: 'favorites', label: `Favorites (${favoriteCount})` },
                { id: 'draft', label: 'Draft' },
                { id: 'delivered', label: 'Delivered' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === tab.id
                    ? 'bg-[#16293D] text-[#F2D9A2]'
                    : 'text-[#8FA0AE] hover:text-[#F6F2E8]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#8FA0AE]"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search saved cards..."
              aria-label="Search saved cards"
              className="w-56 rounded-xl border border-white/15 bg-[#050C14]/80 py-2 pl-8 pr-3 text-xs text-[#F6F2E8] placeholder-[#7B8B99] backdrop-blur-md focus:border-[#D8B26E] focus:outline-none sm:w-64"
            />
          </div>
        </div>

        <div className="glass-panel mt-6 overflow-hidden rounded-2xl p-4 sm:p-6">
          {visibleRecords.length === 0 ? (
            <div className="px-6 py-16 text-center">
              <h2 className="font-serif text-3xl font-medium text-[#F6F2E8]">
                {records.length === 0
                  ? 'No saved cards yet'
                  : filter === 'favorites'
                    ? 'No favorite saved cards'
                    : 'No matching cards'}
              </h2>
              <p className="mx-auto mt-2.5 max-w-md text-sm text-[#A1B0BC]">
                {records.length === 0
                  ? 'Create your first animated holiday card in the Studio and click Save card to keep it here.'
                  : filter === 'favorites'
                    ? 'Click the heart icon on any saved card to pin it to your favorites.'
                    : 'Try clearing your search or switching the status filter.'}
              </p>
              <Link
                to="/studio"
                className="mt-6 inline-flex items-center rounded-xl bg-[#D8B26E] px-5 py-2.5 text-xs font-semibold text-[#071018] transition-colors hover:bg-[#F2D9A2]"
              >
                Create Card
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-white/10">
              {visibleRecords.map((record) => {
                const backdrop = getBackdropById(record.config.backdrop);
                const isCopied = copiedId === record.id;
                const awaitingDelete = confirmDeleteId === record.id;
                const imgBroken = brokenImages[backdrop.id];

                return (
                  <div
                    key={record.id}
                    className="flex flex-col gap-4 py-5 first:pt-2 last:pb-2 xl:flex-row xl:items-center xl:justify-between"
                  >
                    <div className="flex min-w-0 items-center gap-4">
                      <button
                        type="button"
                        onClick={() => onToggleFavorite(record.id)}
                        aria-label={
                          record.isFavorite
                            ? `Remove ${record.config.recipient} from favorites`
                            : `Add ${record.config.recipient} to favorites`
                        }
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
                          record.isFavorite
                            ? 'border-[#D8B26E] bg-[#D8B26E]/20 text-[#F2D9A2]'
                            : 'border-white/12 bg-[#050C14]/65 text-[#8FA0AE] hover:border-[#D8B26E]/50 hover:text-[#F2D9A2]'
                        }`}
                      >
                        <Heart
                          className={`h-4 w-4 ${record.isFavorite ? 'fill-current' : ''}`}
                        />
                      </button>

                      <div
                        className="h-14 w-22 shrink-0 overflow-hidden rounded-lg border border-white/15"
                        style={{ backgroundImage: backdrop.fallbackGradient }}
                      >
                        {backdrop.imageUrl && !imgBroken && (
                          <img
                            src={backdrop.imageUrl}
                            alt={backdrop.name}
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setBrokenImages((prev) => ({
                                ...prev,
                                [backdrop.id]: true,
                              }))
                            }
                            className="h-full w-full object-cover"
                          />
                        )}
                      </div>
                      <div className="min-w-0">
                        <h3 className="truncate font-serif text-xl font-medium text-[#F6F2E8]">
                          {record.config.occasion}, {record.config.recipient}
                        </h3>
                        <p className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[#A1B0BC] tabular-nums">
                          <span>{backdrop.name}</span>
                          <span aria-hidden="true">·</span>
                          <span>
                            {record.status === 'delivered' ? 'Delivered' : 'Draft'}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>Updated {formatDate(record.updatedAt || record.createdAt)}</span>
                        </p>
                      </div>
                    </div>

                    {awaitingDelete ? (
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-xs text-[#F2D9A2]">Delete permanently?</span>
                        <button
                          type="button"
                          onClick={() => {
                            onDelete(record.id);
                            setConfirmDeleteId(null);
                          }}
                          className="rounded-lg bg-red-500/85 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-500 cursor-pointer"
                        >
                          Confirm
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="rounded-lg border border-white/15 px-3 py-1.5 text-xs font-medium text-[#CFD5DA] hover:text-white cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleCopy(record)}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#D8B26E]/18 px-3 py-2 text-xs font-medium text-[#F2D9A2] hover:bg-[#D8B26E]/28 whitespace-nowrap cursor-pointer"
                        >
                          {isCopied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                          <span>{isCopied ? 'Copied' : 'Copy link'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onPreview(record)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-[#050C14]/65 px-3 py-2 text-xs font-medium text-[#E2DED4] hover:border-white/25 whitespace-nowrap cursor-pointer"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span>Preview</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onLoad(record)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-[#050C14]/65 px-3 py-2 text-xs font-medium text-[#E2DED4] hover:border-white/25 whitespace-nowrap cursor-pointer"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onDuplicate(record)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-[#050C14]/65 px-3 py-2 text-xs font-medium text-[#E2DED4] hover:border-white/25 whitespace-nowrap cursor-pointer"
                        >
                          <CopyPlus className="h-3.5 w-3.5" />
                          <span>Duplicate</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            exportProjectJson(record.config);
                            onNotify('success', `Exported JSON for ${record.config.recipient}.`);
                          }}
                          aria-label={`Export JSON for ${record.config.recipient}`}
                          title="Export JSON"
                          className="inline-flex items-center justify-center rounded-lg border border-white/12 bg-[#050C14]/65 p-2 text-[#BAC5CE] hover:border-[#D8B26E]/45 hover:text-[#F2D9A2] cursor-pointer"
                        >
                          <FileDown className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onToggleStatus(record.id)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-[#050C14]/65 px-3 py-2 text-xs font-medium text-[#BAC5CE] hover:text-white whitespace-nowrap cursor-pointer"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>{record.status === 'delivered' ? 'Delivered' : 'Mark sent'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(record.id)}
                          aria-label={`Delete card for ${record.config.recipient}`}
                          className="inline-flex items-center justify-center rounded-lg border border-white/12 bg-[#050C14]/65 p-2 text-[#BAC5CE] hover:border-red-400/40 hover:text-red-300 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
