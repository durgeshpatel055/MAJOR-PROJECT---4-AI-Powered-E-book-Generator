import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import BrandPanel from "./BrandPanel";
import Logo from "../Logo";

export default function AuthLayout({ children, alternate }) {
  return (
    <div className="min-h-dvh bg-paper-100 lg:grid lg:grid-cols-[minmax(0,48%)_minmax(0,52%)]">
      <BrandPanel />

      <div className="relative flex min-h-dvh flex-col overflow-hidden">
        {/* Subtle paper texture and corner rings */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <div className="bg-grain absolute inset-0 opacity-[0.035] mix-blend-multiply" />
          <div className="absolute -right-32 -top-32 h-80 w-80 rounded-full border border-pine-950/[0.055]" />
          <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full border border-pine-950/[0.04]" />
          <div className="absolute bottom-[14%] left-[-4.5rem] hidden h-40 w-40 rounded-full border border-clay-500/[0.12] xl:block" />
        </div>

        
        {/* Compact brand header on mobile and tablet */}
        <header className="relative z-10 flex items-center justify-between gap-4 px-5 pt-6 sm:px-8 sm:pt-7 lg:hidden">
          <Logo />
          <p className="text-[13px] font-medium text-ink-muted">
            <span className="hidden sm:inline">{alternate.prompt} </span>
            <Link
              to={alternate.to}
              className="inline-flex items-center gap-1 rounded-md font-bold text-pine-900 underline decoration-clay-400 decoration-2 underline-offset-4 transition-colors duration-200 hover:text-clay-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay-500/50 focus-visible:ring-offset-4 focus-visible:ring-offset-paper-100"
            >
              {alternate.mobileLinkLabel}
              <ArrowUpRight aria-hidden="true" size={14} strokeWidth={2.2} />
            </Link>
          </p>
        </header>

        <main className="relative z-10 flex flex-1 items-center justify-center px-5 py-9 sm:px-8 sm:py-12 lg:px-10 lg:py-8 xl:px-16">
          <div className="w-full max-w-[27.5rem] animate-fade-up">
            {children}

            <p className="mt-7 hidden text-center text-[13.5px] text-ink-muted lg:block">
              {alternate.prompt}{" "}
              <Link
                to={alternate.to}
                className="group inline-flex items-center gap-1.5 rounded-md font-bold text-pine-900 underline decoration-clay-400 decoration-2 underline-offset-[5px] transition-colors duration-200 hover:text-clay-600 hover:decoration-clay-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay-500/50 focus-visible:ring-offset-4 focus-visible:ring-offset-paper-100"
              >
                {alternate.linkLabel}
                <ArrowUpRight
                  aria-hidden="true"
                  size={15}
                  strokeWidth={2.2}
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </p>
          </div>
        </main>

        <footer className="relative z-10 hidden items-center justify-between px-10 pb-5 text-[11.5px] font-medium text-ink-muted lg:flex xl:px-16">
          <p>© 2026 Bookora. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            <ShieldCheck
              aria-hidden="true"
              size={14}
              strokeWidth={1.9}
              className="text-pine-500"
            />
            Private by design
          </p>
        </footer>
      </div>
    </div>
  );
}
