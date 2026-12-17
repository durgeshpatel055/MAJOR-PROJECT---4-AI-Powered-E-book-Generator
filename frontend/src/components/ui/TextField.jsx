import { useId, useState } from "react";
import { AlertCircle, Eye, EyeOff } from "lucide-react";

const BASE_INPUT =
  "h-[52px] w-full rounded-xl border bg-paper-50 text-[15px] font-medium text-pine-950 outline-none transition-[border-color,box-shadow,background-color] duration-200 placeholder:font-normal placeholder:text-ink-faint/75 disabled:cursor-not-allowed disabled:opacity-60";

const NORMAL_INPUT =
  "border-[#D4C9B8] shadow-[0_1px_2px_rgba(15,35,29,0.03)] hover:border-[#B5A792] focus:border-clay-500 focus:ring-4 focus:ring-clay-500/10";

const ERROR_INPUT =
  "border-danger-500/80 bg-danger-50/40 focus:border-danger-500 focus:ring-4 focus:ring-danger-500/10";

export default function TextField({
  id,
  label,
  labelAccessory,
  type = "text",
  value,
  onChange,
  onBlur,
  placeholder,
  autoComplete,
  inputMode,
  autoCapitalize,
  spellCheck,
  autoFocus,
  disabled,
  icon: Icon,
  error,
  hint,
  inputRef,
  className = "",
  children,
}) {
  const generatedId = useId();
  const fieldId = id || generatedId;
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === "password";
  const resolvedType = isPassword && showPassword ? "text" : type;
  const errorId = `${fieldId}-error`;
  const hintId = `${fieldId}-hint`;

  const describedBy =
    [error ? errorId : null, hint && !error ? hintId : null]
      .filter(Boolean)
      .join(" ") || undefined;

  return (
    <div className={className}>
      <div className="mb-2 flex items-center justify-between gap-3">
        <label
          htmlFor={fieldId}
          className="text-[13px] font-semibold tracking-[-0.005em] text-pine-950"
        >
          {label}
        </label>
        {labelAccessory}
      </div>

      <div className="group relative">
        {Icon ? (
          <Icon
            aria-hidden="true"
            size={17}
            strokeWidth={1.8}
            className={`pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 transition-colors duration-200 ${
              error
                ? "text-danger-500"
                : "text-ink-faint group-focus-within:text-clay-600"
            }`}
          />
        ) : null}

        <input
          ref={inputRef}
          id={fieldId}
          name={fieldId}
          type={resolvedType}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          autoComplete={autoComplete}
          inputMode={inputMode}
          autoCapitalize={autoCapitalize}
          spellCheck={spellCheck}
          autoFocus={autoFocus}
          disabled={disabled}
          aria-invalid={error ? "true" : "false"}
          aria-describedby={describedBy}
          className={`${BASE_INPUT} ${error ? ERROR_INPUT : NORMAL_INPUT} ${
            Icon ? "pl-11" : "pl-4"
          } ${isPassword ? "pr-12" : "pr-4"}`}
        />

        {isPassword ? (
          <button
            type="button"
            onClick={() => setShowPassword((visible) => !visible)}
            disabled={disabled}
            aria-label={showPassword ? "Hide password" : "Show password"}
            aria-pressed={showPassword}
            aria-controls={fieldId}
            title={showPassword ? "Hide password" : "Show password"}
            className="absolute right-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-[9px] text-ink-muted transition-colors duration-200 hover:bg-paper-200/80 hover:text-pine-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay-500/50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {showPassword ? (
              <EyeOff aria-hidden="true" size={18} strokeWidth={1.8} />
            ) : (
              <Eye aria-hidden="true" size={18} strokeWidth={1.8} />
            )}
          </button>
        ) : null}
      </div>

      {children}

      {error ? (
        <p
          id={errorId}
          role="alert"
          className="mt-2 flex items-start gap-1.5 text-[12.5px] font-medium leading-snug text-danger-600"
        >
          <AlertCircle
            aria-hidden="true"
            size={14}
            strokeWidth={2}
            className="mt-px shrink-0"
          />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p
          id={hintId}
          className="mt-2 text-[12.5px] leading-relaxed text-ink-muted"
        >
          {hint}
        </p>
      ) : null}
    </div>
  );
}
