import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AlertCircle, Check, Info, Menu, Snowflake, X } from 'lucide-react';
import type { ToastNotice } from '../types/card';
import { AmbientPageSnow } from './AmbientPageSnow';

interface SiteLayoutProps {
  children: ReactNode;
  pageSnowOn: boolean;
  onTogglePageSnow: () => void;
  onPreviewCurrent: () => void;
  toast: ToastNotice | null;
}

const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/studio', label: 'Studio', end: false },
  { to: '/templates', label: 'Templates', end: false },
  { to: '/saved', label: 'Saved Cards', end: false },
  { to: '/seller-kit', label: 'Seller Kit', end: false },
  { to: '/contact', label: 'Contact', end: false },
] as const;

export function SiteLayout({
  children,
  pageSnowOn,
  onTogglePageSnow,
  onPreviewCurrent,
  toast,
}: SiteLayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <div className="flex min-h-screen flex-col bg-[#050B12] text-[#F6F2E8]">
      <AmbientPageSnow enabled={pageSnowOn} />

      <header className="no-print fixed inset-x-0 top-0 z-40 h-16 border-b border-[#D8B26E]/20 bg-[#050C15]/88 backdrop-blur-xl">
        <div className="mx-auto flex h-full max-w-[1320px] items-center justify-between gap-4 px-5 lg:px-10">
          <Link
            to="/"
            className="font-serif text-xl font-semibold tracking-tight text-[#F6F2E8] transition-colors hover:text-[#F2D9A2] whitespace-nowrap shrink-0 sm:text-2xl"
          >
            Noel Atelier
          </Link>

          <div className="flex flex-nowrap items-center gap-4 lg:gap-7 shrink-0">
            <nav
              aria-label="Primary navigation"
              className="hidden flex-nowrap items-center gap-4 text-[13px] font-medium md:flex lg:gap-6 lg:text-sm"
            >
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `relative py-1 transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'text-[#F2D9A2]'
                        : 'text-[#C3CFD8] hover:text-[#F2D9A2]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {item.label}
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#D8B26E]"
                        />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            <div className="flex flex-nowrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={onPreviewCurrent}
                className="rounded-lg bg-[#D8B26E] px-3.5 py-2 text-xs font-semibold text-[#071018] shadow-[0_0_20px_rgba(216,178,110,0.28)] transition-colors hover:bg-[#F2D9A2] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Preview Card
              </button>
              <button
                type="button"
                aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileMenuOpen}
                onClick={() => setMobileMenuOpen((v) => !v)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-[#071320]/85 text-[#F6F2E8] transition-colors hover:border-[#D8B26E]/50 md:hidden cursor-pointer"
              >
                {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-white/10 bg-[#06101B]/96 px-5 py-4 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1 text-sm font-medium">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-2.5 transition-colors ${
                      isActive
                        ? 'bg-[#D8B26E]/16 text-[#F2D9A2]'
                        : 'text-[#DCE2E7] hover:bg-white/5 hover:text-[#F2D9A2]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <button
                type="button"
                onClick={onTogglePageSnow}
                className="mt-2 inline-flex items-center gap-2 self-start rounded-lg border border-white/12 px-3 py-2 text-xs text-[#F2D9A2] hover:border-[#D8B26E]/45 cursor-pointer"
              >
                <Snowflake className="h-3.5 w-3.5" />
                <span>Ambient snow: {pageSnowOn ? 'On' : 'Off'}</span>
              </button>
            </div>
          </nav>
        )}
      </header>

      <main key={location.pathname} className="animate-page-enter flex-1 pt-16">
        {children}
      </main>

      <footer
        className="no-print relative overflow-hidden border-t border-[#D8B26E]/25 bg-[#040910]"
        style={{
          backgroundImage:
            'radial-gradient(ellipse at 50% 0%, rgba(216,178,110,0.12) 0%, transparent 58%)',
        }}
      >
        <div className="mx-auto flex max-w-[1320px] flex-col items-center justify-between gap-6 px-6 py-10 text-xs text-[#9FB0BC] md:flex-row lg:px-10">
          <div className="flex flex-col items-center gap-1 md:items-start">
            <Link
              to="/"
              className="font-serif text-xl font-medium text-[#F6F2E8] hover:text-[#F2D9A2]"
            >
              Noel Atelier
            </Link>
            <span className="text-[11px] text-[#8FA0AE]">
              Bespoke animated Christmas &amp; New Year greeting cards
            </span>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2"
          >
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="transition-colors hover:text-[#F2D9A2] whitespace-nowrap"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            onClick={onTogglePageSnow}
            className="inline-flex items-center gap-1.5 text-xs text-[#CBD5DD] hover:text-[#F2D9A2] whitespace-nowrap cursor-pointer"
          >
            <Snowflake className="h-3.5 w-3.5 text-[#D8B26E]" />
            <span>Snow: {pageSnowOn ? 'On' : 'Off'}</span>
          </button>
        </div>
      </footer>

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="no-print animate-toast-in fixed bottom-5 right-5 z-50 flex max-w-sm items-center gap-2.5 rounded-xl border border-[#D8B26E]/40 bg-[#081421]/95 px-4 py-3 text-xs font-medium text-[#F6F2E8] shadow-2xl backdrop-blur-xl"
        >
          {toast.tone === 'success' && (
            <Check className="h-4 w-4 shrink-0 text-[#D8B26E]" />
          )}
          {toast.tone === 'error' && (
            <AlertCircle className="h-4 w-4 shrink-0 text-red-300" />
          )}
          {toast.tone === 'info' && (
            <Info className="h-4 w-4 shrink-0 text-[#B4D6EC]" />
          )}
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}
