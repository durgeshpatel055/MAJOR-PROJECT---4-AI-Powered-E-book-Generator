import { Link } from "react-router-dom";

function BrandMark({ className = "" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M11 7.2C9.45 6.25 7.5 5.85 5.25 5.85v11.3c2.25 0 4.2.4 5.75 1.35V7.2Z"
        fill="currentColor"
      />
      <path
        d="M13 7.2c1.55-.95 3.5-1.35 5.75-1.35v11.3c-2.25 0-4.2.4-5.75 1.35V7.2Z"
        fill="currentColor"
        opacity="0.62"
      />
      <path
        d="M18.2 1.8l.55 1.45L20.2 3.8l-1.45.55-.55 1.45-.55-1.45-1.45-.55 1.45-.55.55-1.45Z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function Logo({ variant = "dark", to = "/login", className = "" }) {
  const isLight = variant === "light";

  return (
    <Link
      to={to}
      aria-label="Bookora home"
      className={`group inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay-400/70 focus-visible:ring-offset-4 ${
        isLight ? "focus-visible:ring-offset-pine-950" : "focus-visible:ring-offset-paper-100"
      } ${className}`}
    >
      <span
        className={`flex h-9 w-9 items-center justify-center rounded-[11px] shadow-sm transition-transform duration-300 ease-out group-hover:-rotate-3 ${
          isLight
            ? "bg-paper-50 text-pine-950"
            : "bg-pine-900 text-paper-50"
        }`}
      >
        <BrandMark className="h-[21px] w-[21px]" />
      </span>
      <span
        className={`text-[21px] font-extrabold leading-none tracking-[-0.045em] ${
          isLight ? "text-paper-50" : "text-pine-950"
        }`}
      >
        Bookora
        <span className={isLight ? "text-clay-300" : "text-clay-500"}>.</span>
      </span>
    </Link>
  );
}
