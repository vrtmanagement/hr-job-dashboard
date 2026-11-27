"use client";

export default function RadioCardGroup({ name, value, onChange, options, error }) {
  return (
    <div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
        {options.map((opt) => {
          const selected = value === opt.value;
          return (
            <label
              key={opt.value}
              className={`group relative flex cursor-pointer items-start gap-3 rounded-xl border-2 p-3.5 transition-all duration-200 sm:p-4 ${
                selected
                  ? "border-[#E11D2E] bg-[#FFF1F2]/60 shadow-[0_0_0_3px_rgba(225,29,46,0.08)]"
                  : "border-[#E5E7EB] bg-white hover:border-[#CBD5E1]"
              }`}
            >
              <span
                className={`mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full border-2 transition-all duration-200 ${
                  selected
                    ? "border-[#E11D2E] bg-[#E11D2E]"
                    : "border-[#D1D5DB] bg-white group-hover:border-[#9CA3AF]"
                }`}
              >
                {selected && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
              </span>
              <input
                type="radio"
                name={name}
                value={opt.value}
                checked={selected}
                onChange={() => onChange(opt.value)}
                className="sr-only"
              />
              <div className="min-w-0 flex-1">
                <span className="block text-sm font-medium text-[#111827]">{opt.label}</span>
                {opt.description && (
                  <span className="mt-1 block text-xs leading-relaxed text-[#6B7280]">
                    {opt.description}
                  </span>
                )}
              </div>
            </label>
          );
        })}
      </div>
      {error && (
        <p className="mt-2 flex items-center gap-1.5 text-xs text-[#DC2626]" role="alert">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="shrink-0">
            <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
            <path d="M12 8v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          {error}
        </p>
      )}
    </div>
  );
}
