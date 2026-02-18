"use client";
import React from "react";

export default function ShowSuccessModal({ showSuccess }) {
  if (!showSuccess) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl max-w-sm w-full transform transition-all scale-100">
        <div className="flex items-center gap-4">
          <div className="flex-shrink-0">
            <svg width="44" height="44" viewBox="0 0 24 24" fill="none" className="text-green-600"><path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" fill="none"/></svg>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-zinc-900">Application submitted</h3>
            <p className="text-sm text-zinc-600 mt-1">Your application was submitted successfully. We'll review and get back to you soon.</p>
          </div>
        </div>
      </div>
    </div>
  );
}


