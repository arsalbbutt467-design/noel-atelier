import { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Pencil,
  Trash2,
  CheckCircle2,
} from 'lucide-react';
import type { SavedCardRecord } from '../types/card';
import { getThemeById } from '../data/presets';
import { buildShareUrl, copyTextToClipboard } from '../utils/shareLink';

interface SavedCardsSectionProps {
  records: SavedCardRecord[];
  onLoad: (record: SavedCardRecord) => void;
  onPreview: (record: SavedCardRecord) => void;
  onToggleStatus: (id: string) => void;
  onDelete: (id: string) => void;
}

export function SavedCardsSection({
  records,
  onLoad,
  onPreview,
  onToggleStatus,
  onDelete,
}: SavedCardsSectionProps) {
  const [filter, setFilter] = useState<'all' | 'draft' | 'delivered'>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const visibleRecords = records.filter((item) =>
    filter === 'all' ? true : item.status === filter
  );

  const handleCopy = async (record: SavedCardRecord) => {
    const url = buildShareUrl(record.config);
    const ok = await copyTextToClipboard(url);
    if (ok) {
      setCopiedId(record.id);
      window.setTimeout(() => setCopiedId(null), 2200);
    }
  };

  const formatDate = (ts: number) =>
    new Date(ts).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });

  return (
    <section
      id="saved"
      className="mx-auto max-w-[1280px] border-t border-white/10 px-6 py-20 lg:px-10"
    >
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <h2 className="font-serif text-3xl font-medium tracking-tight text-[#F5F2EA] sm:text-4xl">
            Saved client cards
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#9AA3A8]">
            Every card you save stays in this browser so you can reopen orders,
            copy fresh links, and track deliveries.
          </p>
        </div>

        <div className="flex items-center gap-1 self-start rounded-lg bg-[#10171D] p-1">
          {(['all', 'draft', 'delivered'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`rounded-md px-3.5 py-1.5 text-xs font-medium capitalize transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === tab
                  ? 'bg-[#1D2730] text-[#F5F2EA]'
                  : 'text-[#8C969C] hover:text-[#E2DED4]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {visibleRecords.length === 0 ? (
        <div className="mt-10 rounded-xl border border-white/10 bg-[#10171D] px-6 py-12 text-center">
          <p className="text-sm text-[#9AA3A8]">
            No {filter === 'all' ? '' : `${filter} `}cards saved yet. Customize a card in the
            studio above and click &ldquo;Save to list&rdquo;.
          </p>
        </div>
      ) : (
        <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
          {visibleRecords.map((record) => {
            const theme = getThemeById(record.config.theme);
            const isCopied = copiedId === record.id;
            return (
              <div
                key={record.id}
                className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div
                    className="h-14 w-22 shrink-0 overflow-hidden rounded-lg border border-white/10"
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
                    <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                      <h3 className="truncate font-serif text-xl font-medium text-[#F5F2EA]">
                        {record.config.occasion}, {record.config.recipient}
                      </h3>
                    </div>
                    <p className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[#9AA3A8] tabular-nums">
                      <span>{theme.name}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {record.status === 'delivered' ? 'Delivered' : 'Draft'}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>Saved {formatDate(record.createdAt)}</span>
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleCopy(record)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#D8B26E]/15 px-3 py-2 text-xs font-medium text-[#EBD09C] transition-colors hover:bg-[#D8B26E]/25 whitespace-nowrap cursor-pointer"
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy link</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => onPreview(record)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-2 text-xs font-medium text-[#E2DED4] transition-colors hover:border-white/25 whitespace-nowrap cursor-pointer"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>Preview</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onLoad(record)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-2 text-xs font-medium text-[#E2DED4] transition-colors hover:border-white/25 whitespace-nowrap cursor-pointer"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleStatus(record.id)}
                    title={
                      record.status === 'delivered'
                        ? 'Mark as draft'
                        : 'Mark as delivered'
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-2 text-xs font-medium text-[#9AA3A8] transition-colors hover:border-white/25 hover:text-[#F5F2EA] whitespace-nowrap cursor-pointer"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>
                      {record.status === 'delivered' ? 'Delivered' : 'Mark sent'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(record.id)}
                    aria-label={`Delete card for ${record.config.recipient}`}
                    className="inline-flex items-center justify-center rounded-lg border border-white/10 p-2 text-[#9AA3A8] transition-colors hover:border-red-400/40 hover:text-red-300 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
