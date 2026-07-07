"use client";

import React from "react";

export default function Toasts({ toasts }) {
  return (
    <div className="fixed right-5 top-5 z-50 flex max-w-sm flex-col gap-3 sm:right-6 sm:top-6">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`animate-fade-in-up transform rounded-2xl px-4 py-3.5 text-sm text-white shadow-[0_8px_24px_rgba(0,0,0,0.15)] transition duration-200 hover:scale-[1.02] ${
            t.type === "success"
              ? "bg-[#059669]"
              : t.type === "error"
                ? "bg-[#DC2626]"
                : "bg-[#cb1c1e]"
          }`}
        >
          <div className="flex items-start gap-3">
            <div className="shrink-0 pt-0.5">
              {t.type === "success" ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ) : t.type === "error" ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M12 8v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  <path d="M12 16h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M12 8v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              )}
            </div>
            <div className="flex-1 leading-snug">{t.text}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
