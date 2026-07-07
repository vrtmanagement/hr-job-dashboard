"use client";

import React, { useState, useRef, useEffect } from "react";

export default function FileInput({ onFileChange, selectedFile }) {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (selectedFile?.name) {
      setUploadProgress(0);
      const t = setTimeout(() => setUploadProgress(100), 50);
      const t2 = setTimeout(() => setUploadProgress(null), 1200);
      return () => { clearTimeout(t); clearTimeout(t2); };
    }
    setUploadProgress(null);
  }, [selectedFile]);

  function handleFile(file) {
    if (!file) return onFileChange(null);
    onFileChange(file);
  }

  function onDrop(e) {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  }

  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={onDrop}
      className={`group relative overflow-hidden rounded-xl border-2 border-dashed transition-all duration-300 ${
        isDragging
          ? "upload-zone-drag border-[#cb1c1e] bg-[#fef2f2] shadow-lg shadow-[#cb1c1e]/10"
          : selectedFile?.name
            ? "border-[#cb1c1e]/40 bg-[#fef2f2]/50 hover:border-[#cb1c1e]/60"
            : "border-[#E5E7EB] bg-[#F8FAFC] hover:border-[#cb1c1e]/40 hover:bg-[#fef2f2]/30"
      }`}
    >
      <label className="flex cursor-pointer items-center gap-3 px-4 py-3.5 sm:gap-4 sm:px-5 sm:py-4">
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-all duration-300 sm:h-11 sm:w-11 ${
            selectedFile?.name
              ? "bg-[#cb1c1e] text-white shadow-md shadow-[#cb1c1e]/25"
              : "bg-white text-[#cb1c1e] shadow-sm ring-1 ring-[#E5E7EB] group-hover:bg-[#cb1c1e] group-hover:text-white group-hover:shadow-md group-hover:shadow-[#cb1c1e]/20"
          }`}
        >
          {selectedFile?.name ? (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
            </svg>
          ) : (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 16V4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M8 8l4-4 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M4 20h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          )}
        </div>

        <div className="min-w-0 flex-1">
          {selectedFile?.name ? (
            <>
              <p className="truncate text-sm font-semibold text-[#111827]">{selectedFile.name}</p>
              <p className="mt-0.5 text-xs text-[#cb1c1e]">Click or drop to replace</p>
            </>
          ) : (
            <>
              <p className="text-sm font-semibold text-[#111827]">Drag &amp; drop resume</p>
              <p className="mt-0.5 text-xs text-[#6B7280]">PDF only · Max 5 MB</p>
            </>
          )}
        </div>

        <span className="shrink-0 cursor-pointer rounded-lg bg-[#cb1c1e] px-3.5 py-2 text-xs font-semibold text-white transition-all duration-200 group-hover:bg-[#a81618] sm:px-4">
          Browse
        </span>

        <input
          ref={inputRef}
          aria-label="Upload resume PDF"
          type="file"
          accept="application/pdf,.pdf"
          onChange={(e) => handleFile(e.target.files?.[0] ?? null)}
          className="hidden"
        />
      </label>

      {uploadProgress !== null && (
        <div className="px-6 pb-4">
          <div className="h-1 overflow-hidden rounded-full bg-[#E5E7EB]">
            <div
              className="upload-progress-bar h-full rounded-full bg-[#cb1c1e]"
              style={{ width: `${uploadProgress}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
