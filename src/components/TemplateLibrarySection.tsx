import { useState } from 'react';
import { Heart, Search, Clock } from 'lucide-react';
import type {
  CardConfig,
  CardTemplate,
  RecentDesignItem,
  TemplateCategory,
} from '../types/card';
import {
  CARD_TEMPLATES,
  SITE_BACKGROUNDS,
  TEMPLATE_CATEGORIES,
  getBackdropById,
  getFontById,
} from '../data/presets';

interface TemplateLibrarySectionProps {
  activeTemplateId?: string;
  favoriteIds: string[];
  recents: RecentDesignItem[];
  onToggleFavorite: (templateId: string) => void;
  onSelectTemplate: (template: CardTemplate) => void;
  onPreviewTemplate?: (template: CardTemplate) => void;
  onSelectRecent: (config: CardConfig, label: string) => void;
}

export function TemplateLibrarySection({
  activeTemplateId,
  favoriteIds,
  recents,
  onToggleFavorite,
  onSelectTemplate,
  onPreviewTemplate,
  onSelectRecent,
}: TemplateLibrarySectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    'All' | 'Favorites' | TemplateCategory
  >('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [bgFailed, setBgFailed] = useState(false);

  const q = searchQuery.trim().toLowerCase();
  const visibleTemplates = CARD_TEMPLATES.filter((t) => {
    if (selectedCategory === 'Favorites' && !favoriteIds.includes(t.id)) {
      return false;
    }
    if (
      selectedCategory !== 'All' &&
      selectedCategory !== 'Favorites' &&
      t.category !== selectedCategory
    ) {
      return false;
    }
    if (!q) return true;
    return (
      t.name.toLowerCase().includes(q) ||
      t.category.toLowerCase().includes(q) ||
      t.description.toLowerCase().includes(q)
    );
  });

  return (
    <section
      className="no-print relative min-h-[calc(100vh-65px)] overflow-hidden"
      style={{
        background:
          'linear-gradient(180deg, #051310 0%, #071b18 45%, #061321 100%)',
      }}
    >
      {/* Subtle evergreen botanical atmosphere behind template gallery */}
      {!bgFailed && (
        <img
          src={SITE_BACKGROUNDS.winterBotanical}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          onError={() => setBgFailed(true)}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-18 mix-blend-luminosity"
        />
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#051018]/80 via-[#061A16]/72 to-[#050D17]/88"
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-6 pb-16 pt-6 sm:pt-8 lg:px-10 lg:pb-20 lg:pt-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.24em] text-[#D8B26E]">
              Seasonal Collection
            </p>
            <h1 className="mt-1.5 font-serif text-4xl font-medium tracking-tight text-[#F6F2E8] sm:text-5xl">
              Card template gallery
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#BAC5CE]">
              Browse {CARD_TEMPLATES.length} bespoke designs across 10 categories.
              Save favorites, preview live animations, or open any template in the Studio.
            </p>
          </div>

          <div className="relative self-start lg:self-auto">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8FA0AE]"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search templates..."
              aria-label="Search templates"
              className="w-60 rounded-xl border border-[#D8B26E]/25 bg-[#050D17]/80 py-2.5 pl-9 pr-3 text-sm text-[#F6F2E8] placeholder-[#7B8B99] backdrop-blur-md focus:border-[#D8B26E] focus:outline-none sm:w-64"
            />
          </div>
        </div>

        {/* Recently Used Strip */}
        {recents.length > 0 && (
          <div className="mt-8 flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D8B26E]">
              <Clock className="h-3.5 w-3.5" />
              Recently used:
            </span>
            {recents.slice(0, 5).map((rec) => (
              <button
                key={rec.id}
                type="button"
                onClick={() => onSelectRecent(rec.config, rec.label)}
                className="rounded-lg border border-white/12 bg-[#071320]/75 px-3 py-1.5 text-xs text-[#E6E2D8] backdrop-blur-md transition-colors hover:border-[#D8B26E]/50 hover:text-[#F2D9A2] whitespace-nowrap cursor-pointer"
              >
                {rec.label}
              </button>
            ))}
          </div>
        )}

        {/* Category Filter Bar */}
        <div className="mt-7 flex items-center gap-1.5 overflow-x-auto pb-2">
          <button
            type="button"
            onClick={() => setSelectedCategory('All')}
            className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedCategory === 'All'
                ? 'bg-[#D8B26E] text-[#071018]'
                : 'bg-[#071320]/80 text-[#BAC5CE] backdrop-blur-md hover:text-[#F6F2E8]'
            }`}
          >
            All ({CARD_TEMPLATES.length})
          </button>
          <button
            type="button"
            onClick={() => setSelectedCategory('Favorites')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedCategory === 'Favorites'
                ? 'bg-[#D8B26E] text-[#071018]'
                : 'bg-[#071320]/80 text-[#BAC5CE] backdrop-blur-md hover:text-[#F6F2E8]'
            }`}
          >
            <Heart className="h-3.5 w-3.5" />
            <span>Favorites ({favoriteIds.length})</span>
          </button>
          {TEMPLATE_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCategory === category
                  ? 'bg-[#D8B26E] text-[#071018]'
                  : 'bg-[#071320]/80 text-[#BAC5CE] backdrop-blur-md hover:text-[#F6F2E8]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {visibleTemplates.length === 0 ? (
          <div className="glass-panel mt-8 rounded-2xl p-12 text-center">
            <p className="font-serif text-2xl text-[#F6F2E8]">
              {selectedCategory === 'Favorites'
                ? 'No favorite templates yet'
                : 'No matching templates found'}
            </p>
            <p className="mt-2 text-sm text-[#A1B0BC]">
              {selectedCategory === 'Favorites'
                ? 'Click the heart icon on any card template to bookmark it here.'
                : 'Try clearing your search or switching back to All templates.'}
            </p>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleTemplates.map((template) => {
              const backdrop = getBackdropById(template.config.backdrop);
              const font = getFontById(template.config.fontFamily);
              const isSelected = activeTemplateId === template.id;
              const isFav = favoriteIds.includes(template.id);
              const imgBroken = failedImages[backdrop.id];

              return (
                <div
                  key={template.id}
                  className={`group glass-card-subtle relative flex flex-col overflow-hidden rounded-2xl transition-all duration-300 ${
                    isSelected
                      ? 'border-[#D8B26E] shadow-[0_0_32px_rgba(216,178,110,0.22)]'
                      : 'hover:border-[#D8B26E]/55 hover:-translate-y-0.5'
                  }`}
                >
                  {/* Favorite Toggle */}
                  <button
                    type="button"
                    aria-label={isFav ? `Remove ${template.name} from favorites` : `Save ${template.name} to favorites`}
                    onClick={() => onToggleFavorite(template.id)}
                    className={`absolute right-3 top-3 z-20 flex h-8 w-8 items-center justify-center rounded-full border backdrop-blur-md transition-colors cursor-pointer ${
                      isFav
                        ? 'border-[#D8B26E] bg-[#D8B26E] text-[#071018]'
                        : 'border-white/20 bg-[#050C14]/70 text-[#E6E2D8] hover:border-[#D8B26E]'
                    }`}
                  >
                    <Heart className={`h-3.5 w-3.5 ${isFav ? 'fill-current' : ''}`} />
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectTemplate(template)}
                    className="flex flex-1 flex-col text-left cursor-pointer"
                  >
                    <div
                      className="relative aspect-[16/10] w-full overflow-hidden"
                      style={{ backgroundImage: backdrop.fallbackGradient }}
                    >
                      {backdrop.imageUrl && !imgBroken && (
                        <img
                          src={backdrop.imageUrl}
                          alt={`${template.name} backdrop`}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({
                              ...prev,
                              [backdrop.id]: true,
                            }))
                          }
                          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                        />
                      )}
                      {template.overlayTint && (
                        <div
                          aria-hidden="true"
                          className="absolute inset-0"
                          style={{ backgroundColor: template.overlayTint }}
                        />
                      )}
                      <div className={`absolute inset-0 ${backdrop.scrimClass}`} />

                      <div
                        className={`absolute inset-0 flex flex-col justify-center px-6 ${
                          template.config.textAlign === 'left'
                            ? 'items-start text-left'
                            : template.config.textAlign === 'right'
                              ? 'items-end text-right'
                              : 'items-center text-center'
                        }`}
                      >
                        <span
                          className="text-[10px] font-medium tracking-[0.22em]"
                          style={{ color: template.config.accentColor }}
                        >
                          {template.config.subtitle}
                        </span>
                        <span
                          className="mt-1.5 text-2xl font-medium leading-tight sm:text-[1.75rem]"
                          style={{
                            fontFamily: font.cssFamily,
                            color: template.config.textColor,
                          }}
                        >
                          {template.config.occasion},{' '}
                          <span
                            className={
                              template.config.fontFamily === 'great-vibes'
                                ? 'font-normal'
                                : 'italic'
                            }
                            style={{ color: template.config.accentColor }}
                          >
                            {template.config.recipient}
                          </span>
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-4">
                      <div>
                        <div className="flex items-baseline justify-between gap-2">
                          <h3 className="truncate font-serif text-xl font-medium text-[#F6F2E8]">
                            {template.name}
                          </h3>
                          <span className="text-[11px] text-[#9FB0BC] whitespace-nowrap shrink-0">
                            {template.category.replace(' Christmas', '').replace(' New Year', ' NYE')}
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#A1B0BC]">
                          {template.description}
                        </p>
                      </div>
                    </div>
                  </button>

                  <div className="flex items-center gap-2 border-t border-white/8 px-4 py-3">
                    {onPreviewTemplate && (
                      <button
                        type="button"
                        onClick={() => onPreviewTemplate(template)}
                        className="flex-1 rounded-lg border border-white/14 bg-[#050C14]/70 px-3 py-2 text-xs font-medium text-[#E2DED4] transition-colors hover:border-[#D8B26E]/55 hover:text-[#F2D9A2] whitespace-nowrap cursor-pointer"
                      >
                        Preview
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => onSelectTemplate(template)}
                      className="flex-1 rounded-lg bg-[#D8B26E] px-3 py-2 text-xs font-semibold text-[#071018] transition-colors hover:bg-[#F2D9A2] whitespace-nowrap cursor-pointer"
                    >
                      {isSelected ? 'Edit in Studio' : 'Use Template'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
