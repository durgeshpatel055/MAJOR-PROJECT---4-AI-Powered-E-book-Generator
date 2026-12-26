import { getPasswordStrength } from "../../lib/validation";

const TONES = {
  1: { bar: "bg-danger-500", text: "text-danger-600" },
  2: { bar: "bg-[#C58A35]", text: "text-[#8C601D]" },
  3: { bar: "bg-pine-400", text: "text-pine-600" },
  4: { bar: "bg-pine-700", text: "text-pine-800" },
};

export default function PasswordStrength({ password }) {
  const { score, label } = getPasswordStrength(password);

  if (!score) return null;
  

  const tone = TONES[score];

  return (
    <div className="mt-2.5">
      <div className="flex items-center gap-3">
        <div className="grid flex-1 grid-cols-4 gap-1.5" aria-hidden="true">
          {[1, 2, 3, 4].map((step) => (
            <span
              key={step}
              className={`h-1 rounded-full transition-colors duration-300 ${
                step <= score ? tone.bar : "bg-paper-300"
              }`}
            />
          ))}
        </div>
        <span
          className={`w-[3.5rem] text-right text-[10.5px] font-bold uppercase tracking-[0.09em] ${tone.text}`}
        >
          <span className="sr-only">Password strength: </span>
          {label}
        </span>
      </div>
    </div>
  );
}
