"use client";

import React from "react";

export default function ShowSuccessModal({ showSuccess }) {
  if (!showSuccess) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/40 p-4 backdrop-blur-sm animate-fade-in">
      <div
        className="animate-scale-in shadow-premium-lg flex max-h-[90vh] w-full max-w-sm flex-col overflow-y-auto rounded-[20px] border border-[#E5E7EB] bg-white p-7 sm:max-w-md sm:p-10"
        role="dialog"
        aria-labelledby="success-title"
      >
        <div className="relative mx-auto mb-5 flex h-14 w-14 shrink-0 items-center justify-center sm:mb-6 sm:h-16 sm:w-16">
          <div className="animate-success-ring absolute inset-0 rounded-full bg-[#cb1c1e]/20" />
          <div className="animate-success-pop flex h-14 w-14 items-center justify-center rounded-full bg-[#fef2f2] ring-4 ring-[#fecaca] sm:h-16 sm:w-16">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="text-[#cb1c1e] sm:h-8 sm:w-8" aria-hidden="true">
              <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" fill="none" />
            </svg>
          </div>
        </div>
        <h3 id="success-title" className="text-center text-lg font-semibold tracking-tight text-[#111827] sm:text-xl">
          Application Submitted
        </h3>
        <p className="mt-3 text-center text-sm leading-relaxed text-[#6B7280]">
          Thank you for applying to VRT. Our team will review your application and reach out if there&apos;s a match.
        </p>
      </div>
    </div>
  );
}
