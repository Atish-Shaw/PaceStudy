import { Check } from "lucide-react";
import { SUBJECT_COLORS } from "../constants/subjectColors";

export default function ColorPicker({ value, onChange, disabled }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {SUBJECT_COLORS.map((c) => {
        const selected = value?.toLowerCase() === c.toLowerCase();
        return (
          <button
            key={c}
            type="button"
            disabled={disabled}
            onClick={() => onChange(c)}
            aria-label={`Color ${c}`}
            style={{ backgroundColor: c }}
            className={`flex h-6 w-6 items-center justify-center rounded-full border-2 transition disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer ${
              selected
                ? "border-white scale-110"
                : "border-transparent hover:scale-110"
            }`}
          >
            {selected && <Check className="h-3 w-3 text-black/70" />}
          </button>
        );
      })}
    </div>
  );
}