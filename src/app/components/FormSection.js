"use client";

export default function FormSection({ step, title, subtitle, children, className = "" }) {
  return (
    <section
      className={`animate-fade-in-up shadow-premium overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white sm:rounded-[20px] ${className}`}
    >
      <div className="flex items-start gap-3 border-b border-[#F3F4F6] bg-[#FAFBFC] px-5 py-3.5 sm:items-center sm:px-6 sm:py-4">
        {step && (
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#cb1c1e] text-sm font-semibold text-white shadow-sm shadow-[#cb1c1e]/20">
            {step}
          </span>
        )}
        <div className="min-w-0 flex-1 pt-0.5 sm:pt-0">
          <h3 className="text-base font-semibold tracking-tight text-[#111827]">{title}</h3>
          {subtitle && (
            <p className="mt-1 text-sm leading-relaxed text-[#6B7280]">{subtitle}</p>
          )}
        </div>
      </div>
      <div className="px-5 py-5 sm:px-6 sm:py-6">{children}</div>
    </section>
  );
}
