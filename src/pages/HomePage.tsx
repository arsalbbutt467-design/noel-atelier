import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Snowflake } from 'lucide-react';
import type { CardTemplate } from '../types/card';
import {
  CARD_TEMPLATES,
  SITE_BACKGROUNDS,
  getBackdropById,
  getFontById,
} from '../data/presets';
import { StringLights } from '../components/StringLights';

interface HomePageProps {
  favoriteIds: string[];
  pageSnowOn: boolean;
  onTogglePageSnow: () => void;
  onToggleFavorite: (templateId: string) => void;
  onUseTemplate: (template: CardTemplate) => void;
  onPreviewTemplate: (template: CardTemplate) => void;
}

const FEATURED_INDICES = [0, 1, 5, 14, 16, 19];

const HOW_IT_WORKS_STEPS = [
  {
    num: '01.',
    title: 'Choose a seasonal template',
    description:
      'Pick from 22 Christmas and New Year designs with snowy alpine photography, emerald botanicals, or midnight champagne fireworks.',
  },
  {
    num: '02.',
    title: 'Personalize & animate',
    description:
      'Update recipient names, inside notes, fonts, colors, background lighting, stickers, draggable text boxes, snow, lights, and aurora.',
  },
  {
    num: '03.',
    title: 'Share a link, QR, or PNG',
    description:
      'Copy an encoded live card URL, download an offline QR code, send via WhatsApp or email, or export crisp print-ready PNGs.',
  },
];

