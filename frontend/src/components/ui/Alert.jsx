import { CheckCircle2, Info } from "lucide-react";

const TONES = {
  success: {
    wrapper: "border-pine-200 bg-pine-50 text-pine-800",
    icon: "text-pine-600",
    Icon: CheckCircle2,
  },
  info: {
    wrapper: "border-paper-300 bg-paper-50 text-ink-soft",
    icon: "text-clay-600",
    Icon: Info,
  },
};

export default function Alert({ tone = "info", children }) {
  const { wrapper, icon, Icon } = TONES[tone] ?? TONES.info;

  return (
    <div
      role="status"
      className={`flex animate-fade-in items-start gap-2.5 rounded-xl border px-3.5 py-3 text-[13px] font-medium leading-[1.55] ${wrapper}`}
    >
      <Icon
        aria-hidden="true"
        size={17}
        strokeWidth={2}
        className={`mt-0.5 shrink-0 ${icon}`}
      />
      <p>{children}</p>
    </div>
  );
}
