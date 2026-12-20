import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Check, Copy, Info, Mail } from 'lucide-react';
import { SITE_BACKGROUNDS } from '../data/presets';
import { copyTextToClipboard } from '../utils/shareLink';

interface ContactPageProps {
  onNotify: (tone: 'success' | 'error' | 'info', message: string) => void;
}

const CONTACT_EMAIL = (import.meta.env.VITE_CONTACT_EMAIL as string | undefined)?.trim() || '';

export function ContactPage({ onNotify }: ContactPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [prepared, setPrepared] = useState(false);
  const [copied, setCopied] = useState(false);
  const [bgFailed, setBgFailed] = useState(false);

  const validate = () => {
    const next: Record<string, string> = {};
    if (name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (subject.trim().length < 3) {
      next.subject = 'Please add a short subject line.';
    }
    if (message.trim().length < 15) {
      next.message = 'Please include at least 15 characters describing your inquiry.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      setPrepared(false);
      return;
    }
    setPrepared(true);
    onNotify(
      'info',
      'Local demo mode: message formatted below. No email was transmitted automatically.'
    );
  };

  const formattedMessage = [
    `Subject: ${subject.trim()}`,
    `From: ${name.trim()} <${email.trim()}>`,
    '',
    message.trim(),
  ].join('\n');

  const handleCopy = async () => {
    const ok = await copyTextToClipboard(formattedMessage);
    if (ok) {
      setCopied(true);
      onNotify('success', 'Formatted inquiry copied to clipboard.');
      window.setTimeout(() => setCopied(false), 2200);
    } else {
      onNotify('error', 'Could not copy automatically. Please select and copy the text.');
    }
  };

  const clearError = (field: string) => {
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    setPrepared(false);
  };

  return (
    <section className="no-print relative min-h-[calc(100vh-65px)] overflow-hidden bg-[#050C15]">
      {!bgFailed && (
        <img
          src={SITE_BACKGROUNDS.studioWinterLodge}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          onError={() => setBgFailed(true)}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-26"
        />
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050C15]/88 via-[#071522]/78 to-[#050B12]/94"
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-6 pb-16 pt-6 sm:pt-8 lg:px-10 lg:pb-20 lg:pt-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Intro + Honest Demo Notice */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.24em] text-[#D8B26E]">
              Get in Touch
            </p>
            <h1 className="mt-1.5 font-serif text-4xl font-medium tracking-tight text-[#F6F2E8] sm:text-5xl">
              Contact Noel Atelier
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-[#BAC5CE]">
              Planning a custom holiday card order, bulk family set, or corporate
              New Year greeting? Draft your inquiry here so you can copy it directly
              into Fiverr, Upwork, or your email client.
            </p>

            <div className="glass-card-subtle mt-8 rounded-2xl p-5">
              <div className="flex items-start gap-3">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#D8B26E]" />
                <div className="space-y-1.5 text-xs leading-relaxed text-[#CBD5DD]">
                  <p className="font-semibold text-[#F6F2E8]">
                    Local demo form — no backend mail server
                  </p>
                  <p>
                    This static site does not transmit form submissions to a server
                    or database. Submitting validates your fields and prepares a
                    copy-ready message right in your browser.
                  </p>
                </div>
              </div>
            </div>

            {CONTACT_EMAIL ? (
              <div className="glass-card-subtle mt-4 rounded-2xl p-5">
                <p className="text-xs font-medium text-[#D8B26E]">
                  Configured email alternative
                </p>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="mt-1.5 inline-flex items-center gap-2 text-sm font-medium text-[#F6F2E8] hover:text-[#F2D9A2]"
                >
                  <Mail className="h-4 w-4 text-[#D8B26E]" />
                  <span>{CONTACT_EMAIL}</span>
                </a>
              </div>
            ) : (
              <div className="mt-6 space-y-2 text-xs text-[#9FB0BC]">
                <p>
                  Direct email alternative is not configured in this build. Site
                  owners can set <code className="text-[#F2D9A2]">VITE_CONTACT_EMAIL</code>{' '}
                  in <code className="text-[#F2D9A2]">.env</code> to enable a
                  one-click email button.
                </p>
                <p>
                  Need Fiverr or Upwork listing text? Visit the{' '}
                  <Link to="/seller-kit" className="text-[#D8B26E] hover:underline">
                    Seller Kit
                  </Link>
                  .
                </p>
              </div>
            )}
          </div>

          {/* Right Column: Validated Inquiry Form */}
          <div className="glass-panel rounded-2xl p-6 sm:p-8 lg:col-span-7">
            <h2 className="font-serif text-2xl font-medium text-[#F6F2E8]">
              Draft an inquiry
            </h2>
            <p className="mt-1 text-xs text-[#A1B0BC]">
              All four fields are required. Your message stays private in this browser.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium text-[#DCE2E7]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      clearError('name');
                    }}
                    placeholder="Emma Carter"
                    aria-invalid={Boolean(errors.name)}
                    className="w-full rounded-xl border border-white/14 bg-[#050C14]/85 px-3.5 py-2.5 text-sm text-[#F6F2E8] placeholder-[#6F8090] focus:border-[#D8B26E] focus:outline-none"
                  />
                  {errors.name && (
                    <p role="alert" className="mt-1.5 text-xs text-red-300">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-medium text-[#DCE2E7]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      clearError('email');
                    }}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className="w-full rounded-xl border border-white/14 bg-[#050C14]/85 px-3.5 py-2.5 text-sm text-[#F6F2E8] placeholder-[#6F8090] focus:border-[#D8B26E] focus:outline-none"
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1.5 text-xs text-red-300">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-medium text-[#DCE2E7]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => {
                    setSubject(e.target.value);
                    clearError('subject');
                  }}
                  placeholder="Custom Christmas card request"
                  aria-invalid={Boolean(errors.subject)}
                  className="w-full rounded-xl border border-white/14 bg-[#050C14]/85 px-3.5 py-2.5 text-sm text-[#F6F2E8] placeholder-[#6F8090] focus:border-[#D8B26E] focus:outline-none"
                />
                {errors.subject && (
                  <p role="alert" className="mt-1.5 text-xs text-red-300">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-medium text-[#DCE2E7]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    clearError('message');
                  }}
                  placeholder="Tell us the occasion, recipient names, preferred style, quantity, and deadline..."
                  aria-invalid={Boolean(errors.message)}
                  className="w-full resize-y rounded-xl border border-white/14 bg-[#050C14]/85 px-3.5 py-2.5 text-sm text-[#F6F2E8] placeholder-[#6F8090] focus:border-[#D8B26E] focus:outline-none"
                />
                {errors.message && (
                  <p role="alert" className="mt-1.5 text-xs text-red-300">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-[#D8B26E] px-5 py-3 text-sm font-semibold text-[#071018] transition-colors hover:bg-[#F2D9A2] cursor-pointer"
              >
                Validate &amp; Prepare Message
              </button>
            </form>

            {prepared && (
              <div className="mt-6 rounded-2xl border border-[#D8B26E]/35 bg-[#050C14]/80 p-5">
                <p className="text-xs font-semibold text-[#F2D9A2]">
                  Message ready (not sent — local demo mode)
                </p>
                <pre className="mt-3 whitespace-pre-wrap break-words font-sans text-xs leading-relaxed text-[#DCE2E7]">
                  {formattedMessage}
                </pre>
                <div className="mt-4 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#D8B26E]/18 px-4 py-2 text-xs font-medium text-[#F2D9A2] hover:bg-[#D8B26E]/28 cursor-pointer"
                  >
                    {copied ? (
                      <Check className="h-3.5 w-3.5" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    <span>{copied ? 'Copied' : 'Copy formatted message'}</span>
                  </button>

                  {CONTACT_EMAIL && (
                    <a
                      href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
                        subject.trim()
                      )}&body=${encodeURIComponent(formattedMessage)}`}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 px-4 py-2 text-xs font-medium text-[#F6F2E8] hover:border-[#D8B26E]/55 hover:text-[#F2D9A2]"
                    >
                      <Mail className="h-3.5 w-3.5 text-[#D8B26E]" />
                      <span>Open in email app</span>
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
