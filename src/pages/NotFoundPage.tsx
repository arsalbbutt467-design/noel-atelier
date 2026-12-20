import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <section className="flex min-h-[calc(100vh-180px)] items-center justify-center bg-[#050C15] px-6 py-24">
      <div className="glass-panel max-w-lg rounded-3xl px-8 py-14 text-center">
        <p className="text-xs font-medium tracking-[0.24em] text-[#D8B26E]">
          Page not found
        </p>
        <h1 className="mt-3 font-serif text-4xl font-medium text-[#F6F2E8]">
          This route does not exist
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#BAC5CE]">
          Return to the Noel Atelier homepage or jump straight into the Studio or
          Template Gallery.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="rounded-xl bg-[#D8B26E] px-5 py-2.5 text-xs font-semibold text-[#071018] hover:bg-[#F2D9A2]"
          >
            Back to Home
          </Link>
          <Link
            to="/studio"
            className="rounded-xl border border-white/15 px-5 py-2.5 text-xs font-medium text-[#F6F2E8] hover:border-[#D8B26E]/55 hover:text-[#F2D9A2]"
          >
            Open Studio
          </Link>
          <Link
            to="/templates"
            className="rounded-xl border border-white/15 px-5 py-2.5 text-xs font-medium text-[#F6F2E8] hover:border-[#D8B26E]/55 hover:text-[#F2D9A2]"
          >
            Templates
          </Link>
        </div>
      </div>
    </section>
  );
}
