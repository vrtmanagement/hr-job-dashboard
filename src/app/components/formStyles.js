export const colors = {
  primary: "#E11D2E",
  primaryHover: "#C01624",
  primaryLight: "#FFF1F2",
  primaryBorder: "#FECACA",
  text: "#111827",
  textSecondary: "#6B7280",
  border: "#E5E7EB",
  bg: "#F8FAFC",
  error: "#DC2626",
};

export const inputBase =
  "peer w-full rounded-xl border bg-white px-4 pt-[1.625rem] pb-2.5 text-sm text-[#111827] shadow-[inset_0_1px_2px_rgba(15,23,42,0.03)] transition-all duration-200 placeholder-transparent focus:outline-none";

export const inputNormal =
  "border-[#E5E7EB] focus:border-[#E11D2E] focus:ring-4 focus:ring-[#E11D2E]/8 hover:border-[#CBD5E1] hover:shadow-[0_1px_3px_rgba(15,23,42,0.05)]";

export const inputError =
  "border-[#FCA5A5] focus:border-[#DC2626] focus:ring-4 focus:ring-[#DC2626]/8";

export function getInputClass(hasError) {
  return `${inputBase} ${hasError ? inputError : inputNormal}`;
}

export const labelBase =
  "pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm text-[#6B7280] transition-all duration-200 peer-focus:top-2.5 peer-focus:translate-y-0 peer-focus:text-xs peer-focus:font-medium peer-focus:text-[#E11D2E] peer-[:not(:placeholder-shown)]:top-2.5 peer-[:not(:placeholder-shown)]:translate-y-0 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:font-medium peer-[:not(:placeholder-shown)]:text-[#111827]";

export const labelFloated =
  "pointer-events-none absolute left-4 top-2.5 translate-y-0 text-xs font-medium text-[#111827] transition-all duration-200 peer-focus:text-[#E11D2E]";

export const errorText = "mt-1.5 flex items-center gap-1.5 text-xs text-[#DC2626]";

export const sectionDivider = "my-5 flex items-center gap-3 lg:hidden";
export const sectionDividerLine = "h-px flex-1 bg-[#E5E7EB]";
export const sectionDividerDot = "h-1.5 w-1.5 rounded-full bg-[#CBD5E1]";
