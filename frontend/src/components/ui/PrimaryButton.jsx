import { LoaderCircle } from "lucide-react";

export default function PrimaryButton({
  children,
  icon: Icon,
  loading = false,
  loadingText = "Please wait…",
  className = "",
  disabled,
  ...props
}) {
  return (
    <button
      {...props}
      disabled={loading || disabled}
      aria-busy={loading || undefined}
      className={`group inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-pine-900 px-5 text-[14px] font-bold tracking-[-0.005em] text-paper-50 shadow-btn transition-all duration-200 hover:bg-pine-800 hover:shadow-btn-hover focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-clay-500/40 focus-visible:ring-offset-2 focus-visible:ring-offset-paper-100 active:scale-[0.992] disabled:cursor-wait disabled:opacity-80 ${className}`}
    >
      {loading ? (
        <>
          <LoaderCircle
            aria-hidden="true"
            size={17}
            strokeWidth={2.2}
            className="animate-spin"
          />
          {loadingText}
        </>
      ) : (
        <>
          {children}
          {Icon ? (
            <Icon
              aria-hidden="true"
              size={17}
              strokeWidth={2.1}
              className="transition-transform duration-200 ease-out group-hover:translate-x-0.5"
            />
          ) : null}
        </>
      )}
    </button>
  );
}
