import { Download, FileDown, PenLine, Sparkles } from "lucide-react";
import Logo from "../Logo";

const FEATURES = [
  { icon: PenLine, label: "AI first draft" },
  { icon: Sparkles, label: "Smart editing" },
  { icon: Download, label: "PDF & HTML export" },
];

function CoverMotif() {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className="h-[1.95em] w-[1.95em] text-clay-500"
    >
      <path
        d="M5 26V16C5 9.925 9.925 5 16 5s11 4.925 11 11v10"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M10.5 26V17a5.5 5.5 0 0 1 11 0v9"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.55"
      />
      <circle cx="16" cy="25.5" r="1.9" fill="currentColor" />
    </svg>
  );
}


function BookShowcase() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative mt-7 flex h-[20em] w-full select-none items-center justify-center text-[clamp(0.8rem,1.9vh,1.08rem)] [@media(max-height:720px)]:mt-3"
    >
      {/* Quiet halo rings behind the book */}
      <div className="absolute left-1/2 top-1/2 h-[15.5em] w-[15.5em] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.07]" />
      <div className="absolute left-1/2 top-1/2 h-[21.5em] w-[21.5em] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.045]" />

      {/* Grounding shadow */}
      <div className="absolute left-1/2 top-1/2 h-[18.5em] w-[15em] -translate-x-1/2 -translate-y-[36%] rounded-[50%] bg-black/40 blur-2xl" />

      {/* Back cover */}
      <div className="absolute left-1/2 top-1/2 h-[18.5em] w-[14em] -translate-x-[53%] -translate-y-[53%] -rotate-[8deg] rounded-[0.65em] rounded-l-[0.4em] bg-clay-500 shadow-book ring-1 ring-black/10">
        <div className="absolute inset-y-[1.5em] left-[1.05em] w-px bg-black/15" />
        <div className="absolute bottom-[1.1em] right-[1.1em] h-[0.5em] w-[0.5em] rounded-full border border-paper-50/45" />
      </div>

      {/* Page block peeking out on the right */}
      <div className="absolute left-1/2 top-1/2 h-[18.3em] w-[14em] -translate-x-[44%] -translate-y-[49%] rotate-[5.5deg] rounded-l-[0.3em] rounded-r-[0.65em] bg-[#E8DFCF] shadow-book ring-1 ring-black/10">
        <div className="absolute inset-y-[0.5em] right-[0.32em] w-px bg-pine-950/15" />
        <div className="absolute inset-y-[0.5em] right-[0.5em] w-px bg-pine-950/10" />
      </div>

      {/* Front cover */}
      <div className="relative z-10 h-[18.5em] w-[14em] -rotate-[1.5deg] overflow-hidden rounded-l-[0.35em] rounded-r-[0.65em] bg-[#F5EFE3] shadow-book ring-1 ring-black/10">
        {/* Spine + hinge shading */}
        <div className="absolute inset-y-0 left-0 w-[0.55em] bg-[#E5DBC9]" />
        <div className="absolute inset-y-0 left-[0.55em] w-px bg-black/10" />
        <div className="absolute inset-y-0 left-[0.55em] w-[0.85em] bg-gradient-to-r from-black/[0.08] to-transparent" />
        <div className="absolute inset-x-0 top-0 h-px bg-white/70" />

        <div className="relative flex h-full flex-col py-[1.45em] pl-[1.8em] pr-[1.2em]">
          <div className="flex items-center justify-between text-[0.49em] font-bold uppercase tracking-[0.2em] text-pine-950/60">
            <span>Bookora Press</span>
            <span>Vol. 01</span>
          </div>

          <div className="mt-[1em]">
            <CoverMotif />
          </div>

          <h3 className="mt-[0.45em] font-display text-[2.2em] leading-[0.93] tracking-[-0.012em] text-pine-950">
            The Quiet
            <br />
            <span className="italic text-clay-600">Advantage</span>
          </h3>

          <p className="mt-[0.7em] max-w-[11em] text-[0.58em] font-medium leading-[1.55] text-pine-950/65">
            Doing your best work in a world full of noise.
          </p>

          <div className="mt-auto">
            <div className="mb-[0.85em] h-px w-full bg-pine-950/15" />
            <div className="flex items-end justify-between">
              <div>
                <p className="text-[0.46em] font-semibold uppercase tracking-[0.18em] text-pine-950/50">
                  Written by
                </p>
                <p className="mt-[0.3em] text-[0.65em] font-bold tracking-[-0.01em] text-pine-950">
                  Maya Chen
                </p>
              </div>
              <span className="flex h-[1.7em] w-[1.7em] items-center justify-center rounded-full border border-clay-500/40 font-display text-[0.72em] italic leading-none text-clay-600">
                B
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating product cues */}
      <div className="absolute -left-5 top-[0.9em] z-20 hidden animate-float xl:block">
        <div className="flex items-center gap-2.5 rounded-2xl border border-pine-950/[0.06] bg-[#FCF9F3] py-2.5 pl-2.5 pr-4 shadow-float">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-pine-900 text-paper-50">
            <Sparkles size={15} strokeWidth={1.9} />
          </span>
          <span className="leading-tight">
            <span className="block text-[12px] font-bold tracking-[-0.01em] text-pine-950">
              Outline complete
            </span>
            <span className="mt-1 block text-[10.5px] font-medium text-ink-muted">
              8 chapters · 42 seconds
            </span>
          </span>
        </div>
      </div>

      <div className="absolute bottom-[1.05em] right-0 z-20 hidden animate-float-delayed xl:block">
        <div className="flex items-center gap-2.5 rounded-2xl border border-pine-950/[0.06] bg-[#FCF9F3] py-2.5 pl-3 pr-4 shadow-float">
          <span className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-clay-100 text-clay-600">
            <FileDown size={15} strokeWidth={1.9} />
          </span>
          <span className="leading-tight">
            <span className="block text-[12px] font-bold tracking-[-0.01em] text-pine-950">
              Export ready
            </span>
            <span className="mt-1 flex items-center gap-1.5 text-[10.5px] font-medium text-ink-muted">
              <span className="h-1 w-1 rounded-full bg-pine-500" />
              PDF · HTML
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}

