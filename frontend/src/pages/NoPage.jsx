// No Page
import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import Logo from "../components/Logo";

export default function NoPage() {
  useEffect(() => {
    document.title = "Page not found — Bookora";
  }, []);

  return (
    <main className="relative flex min-h-dvh flex-col overflow-hidden bg-paper-100 px-5 py-8 sm:px-8">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="bg-grain absolute inset-0 opacity-[0.035] mix-blend-multiply" />
        <div className="absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-pine-950/[0.05]" />
        <div className="absolute left-1/2 top-1/2 h-[24rem] w-[24rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-clay-500/[0.12]" />
      </div>

      <header className="relative z-10">
        <Logo className="w-fit" />
      </header>

      <div className="relative z-10 flex flex-1 flex-col items-center justify-center py-14 text-center">
        <p className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-clay-600">
          <span aria-hidden="true" className="h-px w-5 bg-clay-400" />
          Error 404
          <span aria-hidden="true" className="h-px w-5 bg-clay-400" />
        </p>
        <h1 className="mt-5 max-w-xl text-balance font-display text-[clamp(2.75rem,8vw,4.5rem)] leading-[0.98] tracking-[-0.015em] text-pine-950">
          This page is still{" "}
          <span className="italic text-clay-600">unwritten.</span>
        </h1>
        <p className="mt-5 max-w-md text-pretty text-[14.5px] leading-[1.7] text-ink-muted">
          The page you're looking for doesn't exist or has moved. Let's get you
          back to your studio and your next great idea.
        </p>
        <Link
          to="/login"
          className="group mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-pine-900 px-6 text-[14px] font-bold text-paper-50 shadow-btn transition-all duration-200 hover:bg-pine-800 hover:shadow-btn-hover focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-clay-500/40 focus-visible:ring-offset-2 focus-visible:ring-offset-paper-100 active:scale-[0.992]"
        >
          <ArrowLeft
            aria-hidden="true"
            size={17}
            strokeWidth={2.1}
            className="transition-transform duration-200 group-hover:-translate-x-0.5"
          />
          Back to sign in
        </Link>
      </div>

      <footer className="relative z-10 text-center text-[11.5px] font-medium text-ink-muted">
        © 2026 Bookora. All rights reserved.
      </footer>
    </main>
  );
}
