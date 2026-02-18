"use client";
import React from "react";

export default function Toasts({ toasts }) {
  return (
    <div className="fixed top-6 right-6 z-50 flex flex-col gap-3 max-w-xs">
      {toasts.map(t => (
        <div key={t.id} className={`transform transition duration-300 ease-out hover:scale-[1.02] rounded-lg px-4 py-3 text-sm text-white shadow-lg ${t.type === "success" ? "bg-gradient-to-r from-emerald-600 to-emerald-500" : t.type === "error" ? "bg-gradient-to-r from-rose-600 to-rose-500" : "bg-gradient-to-r from-blue-600 to-sky-500"}`}>
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0">
              {t.type === "success" ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              ) : t.type === "error" ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M12 8v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><path d="M12 16h.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M12 2v20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              )}
            </div>
            <div className="flex-1">
              {t.text}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}