export default function BrandPanel() {
  return (
    <aside className="relative hidden h-dvh overflow-hidden bg-pine-950 text-paper-100 lg:sticky lg:top-0 lg:flex lg:flex-col">
      {/* Ambient background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -right-44 -top-48 h-[36rem] w-[36rem] rounded-full bg-pine-700/45 blur-[110px]" />
        <div className="absolute -bottom-56 -left-28 h-[32rem] w-[32rem] rounded-full bg-clay-500/[0.13] blur-[120px]" />
        <div className="bg-grain absolute inset-0 opacity-[0.07] mix-blend-soft-light" />
        <div className="absolute inset-y-0 left-10 w-px bg-white/[0.035] xl:left-14" />
        <div className="absolute right-10 top-0 h-24 w-px bg-white/[0.06] xl:right-14" />
      </div>

      <div className="relative z-10 mx-auto flex h-full w-full max-w-[42rem] flex-col px-10 py-9 xl:px-14 xl:py-11">
        <Logo variant="light" className="w-fit" />

        <div className="flex flex-1 flex-col justify-center py-5">
          <div>
            <p className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-clay-200">
              <span aria-hidden="true" className="h-px w-5 bg-clay-300/70" />
              AI e-book studio
            </p>
            <h2 className="mt-4 font-display text-[clamp(2.75rem,4vw,4rem)] leading-[0.96] tracking-[-0.012em] text-paper-50">
              <span className="block">Your ideas,</span>
              <span className="block">
                <span className="italic text-clay-200">beautifully</span> bound.
              </span>
            </h2>
            <p className="mt-5 hidden max-w-[28rem] text-pretty text-[15px] leading-[1.7] text-paper-100/65 [@media(min-height:740px)]:block">
              Bookora turns a single idea into a complete, designed{" "}
              <span className="whitespace-nowrap">e-book</span> — written,
              refined, and ready to download in minutes.
            </p>
          </div>

          <BookShowcase />
        </div>

        <div className="border-t border-white/10 pt-5">
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[12px] font-medium text-paper-100/65">
            {FEATURES.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2 whitespace-nowrap">
                <Icon
                  aria-hidden="true"
                  size={14}
                  strokeWidth={1.8}
                  className="text-clay-200/90"
                />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </aside>
  );
}
