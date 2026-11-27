"use client";

import React from "react";
import RadioCardGroup from "./RadioCardGroup";
import { StaticLabel, HelperText } from "./FormFields";

export default function PresenceSection(props) {
  const {
    fresherPresence, setFresherPresence,
    experiencedPresence, setExperiencedPresence,
    fresherWorkHours, setFresherWorkHours,
    experiencedWorkHours, setExperiencedWorkHours,
    fresherPresenceRef, fresherWorkHoursRef,
    fieldErrors,
    setFieldErrors,
    presenceConstraintsText,
    setPresenceConstraintsText,
    workHoursConstraintsText,
    setWorkHoursConstraintsText,
  } = props;

  const presenceValue = fresherPresence || experiencedPresence;
  const workHoursValue = fresherWorkHours || experiencedWorkHours;
  const presenceError = fieldErrors.fresherPresence || fieldErrors.experiencedPresence;
  const presenceDetailsError = fieldErrors.fresherPresenceDetails || fieldErrors.experiencedPresenceDetails;
  const workHoursError = fieldErrors.fresherWorkHours || fieldErrors.experiencedWorkHours;
  const workHoursDetailsError = fieldErrors.fresherWorkHoursDetails || fieldErrors.experiencedWorkHoursDetails;

  const clearError = (key) => {
    setFieldErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const setPresence = (val) => {
    setFresherPresence(val);
    setExperiencedPresence(val);
    clearError("fresherPresence");
    clearError("experiencedPresence");
    if (val !== "constraints") {
      setPresenceConstraintsText("");
      clearError("fresherPresenceDetails");
      clearError("experiencedPresenceDetails");
    }
  };

  const setWorkHours = (val) => {
    setFresherWorkHours(val);
    setExperiencedWorkHours(val);
    clearError("fresherWorkHours");
    clearError("experiencedWorkHours");
    if (val !== "constraints") {
      setWorkHoursConstraintsText("");
      clearError("fresherWorkHoursDetails");
      clearError("experiencedWorkHoursDetails");
    }
  };

  return (
    <div className="space-y-6">
      <div ref={fresherPresenceRef} className="rounded-2xl border border-[#E5E7EB] bg-white p-4 sm:p-5">
        <StaticLabel required>Office Presence</StaticLabel>
        <HelperText>
          Santhosh Nagar, Hyderabad — comfortable working from this location?
        </HelperText>
        <RadioCardGroup
          name="presence"
          value={presenceValue}
          onChange={setPresence}
          error={presenceError}
          options={[
            { value: "ready", label: "Yes, I'm comfortable", description: "I can work from the Hyderabad office" },
            { value: "constraints", label: "I have constraints", description: "Location or commute may be a concern" },
          ]}
        />

        {presenceValue === "constraints" && (
          <div className="mt-4 rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-3.5">
            <label className="mb-2 block text-sm font-medium text-[#111827]">
              Tell us about your constraints <span className="text-[#DC2626]">*</span>
            </label>
            <textarea
              value={presenceConstraintsText}
              onChange={(e) => {
                setPresenceConstraintsText(e.target.value);
                clearError("fresherPresenceDetails");
                clearError("experiencedPresenceDetails");
              }}
              maxLength={250}
              rows={4}
              placeholder="Describe your location or commute constraints in up to 250 characters"
              className={`w-full rounded-xl border px-3 py-2.5 text-sm text-[#111827] outline-none transition focus:ring-2 focus:ring-[#FECACA] ${presenceDetailsError ? "border-[#DC2626]" : "border-[#D1D5DB] focus:border-[#E11D2E]"}`}
            />
            <div className="mt-2 flex items-center justify-between text-xs text-[#6B7280]">
              <span>Maximum 250 characters</span>
              <span className={presenceConstraintsText.length > 250 ? "text-[#DC2626]" : "text-[#6B7280]"}>
                {presenceConstraintsText.length}/250
              </span>
            </div>
            {presenceDetailsError && <p className="mt-2 text-xs text-[#DC2626]">{presenceDetailsError}</p>}
          </div>
        )}
      </div>

      <div ref={fresherWorkHoursRef} className="rounded-2xl border border-[#E5E7EB] bg-white p-4 sm:p-5">
        <StaticLabel required>Work Schedule</StaticLabel>
        <HelperText>
          6 days/week · 1 PM – 10 PM — comfortable with this schedule?
        </HelperText>
        <RadioCardGroup
          name="workHours"
          value={workHoursValue}
          onChange={setWorkHours}
          error={workHoursError}
          options={[
            { value: "aligned", label: "Yes, I'm comfortable", description: "The schedule works for me" },
            { value: "constraints", label: "I have constraints", description: "Timing or days may be a concern" },
          ]}
        />

        {workHoursValue === "constraints" && (
          <div className="mt-4 rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-3.5">
            <label className="mb-2 block text-sm font-medium text-[#111827]">
              Tell us about your schedule constraints <span className="text-[#DC2626]">*</span>
            </label>
            <textarea
              value={workHoursConstraintsText}
              onChange={(e) => {
                setWorkHoursConstraintsText(e.target.value);
                clearError("fresherWorkHoursDetails");
                clearError("experiencedWorkHoursDetails");
              }}
              maxLength={250}
              rows={4}
              placeholder="Describe your timing or day constraints in up to 250 characters"
              className={`w-full rounded-xl border px-3 py-2.5 text-sm text-[#111827] outline-none transition focus:ring-2 focus:ring-[#FECACA] ${workHoursDetailsError ? "border-[#DC2626]" : "border-[#D1D5DB] focus:border-[#E11D2E]"}`}
            />
            <div className="mt-2 flex items-center justify-between text-xs text-[#6B7280]">
              <span>Maximum 250 characters</span>
              <span className={workHoursConstraintsText.length > 250 ? "text-[#DC2626]" : "text-[#6B7280]"}>
                {workHoursConstraintsText.length}/250
              </span>
            </div>
            {workHoursDetailsError && <p className="mt-2 text-xs text-[#DC2626]">{workHoursDetailsError}</p>}
          </div>
        )}
      </div>
    </div>
  );
}
