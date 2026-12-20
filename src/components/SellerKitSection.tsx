import { useState, type FormEvent } from 'react';
import { Check, ChevronDown, Copy, Mail, ExternalLink } from 'lucide-react';
import type { CardConfig } from '../types/card';
import { CARD_TEMPLATES, SELLER_KIT, SITE_BACKGROUNDS } from '../data/presets';
import { copyTextToClipboard } from '../utils/shareLink';

interface SellerKitSectionProps {
  onPreviewSample: (config: CardConfig) => void;
  onNotify: (tone: 'success' | 'error' | 'info', message: string) => void;
}

export function SellerKitSection({
  onPreviewSample,
  onNotify,
}: SellerKitSectionProps) {
  const [platformTab, setPlatformTab] = useState<'fiverr' | 'upwork'>('fiverr');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [bgFailed, setBgFailed] = useState(false);

  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [projectNotes, setProjectNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [briefReady, setBriefReady] = useState(false);

  const sampleCards = [
    { label: 'Grand Tree Twilight — Emma', config: CARD_TEMPLATES[0].config },
    { label: 'Champagne Midnight — Liam & Sophie', config: CARD_TEMPLATES[16].config },
    { label: 'Executive Midnight — Partners', config: CARD_TEMPLATES[14].config },
  ];

  const handleCopy = async (key: string, text: string, label: string) => {
    const ok = await copyTextToClipboard(text);
    if (ok) {
      setCopiedKey(key);
      onNotify('success', `Copied ${label}.`);
      window.setTimeout(() => setCopiedKey(null), 2200);
    } else {
      onNotify('error', 'Could not copy automatically.');
    }
  };

  const handleBriefSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = clientName.trim();
    const trimmedEmail = clientEmail.trim();
    const trimmedNotes = projectNotes.trim();
    if (!trimmedName) {
      setFormError('Please enter your name or business name.');
      return;
    }
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (trimmedNotes.length < 10) {
      setFormError('Please describe your holiday card request.');
      return;
    }
    setFormError('');
    setBriefReady(true);
    onNotify('success', 'Order inquiry brief prepared.');
  };

  const formattedBrief = `Holiday Card Inquiry\nName: ${clientName.trim()}\nEmail: ${clientEmail.trim()}\nDetails:\n${projectNotes.trim()}`;

  return (
    <section
      className="no-print relative min-h-[calc(100vh-65px)] overflow-hidden bg-[#05100D]"
    >
      {/* Fireside gold evergreen atmospheric backdrop */}
      {!bgFailed && (
        <img
          src={SITE_BACKGROUNDS.firesideGold}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          onError={() => setBgFailed(true)}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-26"
        />
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#04100C]/88 via-[#071813]/80 to-[#050B12]/94"
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-6 pb-16 pt-6 sm:pt-8 lg:px-10 lg:pb-20 lg:pt-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.24em] text-[#D8B26E]">
            Business &amp; Freelance Kit
          </p>
          <h1 className="mt-1.5 font-serif text-4xl font-medium tracking-tight text-[#F6F2E8] sm:text-5xl">
            Sell custom cards on Fiverr &amp; Upwork
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#BAC5CE]">
            Suggested USD packages, listing copy, live demos, and buyer instructions.
            All pricing packages are inactive proposals only—no checkout or payment
            processing exists on this website.
          </p>
        </div>

        {/* Pricing Proposals */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {SELLER_KIT.pricingTiers.map((tier, idx) => (
            <div
              key={tier.name}
              className={`glass-panel flex flex-col justify-between rounded-2xl p-6 ${
                idx === 1 ? 'border-[#D8B26E]/65' : ''
              }`}
            >
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-serif text-2xl font-medium text-[#F6F2E8]">
                    {tier.name}
                  </h3>
                  <span className="font-serif text-3xl font-medium text-[#F2D9A2] tabular-nums">
                    {tier.price}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#A1B0BC]">{tier.turnaround}</p>
                <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-[#DCE2E7]">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D8B26E]"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="mt-6 border-t border-white/10 pt-3 text-[11px] text-[#9FB0BC]">
                Inactive proposal · No checkout on site
              </p>
            </div>
          ))}
        </div>

        {/* Fiverr / Upwork Copy Panel */}
        <div className="glass-panel mt-12 rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-1 self-start rounded-xl bg-[#050C14]/85 p-1">
              <button
                type="button"
                onClick={() => setPlatformTab('fiverr')}
                className={`rounded-lg px-4 py-1.5 text-xs font-medium cursor-pointer ${
                  platformTab === 'fiverr'
                    ? 'bg-[#16293D] text-[#F2D9A2]'
                    : 'text-[#8FA0AE] hover:text-white'
                }`}
              >
                Fiverr gig copy
              </button>
              <button
                type="button"
                onClick={() => setPlatformTab('upwork')}
                className={`rounded-lg px-4 py-1.5 text-xs font-medium cursor-pointer ${
                  platformTab === 'upwork'
                    ? 'bg-[#16293D] text-[#F2D9A2]'
                    : 'text-[#8FA0AE] hover:text-white'
                }`}
              >
                Upwork service copy
              </button>
            </div>

            <button
              type="button"
              onClick={() =>
                handleCopy(
                  `desc-${platformTab}`,
                  platformTab === 'fiverr'
                    ? `${SELLER_KIT.fiverrTitle}\n\n${SELLER_KIT.fiverrDescription}`
                    : `${SELLER_KIT.upworkTitle}\n\n${SELLER_KIT.upworkDescription}`,
                  platformTab === 'fiverr' ? 'Fiverr copy' : 'Upwork copy'
                )
              }
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8B26E]/50 px-3.5 py-2 text-xs font-medium text-[#F2D9A2] hover:bg-[#D8B26E]/15 whitespace-nowrap cursor-pointer"
            >
              {copiedKey === `desc-${platformTab}` ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copiedKey === `desc-${platformTab}` ? 'Copied' : 'Copy listing'}</span>
            </button>
          </div>

          <h3 className="mt-6 font-serif text-2xl font-medium text-[#F6F2E8]">
            {platformTab === 'fiverr' ? SELLER_KIT.fiverrTitle : SELLER_KIT.upworkTitle}
          </h3>
          <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-[#CBD5DD]">
            {platformTab === 'fiverr' ? SELLER_KIT.fiverrDescription : SELLER_KIT.upworkDescription}
          </p>
        </div>

        {/* Instructions + Sample Cards */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="glass-panel rounded-2xl p-6 sm:p-8">
            <h3 className="font-serif text-2xl font-medium text-[#F6F2E8]">
              Customer instructions
            </h3>
            <ol className="mt-5 space-y-4">
              {SELLER_KIT.customerInstructions.map((step, i) => (
                <li key={step} className="flex gap-4">
                  <span className="font-serif text-xl font-medium text-[#D8B26E] tabular-nums">
                    0{i + 1}.
                  </span>
                  <p className="text-sm leading-relaxed text-[#CBD5DD]">{step}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="glass-panel rounded-2xl p-6 sm:p-8">
            <h3 className="font-serif text-2xl font-medium text-[#F6F2E8]">
              Sample greeting cards
            </h3>
            <div className="mt-5 divide-y divide-white/10">
              {sampleCards.map((sample) => (
                <div key={sample.label} className="flex items-center justify-between gap-4 py-3.5">
                  <span className="text-sm text-[#EAE6DC]">{sample.label}</span>
                  <button
                    type="button"
                    onClick={() => onPreviewSample(sample.config)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D8B26E] hover:text-[#F2D9A2] whitespace-nowrap cursor-pointer"
                  >
                    <span>Open live sample</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* FAQ + Contact Form */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="glass-panel rounded-2xl p-6 sm:p-8 lg:col-span-7">
            <h3 className="font-serif text-3xl font-medium text-[#F6F2E8]">
              Frequently asked questions
            </h3>
            <div className="mt-5 divide-y divide-white/10">
              {SELLER_KIT.faqs.map((faq, idx) => {
                const expanded = openFaq === idx;
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      aria-expanded={expanded}
                      onClick={() => setOpenFaq(expanded ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 py-4 text-left text-sm font-medium text-[#F6F2E8] hover:text-[#F2D9A2] cursor-pointer"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#D8B26E] transition-transform duration-200 ${
                          expanded ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {expanded && (
                      <p className="pb-4 pr-6 text-sm leading-relaxed text-[#BAC5CE]">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div id="contact" className="glass-panel rounded-2xl p-6 sm:p-8 lg:col-span-5">
            <h3 className="font-serif text-2xl font-medium text-[#F6F2E8]">
              Order inquiry brief
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#BAC5CE]">
              Format a custom order message to copy or send with your email client.
            </p>
            <form onSubmit={handleBriefSubmit} className="mt-5 space-y-3" noValidate>
              <input
                type="text"
                value={clientName}
                onChange={(e) => {
                  setClientName(e.target.value);
                  setBriefReady(false);
                }}
                placeholder="Your name"
                aria-label="Your name"
                className="w-full rounded-lg border border-white/12 bg-[#050C14]/85 px-3 py-2 text-sm text-[#F6F2E8] placeholder-[#6F8090] focus:border-[#D8B26E] focus:outline-none"
              />
              <input
                type="email"
                value={clientEmail}
                onChange={(e) => {
                  setClientEmail(e.target.value);
                  setBriefReady(false);
                }}
                placeholder="you@example.com"
                aria-label="Email address"
                className="w-full rounded-lg border border-white/12 bg-[#050C14]/85 px-3 py-2 text-sm text-[#F6F2E8] placeholder-[#6F8090] focus:border-[#D8B26E] focus:outline-none"
              />
              <textarea
                rows={3}
                value={projectNotes}
                onChange={(e) => {
                  setProjectNotes(e.target.value);
                  setBriefReady(false);
                }}
                placeholder="Recipient names, occasion, number of cards, deadline..."
                aria-label="Card requirements"
                className="w-full resize-none rounded-lg border border-white/12 bg-[#050C14]/85 px-3 py-2 text-sm text-[#F6F2E8] placeholder-[#6F8090] focus:border-[#D8B26E] focus:outline-none"
              />
              {formError && <p role="alert" className="text-xs text-red-300">{formError}</p>}
              <button
                type="submit"
                className="flex w-full items-center justify-center rounded-lg bg-[#D8B26E] px-4 py-2.5 text-sm font-semibold text-[#071018] hover:bg-[#F2D9A2] cursor-pointer"
              >
                Prepare inquiry brief
              </button>
              {briefReady && (
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => handleCopy('brief', formattedBrief, 'inquiry brief')}
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/15 px-3 py-2 text-xs font-medium text-[#E8E4DA] hover:border-[#D8B26E]/50 cursor-pointer"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy brief</span>
                  </button>
                  <a
                    href={`mailto:?subject=${encodeURIComponent(`Noel Atelier Inquiry from ${clientName.trim()}`)}&body=${encodeURIComponent(formattedBrief)}`}
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/15 px-3 py-2 text-xs font-medium text-[#F2D9A2] hover:border-[#D8B26E]/50"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>Open email</span>
                  </a>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
