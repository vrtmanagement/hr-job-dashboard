export function filterDigits(value) {
  return (value || "").replace(/\D/g, "");
}

export function filterDecimalNumber(value) {
  let v = (value || "").replace(/[^\d.]/g, "");
  const firstDot = v.indexOf(".");
  if (firstDot !== -1) {
    v = v.slice(0, firstDot + 1) + v.slice(firstDot + 1).replace(/\./g, "");
  }
  return v;
}

/** Allows a decimal amount, or "NA" when the candidate has no prior value. */
export function filterDecimalOrNA(value) {
  const v = String(value || "");
  if (/^n$/i.test(v) || /^na$/i.test(v)) return v.toUpperCase();
  return filterDecimalNumber(v);
}

export function filterNameChars(value) {
  return (value || "").replace(/[^A-Za-z\s'.-]/g, "");
}

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(value) {
  return EMAIL_REGEX.test(String(value || "").trim());
}

export const LINKEDIN_REGEX = /^(https?:\/\/)?([\w-]+\.)?linkedin\.com\/.+/i;

export function isValidLinkedIn(value) {
  return LINKEDIN_REGEX.test(String(value || "").trim());
}

export const RESUME_MAX_BYTES = 5 * 1024 * 1024;

export function validateResumeFile(file) {
  if (!file) return "Master Resume (PDF) is required";
  const nameOk = /\.pdf$/i.test(file.name || "");
  const typeOk = !file.type || file.type === "application/pdf";
  if (!nameOk || !typeOk) return "Only PDF files are accepted";
  if (file.size && file.size > RESUME_MAX_BYTES) return "File is too large — max 5 MB";
  return null;
}
