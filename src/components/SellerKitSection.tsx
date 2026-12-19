import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { SELLER_KIT } from '../data/presets';
import { copyTextToClipboard } from '../utils/shareLink';

export function SellerKitSection() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (key: string, text: string) => {
    const ok = await copyTextToClipboard(text);
    if (ok) {
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2200);
    }
  };

  return (
    <section
      id="seller-kit"
      className="mx-auto max-w-[1280px] border-t border-white/10 px-6 py-20 lg:px-10"
    >
      <div className="max-w-2xl">
        <h2 className="font-serif text-3xl font-medium tracking-tight text-[#F5F2EA] sm:text-4xl">
          How to sell custom cards online
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#9AA3A8]">
          List personalized animated cards on Fiverr or Upwork, fulfill each order
          here in under two minutes, and send the buyer a private live link.
        </p>
      </div>

      {/* 3-Step Workflow */}
      <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3">
        <div>
          <h3 className="font-serif text-2xl font-medium text-[#F5F2EA]">
            01. Customize the card
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-[#9AA3A8]">
            Enter the customer’s recipient name, personal message, sender signature,
            and pick a Christmas or New Year backdrop with falling snow and warm lights.
          </p>
        </div>
        <div>
          <h3 className="font-serif text-2xl font-medium text-[#F5F2EA]">
            02. Copy the live link
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-[#9AA3A8]">
            Click &ldquo;Copy shareable card link&rdquo;. Everything is encoded inside the
            URL—when the recipient opens it, they see only their full-screen animated card.
          </p>
        </div>
        <div>
          <h3 className="font-serif text-2xl font-medium text-[#F5F2EA]">
            03. List on Fiverr &amp; Upwork
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-[#9AA3A8]">
            Create a free seller account, publish your gig using the ready copy below,
            and deliver each order with a clean live preview link.
          </p>
        </div>
      </div>

      {/* Copy-ready listing panel */}
      <div className="mt-14 grid grid-cols-1 gap-8 rounded-2xl border border-white/10 bg-[#10171D] p-6 sm:p-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs font-medium text-[#D8B26E]">
                Fiverr / Upwork listing title
              </span>
              <button
                type="button"
                onClick={() => handleCopy('title', SELLER_KIT.gigTitle)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E2DED4] transition-colors hover:text-[#EBD09C] whitespace-nowrap cursor-pointer"
              >
                {copiedKey === 'title' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#D8B26E]" />
                    <span className="text-[#EBD09C]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy title</span>
                  </>
                )}
              </button>
            </div>
            <p className="mt-2 font-serif text-xl leading-snug text-[#F5F2EA]">
              {SELLER_KIT.gigTitle}
            </p>
          </div>

          <div className="border-t border-white/10 pt-5">
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs font-medium text-[#D8B26E]">
                Ready-to-paste gig description
              </span>
              <button
                type="button"
                onClick={() => handleCopy('desc', SELLER_KIT.gigDescription)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E2DED4] transition-colors hover:text-[#EBD09C] whitespace-nowrap cursor-pointer"
              >
                {copiedKey === 'desc' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#D8B26E]" />
                    <span className="text-[#EBD09C]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy description</span>
                  </>
                )}
              </button>
            </div>
            <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-[#B7BFC4]">
              {SELLER_KIT.gigDescription}
            </p>
          </div>
        </div>

        {/* Suggested Pricing Tiers */}
        <div className="flex flex-col justify-between border-t border-white/10 pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          <div>
            <span className="text-xs font-medium text-[#D8B26E]">
              Suggested USD pricing tiers
            </span>
            <div className="mt-4 divide-y divide-white/10">
              {SELLER_KIT.gigPriceTiers.map((tier) => (
                <div key={tier.name} className="py-4 first:pt-0 last:pb-0">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-sm font-semibold text-[#F5F2EA]">
                      {tier.name}
                    </span>
                    <span className="font-serif text-2xl font-medium text-[#EBD09C] tabular-nums">
                      {tier.price}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#9AA3A8]">{tier.turnaround}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#B7BFC4]">
                    {tier.details}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
