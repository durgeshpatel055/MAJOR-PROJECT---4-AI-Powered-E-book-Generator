export default function AuthIntro({ eyebrow, title, description }) {
  return (
    <div>
      <p className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-clay-600">
        <span aria-hidden="true" className="h-px w-5 bg-clay-400" />
        {eyebrow}
      </p>
      <h1 className="mt-4 text-balance font-display text-[clamp(2.35rem,5.4vw,3.05rem)] leading-[1.02] tracking-[-0.015em] text-pine-950">
        {title}
        
      </h1>
      <p className="mt-4 max-w-[26rem] text-pretty text-[14.5px] leading-[1.7] text-ink-muted">
        {description}
      </p>
    </div>
  );
}
