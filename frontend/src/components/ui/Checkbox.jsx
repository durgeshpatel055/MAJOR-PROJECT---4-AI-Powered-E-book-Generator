import { Check } from "lucide-react";

export default function Checkbox({ id, checked, onChange, children }) {
  
  return (
    <label
      htmlFor={id}
      className="group inline-flex cursor-pointer select-none items-center gap-2.5 py-1 text-[13px] font-medium text-ink-soft"
    >
      <span className="relative flex h-[18px] w-[18px] items-center justify-center">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={onChange}
          className="peer sr-only"
        />
        <span
          aria-hidden="true"
          className={`flex h-[18px] w-[18px] items-center justify-center rounded-[5px] border transition-all duration-200 peer-focus-visible:ring-2 peer-focus-visible:ring-clay-500/60 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-paper-100 ${
            checked
              ? "border-pine-900 bg-pine-900 text-paper-50"
              : "border-[#C4B7A3] bg-paper-50 text-transparent group-hover:border-pine-700"
          }`}
        >
          <Check
            size={12}
            strokeWidth={3}
            className={`transition-transform duration-200 ${
              checked ? "scale-100" : "scale-50"
            }`}
          />
        </span>
      </span>
      <span>{children}</span>
    </label>
  );
}
