"use client";
import React from "react";

export default function FileInput({ label, onFileChange }) {
  return (
    <div className="mb-3">
      <label className="block text-sm font-medium text-zinc-700">{label}</label>
      <label className="mt-1 flex items-center justify-between gap-4 w-full border border-dashed border-zinc-200 rounded-lg px-4 py-3 bg-white cursor-pointer hover:shadow-sm">
        <div className="text-sm text-zinc-600">Upload PDF (Max 5MB)</div>
        <div className="inline-flex items-center gap-2 bg-indigo-600 text-white px-3 py-1.5 rounded">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 3v12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><path d="M8 7l4-4 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          <span className="text-sm">Browse</span>
        </div>
        <input
          aria-label={label || "file input"}
          type="file"
          accept="application/pdf"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (!file) return onFileChange(null);
            onFileChange(file);
          }}
          className="hidden"
        />
      </label>
    </div>
  );
}


