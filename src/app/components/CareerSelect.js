"use client";
import React from "react";

export default function CareerSelect({ type, setType }) {
  return (
    <>
      {!type && (
        <div className="mb-6 p-4 bg-gradient-to-r from-white to-zinc-50 rounded-2xl border border-zinc-100 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            <div className="md:col-span-4">
              <label className="block text-sm font-medium text-zinc-700 mb-1">Career Path</label>
              <p className="text-xs text-zinc-500">Choose the path that best describes your experience level.</p>
            </div>
            <div className="md:col-span-8">
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full border border-zinc-200 px-4 py-3 rounded-lg bg-white"
              >
                <option value="">Tap to select...</option>
                <option value="fresher">Fresher / Intern</option>
                <option value="experienced">Experienced Professional</option>
              </select>
            </div>
          </div>
        </div>
      )}
    </>
  );
}