export function HomePage({
  favoriteIds,
  pageSnowOn,
  onTogglePageSnow,
  onToggleFavorite,
  onUseTemplate,
  onPreviewTemplate,
}: HomePageProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [introBgFailed, setIntroBgFailed] = useState(false);
  const [ctaBgFailed, setCtaBgFailed] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const featuredTemplates = FEATURED_INDICES.map((i) => CARD_TEMPLATES[i]).filter(
    Boolean
  );

  return (
    <div className="bg-[#050B12]">
      {/* FULL-SCREEN LUXURY CHRISTMAS HERO */}
      <section
        className="no-print relative flex min-h-[calc(86vh-65px)] items-start overflow-hidden bg-[#050C15]"
        style={{
          backgroundImage:
            'radial-gradient(ellipse at 65% 40%, #1d4060 0%, #091828 55%, #050b12 100%)',
        }}
      >
        {!heroImgFailed && (
          <img
            src={SITE_BACKGROUNDS.heroChristmasTree}
            alt="Glowing snow-covered Christmas tree in a midnight blue pine forest"
            referrerPolicy="no-referrer"
            onError={() => setHeroImgFailed(true)}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
          />
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#040B14]/88 via-[#05121F]/54 to-[#040A12]/28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050B12] via-transparent to-[#040A12]/48"
        />

        <div
          aria-hidden="true"
          className="animate-aurora pointer-events-none absolute -top-24 left-0 h-[55%] w-full rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(ellipse at 30% 45%, rgba(28, 152, 128, 0.22) 0%, rgba(28, 92, 148, 0.16) 45%, transparent 72%)',
          }}
        />

        <StringLights visible animated palette={['#FFE6B0', '#F5C469', '#FFF2D6']} />

        <div className="relative z-10 mx-auto flex w-full max-w-[1320px] flex-col items-start px-6 pb-16 pt-14 sm:pt-16 lg:px-10 lg:pb-20 lg:pt-16">
          <p className="text-xs font-medium tracking-[0.28em] text-[#F2D9A2]">
            Holiday Season · 2026 — 2027
          </p>
          <h1 className="mt-2 max-w-2xl font-serif text-[clamp(2.65rem,5.6vw,4.85rem)] font-medium leading-[1.03] tracking-tight text-[#FBF9F4] drop-shadow-[0_6px_28px_rgba(0,0,0,0.6)]">
            Luxury animated holiday cards, crafted to be kept
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#D8E1E8] sm:text-lg">
            Design bespoke Christmas and New Year greeting cards with falling snow,
            glowing fairy lights, aurora skies, stickers, draggable text, offline
            QR codes, and high-resolution PNG downloads.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              to="/studio"
              className="inline-flex items-center gap-2 rounded-xl bg-[#D8B26E] px-7 py-3.5 text-sm font-semibold text-[#071018] shadow-[0_0_32px_rgba(216,178,110,0.38)] transition-colors hover:bg-[#F2D9A2] whitespace-nowrap"
            >
              <span>Open Studio</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/templates"
              className="inline-flex items-center rounded-xl border border-[#F6F2E8]/30 bg-[#06111D]/55 px-6 py-3.5 text-sm font-medium text-[#F6F2E8] backdrop-blur-md transition-colors hover:border-[#D8B26E] hover:text-[#F2D9A2] whitespace-nowrap"
            >
              Browse {CARD_TEMPLATES.length} Templates
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4 text-xs text-[#CBD5DD] tabular-nums">
            <span>{CARD_TEMPLATES.length} designer templates</span>
            <span aria-hidden="true">·</span>
            <span>Shareable links &amp; QR codes</span>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={onTogglePageSnow}
              className="inline-flex items-center gap-1.5 text-[#F2D9A2] hover:underline cursor-pointer"
            >
              <Snowflake className="h-3.5 w-3.5" />
              <span>Ambient snow: {pageSnowOn ? 'On' : 'Off'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* CHRISTMAS & NEW YEAR INTRODUCTION + HOW IT WORKS */}
      <section className="relative overflow-hidden border-t border-[#D8B26E]/18 bg-[#05100D]">
        {!introBgFailed && (
          <img
            src={SITE_BACKGROUNDS.winterBotanical}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            onError={() => setIntroBgFailed(true)}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-16 mix-blend-luminosity"
          />
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050C15]/92 via-[#061814]/82 to-[#050D17]/94"
        />

        <div className="relative z-10 mx-auto max-w-[1320px] px-6 py-24 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium tracking-[0.24em] text-[#D8B26E]">
                Christmas &amp; New Year Atelier
              </p>
              <h2 className="mt-2 font-serif text-4xl font-medium tracking-tight text-[#F6F2E8] sm:text-5xl">
                Interactive greetings that open like a keepsake
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-[#BAC5CE] lg:col-span-5">
              Every Noel Atelier card works as an animated web experience with no
              account required. Recipients open a single link to reveal falling snow,
              twinkling lights, and your personal note on any phone or desktop.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            {HOW_IT_WORKS_STEPS.map((step) => (
              <div key={step.num} className="glass-panel rounded-2xl p-7">
                <span className="font-serif text-3xl font-medium text-[#D8B26E] tabular-nums">
                  {step.num}
                </span>
                <h3 className="mt-4 font-serif text-2xl font-medium text-[#F6F2E8]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#BAC5CE]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED TEMPLATES */}
      <section className="relative overflow-hidden border-t border-[#D8B26E]/18 bg-[#050C15]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 20% 10%, rgba(18, 72, 58, 0.25) 0%, transparent 50%), radial-gradient(ellipse at 85% 90%, rgba(216, 178, 110, 0.12) 0%, transparent 52%)',
          }}
        />
        <div className="relative z-10 mx-auto max-w-[1320px] px-6 py-24 lg:px-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium tracking-[0.24em] text-[#D8B26E]">
                Curated Highlights
              </p>
              <h2 className="mt-2 font-serif text-4xl font-medium tracking-tight text-[#F6F2E8] sm:text-5xl">
                Featured holiday templates
              </h2>
            </div>
            <Link
              to="/templates"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F2D9A2] transition-colors hover:text-[#FBF9F4] whitespace-nowrap"
            >
              <span>View all {CARD_TEMPLATES.length} templates</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredTemplates.map((template) => {
              const backdrop = getBackdropById(template.config.backdrop);
              const font = getFontById(template.config.fontFamily);
              const isFav = favoriteIds.includes(template.id);
              const imgBroken = failedImages[backdrop.id];

              return (
                <div
                  key={template.id}
                  className="group glass-card-subtle relative flex flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D8B26E]/55"
                >
                  <button
                    type="button"
                    aria-label={
                      isFav
                        ? `Remove ${template.name} from favorites`
                        : `Save ${template.name} to favorites`
                    }
                    onClick={() => onToggleFavorite(template.id)}
                    className={`absolute right-3 top-3 z-20 flex h-8 w-8 items-center justify-center rounded-full border backdrop-blur-md transition-colors cursor-pointer ${
                      isFav
                        ? 'border-[#D8B26E] bg-[#D8B26E] text-[#071018]'
                        : 'border-white/20 bg-[#050C14]/70 text-[#E6E2D8] hover:border-[#D8B26E]'
                    }`}
                  >
                    <Heart className={`h-3.5 w-3.5 ${isFav ? 'fill-current' : ''}`} />
                  </button>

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
                        className="mt-1.5 text-2xl font-medium leading-tight"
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
                          {template.category
                            .replace(' Christmas', '')
                            .replace(' New Year', ' NYE')}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#A1B0BC]">
                        {template.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 border-t border-white/8 px-4 py-3">
                    <button
                      type="button"
                      onClick={() => onPreviewTemplate(template)}
                      className="flex-1 rounded-lg border border-white/14 bg-[#050C14]/70 px-3 py-2 text-xs font-medium text-[#E2DED4] transition-colors hover:border-[#D8B26E]/55 hover:text-[#F2D9A2] whitespace-nowrap cursor-pointer"
                    >
                      Preview
                    </button>
                    <button
                      type="button"
                      onClick={() => onUseTemplate(template)}
                      className="flex-1 rounded-lg bg-[#D8B26E] px-3 py-2 text-xs font-semibold text-[#071018] transition-colors hover:bg-[#F2D9A2] whitespace-nowrap cursor-pointer"
                    >
                      Use Template
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="relative overflow-hidden border-t border-[#D8B26E]/18 bg-[#060E16]">
        {!ctaBgFailed && (
          <img
            src={SITE_BACKGROUNDS.champagneNewYear}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            onError={() => setCtaBgFailed(true)}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-28"
          />
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050C15]/88 via-[#07131E]/74 to-[#040910]/94"
        />

        <div className="relative z-10 mx-auto max-w-[1320px] px-6 py-24 lg:px-10">
          <div className="glass-panel mx-auto max-w-3xl rounded-3xl px-8 py-14 text-center sm:px-12">
            <p className="text-xs font-medium tracking-[0.24em] text-[#D8B26E]">
              Ready to create
            </p>
            <h2 className="mt-3 font-serif text-4xl font-medium tracking-tight text-[#F6F2E8] sm:text-5xl">
              Craft your first custom card in minutes
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#BAC5CE]">
              Customize typography, lighting, snow, stickers, and personal notes in
              the Studio—or explore the Seller Kit for Fiverr and Upwork listing copy.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/studio"
                className="inline-flex items-center gap-2 rounded-xl bg-[#D8B26E] px-7 py-3.5 text-sm font-semibold text-[#071018] transition-colors hover:bg-[#F2D9A2] whitespace-nowrap"
              >
                <span>Open Studio</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/templates"
                className="inline-flex items-center rounded-xl border border-white/20 bg-[#050C14]/70 px-6 py-3.5 text-sm font-medium text-[#F6F2E8] transition-colors hover:border-[#D8B26E] hover:text-[#F2D9A2] whitespace-nowrap"
              >
                Explore Templates
              </Link>
              <Link
                to="/seller-kit"
                className="inline-flex items-center px-3 py-3.5 text-sm font-medium text-[#D8B26E] hover:text-[#F2D9A2] whitespace-nowrap"
              >
                Seller Kit
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
