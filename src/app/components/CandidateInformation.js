"use client";

import React, { useState } from "react";
import FileInput from "./FileInput";
import { FloatingInput, FloatingSelect } from "./FormFields";
import { filterDigits, filterNameChars, isValidEmail, isValidLinkedIn, validateResumeFile } from "./validation";

const PRESET_ROLE_OPTIONS = [
  { value: "Full-Stack Developer", label: "Full-Stack Developer" },
  { value: "Frontend Developer", label: "Frontend Developer" },
  { value: "Backend Developer", label: "Backend Developer" },
  { value: "Data Scientist", label: "Data Scientist" },
  { value: "Digital Creative Designer", label: "Digital Creative Designer" },
  { value: "B2B Content Marketer", label: "B2B Content Marketer" },
  { value: "Chief of Staff", label: "Chief of Staff" },
];

const OTHER_OPTION = { value: "__other__", label: "Other" };
const PRESET_VALUES = PRESET_ROLE_OPTIONS.map((o) => o.value);

export default function CandidateInformation(props) {
  const {
    fullName, setFullName, fullNameRef,
    email, setEmail, emailRef,
    phone, setPhone, phoneRef,
    targetRole, setTargetRole, targetRoleRef,
    linkedin, setLinkedin, linkedinRef,
    resume, setResume, resumeWrapRef,
    fieldErrors,
    clearFieldError,
    setFieldError,
  } = props;

  const [selectingOther, setSelectingOther] = useState(
    () => Boolean(targetRole && !PRESET_VALUES.includes(targetRole))
  );

  const selectValue = PRESET_VALUES.includes(targetRole)
    ? targetRole
    : selectingOther
      ? OTHER_OPTION.value
      : "";

  const targetRoleOptions = [...PRESET_ROLE_OPTIONS, OTHER_OPTION];

  return (
    <div className="space-y-4 sm:space-y-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
        <FloatingInput
          id="fullName"
          label="Full Name"
          required
          value={fullName}
          onChange={(e) => { setFullName(filterNameChars(e.target.value)); clearFieldError("fullName"); }}
          inputRef={fullNameRef}
          error={fieldErrors.fullName}
        />
        <FloatingSelect
          id="targetRole"
          label="Target Role"
          required
          value={selectValue}
          onChange={(e) => {
            const value = e.target.value;
            if (value === OTHER_OPTION.value) {
              setSelectingOther(true);
              if (PRESET_VALUES.includes(targetRole)) setTargetRole("");
              clearFieldError("targetRole");
              return;
            }
            setSelectingOther(false);
            setTargetRole(value);
            clearFieldError("targetRole");
          }}
          inputRef={targetRoleRef}
          error={selectingOther ? undefined : fieldErrors.targetRole}
          placeholder="Select a role..."
          options={targetRoleOptions}
        />
        {selectingOther && (
          <FloatingInput
            id="targetRoleOther"
            label="Enter your role"
            required
            value={targetRole}
            onChange={(e) => { setTargetRole(e.target.value); clearFieldError("targetRole"); }}
            error={fieldErrors.targetRole}
            className="sm:col-span-2"
          />
        )}
        <FloatingInput
          id="email"
          label="Personal Email"
          required
          type="email"
          value={email}
          onChange={(e) => { setEmail(e.target.value); clearFieldError("email"); }}
          onBlur={() => {
            if (email && !isValidEmail(email)) {
              setFieldError("email", "Enter a valid email address (e.g. name@example.com)");
            }
          }}
          inputRef={emailRef}
          error={fieldErrors.email}
        />
        <FloatingInput
          id="phone"
          label="Personal Phone"
          required
          type="tel"
          inputMode="numeric"
          maxLength={15}
          value={phone}
          onChange={(e) => { setPhone(filterDigits(e.target.value)); clearFieldError("phone"); }}
          onBlur={() => {
            if (phone && (phone.length < 7 || phone.length > 15)) {
              setFieldError("phone", "Enter a valid phone number (7-15 digits)");
            }
          }}
          inputRef={phoneRef}
          error={fieldErrors.phone}
        />
        <FloatingInput
          id="linkedin"
          label="LinkedIn Profile"
          required
          value={linkedin}
          onChange={(e) => { setLinkedin(e.target.value); clearFieldError("linkedin"); }}
          onBlur={() => {
            if (linkedin && !isValidLinkedIn(linkedin)) {
              setFieldError("linkedin", "Enter a valid LinkedIn profile URL");
            }
          }}
          inputRef={linkedinRef}
          error={fieldErrors.linkedin}
          className="sm:col-span-2"
        />
      </div>

      <div>
        <p className="mb-2 text-sm font-medium text-[#111827]">
          Resume (PDF only) <span className="text-[#cb1c1e]">*</span>
        </p>
        <div ref={resumeWrapRef}>
          <FileInput
            onFileChange={(file) => {
              if (!file) { setResume(null); return; }
              const error = validateResumeFile(file);
              if (error) { setFieldError("resume", error); return; }
              setResume(file);
              clearFieldError("resume");
            }}
            selectedFile={resume}
          />
        </div>
        {fieldErrors.resume && (
          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#DC2626]" role="alert">
            {fieldErrors.resume}
          </p>
        )}
      </div>
      
    </div>
  );
}
