"use client";

import { useState, useRef, useEffect } from "react";
import Toasts from "./components/Toasts";
import ShowSuccessModal from "./components/ShowSuccessModal";
import CandidateInformation from "./components/CandidateInformation";
import PresenceSection from "./components/PresenceSection";
import FormSection from "./components/FormSection";
import RadioCardGroup from "./components/RadioCardGroup";
import PageBackground from "./components/PageBackground";
import FormStepIndicator, { getWizardSteps, getStepIndexForField } from "./components/FormStepIndicator";
import { FloatingInput, FloatingTextarea, HelperText } from "./components/FormFields";
import { sectionDivider, sectionDividerLine, sectionDividerDot } from "./components/formStyles";
import { filterDigits, filterDecimalNumber, filterDecimalOrNA, isValidEmail, isValidLinkedIn } from "./components/validation";

const ERROR_ORDER = [
  "formType",
  "reportingManager", "reportingManagerDirectPhone", "reportingManagerTitle", "reportingManagerWorkEmail",
  "hrDept", "hrDeptPhone", "hrDeptTitle", "hrDeptEmail",
  "fullName", "email", "phone", "targetRole", "expectedStipend",
  "currentCTC", "expectedCTC", "totalCareerExp", "linkedin", "resume",
  "experiencedPresence", "experiencedWorkHours", "fresherPresence", "fresherWorkHours",
  "experiencedPresenceDetails", "experiencedWorkHoursDetails", "fresherPresenceDetails", "fresherWorkHoursDetails",
];

export default function Home() {
  const [showForm, setShowForm] = useState(false);
  const [type, setType] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [showSuccess, setShowSuccess] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const mainRef = useRef(null);

  function showToast(text, toastType = "info", timeout = 4000) {
    const id = Date.now() + Math.random().toString(36).slice(2, 8);
    setToasts((t) => [...t, { id, text, type: toastType }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), timeout);
  }

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [targetRole, setTargetRole] = useState("");
  const [linkedin, setLinkedin] = useState("");
  const [experienceDomain, setExperienceDomain] = useState("");
  const [fresherResume, setFresherResume] = useState(null);
  const [experiencedResume, setExperiencedResume] = useState(null);
  const resume = type === "experienced" ? experiencedResume : fresherResume;
  const setResume = type === "experienced" ? setExperiencedResume : setFresherResume;
  const [attachments, setAttachments] = useState(null);

  const fullNameRef = useRef(null);
  const emailRef = useRef(null);
  const phoneRef = useRef(null);
  const targetRoleRef = useRef(null);
  const linkedinRef = useRef(null);
  const resumeWrapRef = useRef(null);
  const fresherPresenceRef = useRef(null);
  const fresherWorkHoursRef = useRef(null);
  const experiencedPresenceRef = useRef(null);
  const experiencedWorkHoursRef = useRef(null);
  const reportingManagerNameRef = useRef(null);
  const reportingManagerTitleRef = useRef(null);
  const reportingManagerPhoneRef = useRef(null);
  const reportingManagerEmailRef = useRef(null);
  const hrNameRef = useRef(null);
  const hrTitleRef = useRef(null);
  const hrPhoneRef = useRef(null);
  const hrEmailRef = useRef(null);
  const currentCTCRef = useRef(null);
  const expectedCTCRef = useRef(null);
  const expectedStipendRef = useRef(null);
  const totalCareerExpRef = useRef(null);
  const experienceDomainRef = useRef(null);
  const formTypeRef = useRef(null);

  const [appLegalName, setAppLegalName] = useState("");
  const [previousStipend, setPreviousStipend] = useState("");
  const [expectedStipend, setExpectedStipend] = useState("");
  const [pastInternTenure, setPastInternTenure] = useState("");
  const [highlight, setHighlight] = useState("");
  const [fresherPresence, setFresherPresence] = useState("");
  const [fresherWorkHours, setFresherWorkHours] = useState("");
  const [presenceConstraintsText, setPresenceConstraintsText] = useState("");
  const [workHoursConstraintsText, setWorkHoursConstraintsText] = useState("");

  const [currentCTC, setCurrentCTC] = useState("");
  const [expectedCTC, setExpectedCTC] = useState("");
  const [totalCareerExp, setTotalCareerExp] = useState("");
  const [githubLinks, setGithubLinks] = useState("");
  const [experiencedPresence, setExperiencedPresence] = useState("");
  const [experiencedWorkHours, setExperiencedWorkHours] = useState("");
  const [reportingManager, setReportingManager] = useState({
    managerName: "", title: "", directPhone: "", workEmail: "",
  });
  const [hrDept, setHrDept] = useState({
    hrName: "", hrTitle: "", hrPhone: "", hrEmail: "",
  });

  const refMap = {
    formType: formTypeRef,
    reportingManager: reportingManagerNameRef,
    reportingManagerTitle: reportingManagerTitleRef,
    reportingManagerDirectPhone: reportingManagerPhoneRef,
    reportingManagerWorkEmail: reportingManagerEmailRef,
    hrDept: hrNameRef,
    hrDeptTitle: hrTitleRef,
    hrDeptPhone: hrPhoneRef,
    hrDeptEmail: hrEmailRef,
    fullName: fullNameRef,
    email: emailRef,
    phone: phoneRef,
    targetRole: targetRoleRef,
    currentCTC: currentCTCRef,
    expectedCTC: expectedCTCRef,
    expectedStipend: expectedStipendRef,
    totalCareerExp: totalCareerExpRef,
    linkedin: linkedinRef,
    resume: resumeWrapRef,
    experiencedPresence: experiencedPresenceRef,
    experiencedWorkHours: experiencedWorkHoursRef,
    fresherPresence: fresherPresenceRef,
    fresherWorkHours: fresherWorkHoursRef,
    experiencedPresenceDetails: experiencedPresenceRef,
    experiencedWorkHoursDetails: experiencedWorkHoursRef,
    fresherPresenceDetails: fresherPresenceRef,
    fresherWorkHoursDetails: fresherWorkHoursRef,
  };

  const resetState = () => {
    setFullName(""); setEmail(""); setPhone(""); setTargetRole("");
    setLinkedin(""); setFresherResume(null); setExperiencedResume(null); setAttachments(null);
    setAppLegalName(""); setPreviousStipend(""); setExpectedStipend("");
    setPastInternTenure(""); setHighlight("");
    setCurrentCTC(""); setExpectedCTC(""); setTotalCareerExp("");
    setGithubLinks(""); setExperienceDomain("");
    setReportingManager({ managerName: "", title: "", directPhone: "", workEmail: "" });
    setHrDept({ hrName: "", hrTitle: "", hrPhone: "", hrEmail: "" });
    setFresherPresence(""); setFresherWorkHours("");
    setExperiencedPresence(""); setExperiencedWorkHours("");
    setPresenceConstraintsText(""); setWorkHoursConstraintsText("");
    setFieldErrors({}); setShowSuccess(false); setType(""); setCurrentStep(0);
  };

  function clearFieldError(key) {
    setFieldErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  }

  function setFieldError(key, msg) {
    setFieldErrors((prev) => ({ ...prev, [key]: msg }));
  }

  function scrollToFirstError(errs) {
    for (const key of ERROR_ORDER) {
      if (errs[key]) {
        const r = refMap[key];
        if (r?.current) {
          try { r.current.scrollIntoView({ behavior: "smooth", block: "center" }); } catch {}
          try { r.current.focus?.(); } catch {}
        }
        break;
      }
    }
  }

  function validateAvailabilityFields() {
    const errs = {};
    const presenceKey = type === "experienced" ? "experiencedPresence" : "fresherPresence";
    const workKey = type === "experienced" ? "experiencedWorkHours" : "fresherWorkHours";
    const presenceDetailsKey = type === "experienced" ? "experiencedPresenceDetails" : "fresherPresenceDetails";
    const workDetailsKey = type === "experienced" ? "experiencedWorkHoursDetails" : "fresherWorkHoursDetails";
    const presenceValue = type === "experienced" ? experiencedPresence : fresherPresence;
    const workHoursValue = type === "experienced" ? experiencedWorkHours : fresherWorkHours;

    if (!presenceValue) {
      errs[presenceKey] = "Office presence selection is required";
    } else if (presenceValue === "constraints") {
      if (!presenceConstraintsText.trim()) {
        errs[presenceDetailsKey] = "Please describe your constraints";
      } else if (presenceConstraintsText.trim().length > 250) {
        errs[presenceDetailsKey] = "Maximum 250 characters allowed";
      }
    }

    if (!workHoursValue) {
      errs[workKey] = "Work hours selection is required";
    } else if (workHoursValue === "constraints") {
      if (!workHoursConstraintsText.trim()) {
        errs[workDetailsKey] = "Please describe your constraints";
      } else if (workHoursConstraintsText.trim().length > 250) {
        errs[workDetailsKey] = "Maximum 250 characters allowed";
      }
    }

    return errs;
  }

  function validateStep(stepId) {
    const errs = {};

    if (stepId === "experience") {
      if (!type || !["fresher", "experienced"].includes(type)) {
        errs.formType = "Please select your experience level";
      }
    }

    if (stepId === "personal") {
      if (!fullName.trim()) errs.fullName = "Full Name is required";
      else if (!/^[A-Za-z]/.test(fullName.trim())) errs.fullName = "Name must start with a letter";
      if (!email.trim()) errs.email = "Email is required";
      else if (!isValidEmail(email)) errs.email = "Enter a valid email address (e.g. name@example.com)";
      const digits = phone.replace(/\D/g, "");
      if (!phone.trim()) errs.phone = "Phone is required";
      else if (digits.length < 7 || digits.length > 15) errs.phone = "Enter a valid phone number (7-15 digits)";
      if (!targetRole.trim()) errs.targetRole = "Target Role is required";
      if (!linkedin?.trim()) errs.linkedin = "LinkedIn Link is required";
      else if (!isValidLinkedIn(linkedin)) errs.linkedin = "Enter a valid LinkedIn profile URL";
      if (!resume?.name) errs.resume = "Master Resume (PDF) is required";
    }

    if (stepId === "details") {
      if (!expectedStipend?.trim()) errs.expectedStipend = "Expected Stipend is required";
    }

    if (stepId === "professional") {
      if (!totalCareerExp?.trim()) errs.totalCareerExp = "Total Career Experience is required";
      if (!currentCTC?.trim()) errs.currentCTC = "Current CTC is required";
      if (!expectedCTC?.trim()) errs.expectedCTC = "Expected CTC is required";
    }

    if (stepId === "references") {
      if (!reportingManager.managerName.trim()) errs.reportingManager = "Reporting Manager Name is required";
      if (!reportingManager.directPhone?.trim()) errs.reportingManagerDirectPhone = "Reporting Manager Direct Phone is required";
      else if (reportingManager.directPhone.trim().length < 7) errs.reportingManagerDirectPhone = "Enter a valid phone number";
      if (!reportingManager.title?.trim()) errs.reportingManagerTitle = "Reporting Manager Title is required";
      if (!reportingManager.workEmail?.trim()) errs.reportingManagerWorkEmail = "Reporting Manager Work Email is required";
      else if (!isValidEmail(reportingManager.workEmail)) errs.reportingManagerWorkEmail = "Enter a valid work email";
      if (!hrDept.hrName.trim()) errs.hrDept = "HR Lead Name is required";
      if (!hrDept.hrPhone?.trim()) errs.hrDeptPhone = "HR Dept Phone is required";
      else if (hrDept.hrPhone.trim().length < 7) errs.hrDeptPhone = "Enter a valid phone number";
      if (!hrDept.hrTitle?.trim()) errs.hrDeptTitle = "HR Dept Title is required";
      if (!hrDept.hrEmail?.trim()) errs.hrDeptEmail = "HR Dept Email is required";
      else if (!isValidEmail(hrDept.hrEmail)) errs.hrDeptEmail = "Enter a valid HR email";
    }

    if (stepId === "availability") {
      Object.assign(errs, validateAvailabilityFields());
    }

    setFieldErrors(errs);
    return errs;
  }

  function validateLocal() {
    const errs = {};

    if (!type || !["fresher", "experienced"].includes(type)) {
      errs.formType = "Please select your experience level";
    }
    if (!fullName.trim()) errs.fullName = "Full Name is required";
    else if (!/^[A-Za-z]/.test(fullName.trim())) errs.fullName = "Name must start with a letter";
    if (!email.trim()) errs.email = "Email is required";
    else if (!isValidEmail(email)) errs.email = "Enter a valid email address (e.g. name@example.com)";

    const digits = phone.replace(/\D/g, "");
    if (!phone.trim()) errs.phone = "Phone is required";
    else if (digits.length < 7 || digits.length > 15) errs.phone = "Enter a valid phone number (7-15 digits)";

    if (!targetRole.trim()) errs.targetRole = "Target Role is required";

    if (type === "fresher") {
      if (!expectedStipend?.trim()) errs.expectedStipend = "Expected Stipend is required";
    }

    if (type === "experienced") {
      if (!reportingManager.managerName.trim()) errs.reportingManager = "Reporting Manager Name is required";
      if (!reportingManager.directPhone?.trim()) errs.reportingManagerDirectPhone = "Reporting Manager Direct Phone is required";
      else if (reportingManager.directPhone.trim().length < 7) errs.reportingManagerDirectPhone = "Enter a valid phone number";
      if (!reportingManager.title?.trim()) errs.reportingManagerTitle = "Reporting Manager Title is required";
      if (!reportingManager.workEmail?.trim()) errs.reportingManagerWorkEmail = "Reporting Manager Work Email is required";
      else if (!isValidEmail(reportingManager.workEmail)) errs.reportingManagerWorkEmail = "Enter a valid work email";
      if (!hrDept.hrName.trim()) errs.hrDept = "HR Lead Name is required";
      if (!hrDept.hrPhone?.trim()) errs.hrDeptPhone = "HR Dept Phone is required";
      else if (hrDept.hrPhone.trim().length < 7) errs.hrDeptPhone = "Enter a valid phone number";
      if (!hrDept.hrTitle?.trim()) errs.hrDeptTitle = "HR Dept Title is required";
      if (!hrDept.hrEmail?.trim()) errs.hrDeptEmail = "HR Dept Email is required";
      else if (!isValidEmail(hrDept.hrEmail)) errs.hrDeptEmail = "Enter a valid HR email";
      if (!totalCareerExp?.trim()) errs.totalCareerExp = "Total Career Experience is required";
      if (!currentCTC?.trim()) errs.currentCTC = "Current CTC is required";
      if (!expectedCTC?.trim()) errs.expectedCTC = "Expected CTC is required";
    }

    Object.assign(errs, validateAvailabilityFields());
    if (!linkedin?.trim()) errs.linkedin = "LinkedIn Link is required";
    else if (!isValidLinkedIn(linkedin)) errs.linkedin = "Enter a valid LinkedIn profile URL";
    if (!resume?.name) errs.resume = "Master Resume (PDF) is required";

    setFieldErrors(errs);
    return errs;
  }

  useEffect(() => {
    if (Object.keys(fieldErrors).length) scrollToFirstError(fieldErrors);
  }, [fieldErrors]);

  useEffect(() => {
    const steps = getWizardSteps(type);
    setCurrentStep((s) => Math.min(s, Math.max(steps.length - 1, 0)));
  }, [type]);

  function goToStep(step) {
    setCurrentStep(step);
    mainRef.current?.scrollTo({ top: 0 });
  }

  function handleNext(e) {
    e.preventDefault();
    setMessage("");
    const steps = getWizardSteps(type);
    const step = steps[currentStep];
    if (!step) return;

    const errs = validateStep(step.id);
    if (Object.keys(errs).length) {
      scrollToFirstError(errs);
      showToast("Please fix the highlighted fields", "error");
      return;
    }

    setFieldErrors({});
    if (currentStep < steps.length - 1) {
      goToStep(currentStep + 1);
    }
  }

  function handlePrevious() {
    setMessage("");
    setFieldErrors({});
    if (currentStep > 0) goToStep(currentStep - 1);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");
    setFieldErrors({});

    const errs = validateLocal();
    if (Object.keys(errs).length) {
      const firstKey = ERROR_ORDER.find((k) => errs[k]) || Object.keys(errs)[0];
      setCurrentStep(getStepIndexForField(firstKey, type));
      scrollToFirstError(errs);
      showToast("Please fix the highlighted fields", "error");
      return;
    }
    setLoading(true);

    try {
      const form = new FormData();
      form.append("formType", type);
      form.append("fullName", fullName);
      form.append("email", email);
      form.append("phone", phone);
      form.append("targetRole", targetRole);
      form.append("linkedin", linkedin);
      form.append("experienceDomain", experienceDomain);
      form.append("submittedAt", new Date().toISOString());

      if (type === "fresher") {
        form.append("applicantLegalName", appLegalName);
        form.append("previousStipend", previousStipend);
        form.append("expectedStipend", expectedStipend);
        form.append("pastInternTenure", pastInternTenure);
        form.append("highlight", highlight);
        form.append("fresherPresence", fresherPresence);
        form.append("fresherWorkHours", fresherWorkHours);
      } else if (type === "experienced") {
        form.append("currentCTC", currentCTC);
        form.append("expectedCTC", expectedCTC);
        form.append("totalCareerExp", totalCareerExp);
        form.append("githubLinks", githubLinks);
        form.append("experiencedPresence", experiencedPresence);
        form.append("experiencedWorkHours", experiencedWorkHours);
        form.append("referenceCheck", JSON.stringify({ reportingManager, hrDept }));
      }

      form.append("presenceConstraintsText", presenceConstraintsText);
      form.append("workHoursConstraintsText", workHoursConstraintsText);

      if (resume) form.append("resume", resume);
      if (attachments) form.append("attachments", attachments);

      const res = await fetch("/api/submit", { method: "POST", body: form });
      const json = await res.json();

      if (!res.ok) {
        if (json?.fieldErrors) {
          setFieldErrors(json.fieldErrors);
          const firstKey = ERROR_ORDER.find((k) => json.fieldErrors[k]) || Object.keys(json.fieldErrors)[0];
          setCurrentStep(getStepIndexForField(firstKey, type));
          setMessage("Please fix the highlighted fields.");
          showToast("Please fix the highlighted fields", "error");
          return;
        }
        throw new Error(json?.error || "Submission failed");
      }

      setShowSuccess(true);
      showToast("Application submitted successfully", "success");
      setTimeout(() => {
        setShowSuccess(false);
        resetState();
        setShowForm(false);
      }, 3000);
    } catch (err) {
      setMessage("Error: " + (err.message || err));
      showToast("Submission failed: " + (err.message || ""), "error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className={`relative ${showForm ? "flex h-[100dvh] flex-col overflow-hidden" : "flex min-h-screen flex-col"}`}>
      <PageBackground variant={showForm ? "form" : "home"} />

      {/* Header — VRT left, VEGA right */}
      <header className={`relative z-40 shrink-0 ${showForm ? "border-b border-[#E5E7EB]/90 bg-white" : "bg-transparent"}`}>
        <div className={`mx-auto flex w-full max-w-5xl items-center justify-between gap-3 ${showForm ? "px-4 py-2.5 sm:px-8 sm:py-3" : "px-6 py-5 sm:px-8 sm:py-6"}`}>
          <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
            {showForm && (
              <button
                type="button"
                onClick={() => { resetState(); setShowForm(false); }}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-2.5 py-1.5 text-sm font-medium text-[#6B7280] transition-all duration-200 hover:border-[#FECACA] hover:bg-[#FFF1F2] hover:text-[#E11D2E] sm:px-3 sm:py-2"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M19 12H5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  <path d="M12 19l-7-7 7-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="hidden sm:inline">Back</span>
              </button>
            )}
            <img
              src="/vrt-logo.png"
              alt="VRT Management Group"
              className={`w-auto object-contain ${showForm ? "h-9 sm:h-11" : "h-11 sm:h-14"}`}
            />
          </div>
          <div className="flex items-center gap-3">
            {showForm && (
              <span className="hidden shrink-0 items-center gap-1.5 rounded-full border border-[#FECACA] bg-[#FFF1F2] px-3 py-1 text-xs font-medium text-[#E11D2E] sm:inline-flex">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#E11D2E]" />
                In progress
              </span>
            )}
            <img
              src="/vega-logo.png"
              alt="VEGA — Visionary Entrepreneurs Growth Accelerator"
              className={`w-auto object-contain ${showForm ? "h-8 sm:h-10" : "h-10 sm:h-12"}`}
            />
          </div>
        </div>
      </header>

      <main ref={mainRef} className={`relative mx-auto w-full ${showForm ? "flex min-h-0 flex-1 flex-col overflow-y-auto" : "flex flex-1 flex-col"}`}>
        {!showForm ? (
          /* Welcome — classic, dynamic careers landing */
          <>
            <section className="relative flex flex-1 flex-col items-center justify-center px-6 pb-16 pt-10 text-center sm:px-10 sm:pb-20 sm:pt-14">
              <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center">
                <span className="animate-hero-rise hero-delay-1 inline-flex items-center gap-2.5 rounded-full border border-[#E5E7EB] bg-white/90 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#475569] backdrop-blur-sm sm:text-xs">
                  <span className="animate-soft-pulse h-1.5 w-1.5 rounded-full bg-[#D31D24]" />
                  Now Hiring · Hyderabad
                </span>

                <h1 className="animate-hero-rise hero-delay-2 mt-8 text-[2.1rem] font-bold tracking-[-0.03em] text-[#0B1B32] sm:mt-10 sm:text-5xl sm:leading-[1.08] lg:text-[3.25rem]">
                  Build Your Career with{" "}
                  <span className="text-[#D31D24]">VRT</span>
                </h1>

                <p className="animate-hero-rise hero-delay-3 mt-5 max-w-2xl text-[15px] leading-relaxed text-[#475569] sm:mt-6 sm:text-lg sm:leading-relaxed">
                  We help entrepreneurs and SMBs build scalable, resilient, high-value companies.
                </p>

                <div
                  className="animate-line-grow mt-8 h-px w-16 bg-[#D31D24] sm:mt-9"
                  aria-hidden="true"
                />

                <p className="animate-hero-rise hero-delay-4 mt-7 max-w-lg text-sm leading-relaxed text-[#64748B] sm:text-[15px]">
                  Our vision is to create lasting growth and measurable impact for every business we partner with.
                </p>

                <div className="animate-hero-rise hero-delay-5 mt-10 sm:mt-12">
                  <button
                    type="button"
                    onClick={() => { setShowForm(true); setType("fresher"); setCurrentStep(0); }}
                    className="group inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#D31D24] px-9 py-3.5 text-sm font-semibold tracking-wide text-white shadow-[0_1px_0_rgba(255,255,255,0.2)_inset,0_10px_28px_rgba(211,29,36,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B81820] hover:shadow-[0_1px_0_rgba(255,255,255,0.2)_inset,0_16px_36px_rgba(211,29,36,0.34)] active:translate-y-0 active:scale-[0.98]"
                  >
                    Start Application
                    <svg
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                    </svg>
                  </button>
                </div>
              </div>
            </section>

            <footer className="relative mt-auto border-t border-[#E8EAED] bg-white/70 backdrop-blur-sm">
              <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 px-6 py-8 text-center sm:flex-row sm:justify-between sm:gap-6 sm:py-9 sm:text-left">
                <div className="flex items-center gap-4 sm:gap-5">
                  <img src="/vrt-logo.png" alt="VRT" className="h-8 w-auto object-contain opacity-90 sm:h-9" />
                  <span className="h-5 w-px bg-[#E5E7EB]" aria-hidden="true" />
                  <img src="/vega-logo.png" alt="VEGA" className="h-7 w-auto object-contain opacity-90 sm:h-8" />
                </div>
                <div className="max-w-md sm:max-w-sm sm:text-right">
                  <p className="text-xs leading-relaxed text-[#64748B] sm:text-[13px]">
                    Your information is kept confidential and used only for VRT recruitment purposes.
                  </p>
                  <p className="mt-1.5 text-[11px] tracking-wide text-[#94A3B8]">
                    © {new Date().getFullYear()} VRT Management Group
                  </p>
                </div>
              </div>
            </footer>
          </>
        ) : (
          /* Application Form */
          <div className="flex min-h-0 flex-1 animate-fade-in-up">
            {(() => {
              const wizardSteps = getWizardSteps(type);
              const activeStep = wizardSteps[currentStep];
              const isLastStep = currentStep === wizardSteps.length - 1;

              if (!activeStep) return null;

              return (
                <div className="mx-auto flex w-full min-h-full max-w-[720px] flex-1 flex-col justify-start px-5 py-6 pb-10 sm:max-w-[760px] sm:px-8 sm:py-10 sm:pb-14 md:py-12 md:pb-16 lg:max-w-[800px] lg:py-14 lg:pb-20">
                  <div className="flex w-full flex-col gap-5 sm:gap-6 md:gap-7">
                    <FormStepIndicator steps={wizardSteps} currentStep={currentStep} />

                    <form onSubmit={handleSubmit} className="flex flex-col gap-5 sm:gap-6">
                    {activeStep.id === "experience" && (
                      <FormSection
                        step={String(currentStep + 1)}
                        title={activeStep.title}
                        subtitle={activeStep.subtitle}
                      >
                        <div ref={formTypeRef}>
                          <RadioCardGroup
                            name="experienceType"
                            value={type}
                            onChange={(v) => { setType(v); clearFieldError("formType"); }}
                            error={fieldErrors.formType}
                            options={[
                              { value: "fresher", label: "Fresher / No prior experience", description: "Students, recent graduates, or career starters" },
                              { value: "experienced", label: "Experienced professional", description: "You have prior full-time or significant work experience" },
                            ]}
                          />
                        </div>
                      </FormSection>
                    )}

                    {activeStep.id === "personal" && (
                      <FormSection
                        step={String(currentStep + 1)}
                        title={activeStep.title}
                        subtitle={activeStep.subtitle}
                      >
                        <CandidateInformation
                          fullName={fullName} setFullName={setFullName} fullNameRef={fullNameRef}
                          email={email} setEmail={setEmail} emailRef={emailRef}
                          phone={phone} setPhone={setPhone} phoneRef={phoneRef}
                          targetRole={targetRole} setTargetRole={setTargetRole} targetRoleRef={targetRoleRef}
                          linkedin={linkedin} setLinkedin={setLinkedin} linkedinRef={linkedinRef}
                          resume={resume} setResume={setResume} resumeWrapRef={resumeWrapRef}
                          fieldErrors={fieldErrors}
                          clearFieldError={clearFieldError}
                          setFieldError={setFieldError}
                        />
                      </FormSection>
                    )}

                    {activeStep.id === "details" && (
                      <FormSection
                        step={String(currentStep + 1)}
                        title={activeStep.title}
                        subtitle={activeStep.subtitle}
                      >
                        <div className="space-y-4 sm:space-y-5">
                          <HelperText>If you have no previous stipend or internship tenure, enter NA.</HelperText>
                          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                            <FloatingInput
                              id="previousStipend"
                              label="Previous Stipend (Monthly, ₹)"
                              value={previousStipend}
                              onChange={(e) => setPreviousStipend(filterDecimalOrNA(e.target.value))}
                            />
                            <FloatingInput
                              id="expectedStipend"
                              label="Expected Stipend (Monthly, ₹)"
                              required
                              value={expectedStipend}
                              onChange={(e) => { setExpectedStipend(filterDecimalNumber(e.target.value)); clearFieldError("expectedStipend"); }}
                              inputRef={expectedStipendRef}
                              error={fieldErrors.expectedStipend}
                              inputMode="decimal"
                            />
                          </div>
                          <FloatingInput
                            id="pastInternTenure"
                            label="Past Internship Tenure (Months)"
                            value={pastInternTenure}
                            onChange={(e) => setPastInternTenure(filterDecimalOrNA(e.target.value))}
                          />
                          <FloatingTextarea
                            id="highlight"
                            label="Portfolio Link or Key Highlight (optional)"
                            value={highlight}
                            onChange={(e) => setHighlight(e.target.value)}
                            rows={2}
                          />
                        </div>
                      </FormSection>
                    )}

                    {activeStep.id === "professional" && (
                      <FormSection
                        step={String(currentStep + 1)}
                        title={activeStep.title}
                        subtitle={activeStep.subtitle}
                      >
                        <div className="space-y-4 sm:space-y-5">
                          <HelperText>CTC figures are annual (per year), in ₹ Lakhs — e.g. enter 8.5 for ₹8.5 LPA.</HelperText>
                          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                            <FloatingInput
                              id="currentCTC"
                              label="Current CTC (Annual, ₹ LPA)"
                              required
                              value={currentCTC}
                              onChange={(e) => { setCurrentCTC(filterDecimalNumber(e.target.value)); clearFieldError("currentCTC"); }}
                              inputRef={currentCTCRef}
                              error={fieldErrors.currentCTC}
                              inputMode="decimal"
                            />
                            <FloatingInput
                              id="expectedCTC"
                              label="Expected CTC (Annual, ₹ LPA)"
                              required
                              value={expectedCTC}
                              onChange={(e) => { setExpectedCTC(filterDecimalNumber(e.target.value)); clearFieldError("expectedCTC"); }}
                              inputRef={expectedCTCRef}
                              error={fieldErrors.expectedCTC}
                              inputMode="decimal"
                            />
                          </div>
                          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <FloatingInput
                              id="totalCareerExp"
                              label="Total Career Experience (Years)"
                              required
                              value={totalCareerExp}
                              onChange={(e) => { setTotalCareerExp(filterDecimalNumber(e.target.value)); clearFieldError("totalCareerExp"); }}
                              inputRef={totalCareerExpRef}
                              error={fieldErrors.totalCareerExp}
                              inputMode="decimal"
                            />
                            <FloatingInput
                              id="experienceDomain"
                              label="Industry / Domain (e.g. Fintech)"
                              value={experienceDomain}
                              onChange={(e) => setExperienceDomain(e.target.value)}
                              inputRef={experienceDomainRef}
                            />
                          </div>
                          <FloatingTextarea
                            id="githubLinks"
                            label="GitHub / Portfolio Links (optional)"
                            value={githubLinks}
                            onChange={(e) => setGithubLinks(e.target.value)}
                            rows={2}
                          />
                        </div>
                      </FormSection>
                    )}

                    {activeStep.id === "references" && (
                      <FormSection
                        step={String(currentStep + 1)}
                        title={activeStep.title}
                        subtitle={activeStep.subtitle}
                      >
                        <div className="space-y-4 sm:space-y-5">
                          <div>
                            <h4 className="mb-3 text-sm font-semibold text-[#111827]">Reporting Manager</h4>
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                              <FloatingInput
                                id="reportingManagerName"
                                label="Manager Name"
                                required
                                value={reportingManager.managerName}
                                onChange={(e) => { setReportingManager({ ...reportingManager, managerName: e.target.value }); clearFieldError("reportingManager"); }}
                                inputRef={reportingManagerNameRef}
                                error={fieldErrors.reportingManager}
                              />
                              <FloatingInput
                                id="reportingManagerTitle"
                                label="Title"
                                required
                                value={reportingManager.title}
                                onChange={(e) => { setReportingManager({ ...reportingManager, title: e.target.value }); clearFieldError("reportingManagerTitle"); }}
                                inputRef={reportingManagerTitleRef}
                                error={fieldErrors.reportingManagerTitle}
                              />
                              <FloatingInput
                                id="reportingManagerPhone"
                                label="Direct Phone"
                                required
                                value={reportingManager.directPhone}
                                onChange={(e) => { setReportingManager({ ...reportingManager, directPhone: filterDigits(e.target.value) }); clearFieldError("reportingManagerDirectPhone"); }}
                                inputRef={reportingManagerPhoneRef}
                                error={fieldErrors.reportingManagerDirectPhone}
                                inputMode="numeric"
                                maxLength={15}
                              />
                              <FloatingInput
                                id="reportingManagerEmail"
                                label="Work Email"
                                required
                                type="email"
                                value={reportingManager.workEmail}
                                onChange={(e) => { setReportingManager({ ...reportingManager, workEmail: e.target.value }); clearFieldError("reportingManagerWorkEmail"); }}
                                onBlur={() => {
                                  if (reportingManager.workEmail && !isValidEmail(reportingManager.workEmail)) {
                                    setFieldError("reportingManagerWorkEmail", "Enter a valid work email");
                                  }
                                }}
                                inputRef={reportingManagerEmailRef}
                                error={fieldErrors.reportingManagerWorkEmail}
                              />
                            </div>
                          </div>

                          <div>
                            <div className={sectionDivider}>
                              <div className={sectionDividerLine} />
                              <div className={sectionDividerDot} />
                              <div className={sectionDividerLine} />
                            </div>
                            <h4 className="mb-3 text-sm font-semibold text-[#111827]">HR Department</h4>
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                              <FloatingInput
                                id="hrName"
                                label="HR Lead Name"
                                required
                                value={hrDept.hrName}
                                onChange={(e) => { setHrDept({ ...hrDept, hrName: e.target.value }); clearFieldError("hrDept"); }}
                                inputRef={hrNameRef}
                                error={fieldErrors.hrDept}
                              />
                              <FloatingInput
                                id="hrTitle"
                                label="HR Title"
                                required
                                value={hrDept.hrTitle}
                                onChange={(e) => { setHrDept({ ...hrDept, hrTitle: e.target.value }); clearFieldError("hrDeptTitle"); }}
                                inputRef={hrTitleRef}
                                error={fieldErrors.hrDeptTitle}
                              />
                              <FloatingInput
                                id="hrPhone"
                                label="HR Phone"
                                required
                                value={hrDept.hrPhone}
                                onChange={(e) => { setHrDept({ ...hrDept, hrPhone: filterDigits(e.target.value) }); clearFieldError("hrDeptPhone"); }}
                                inputRef={hrPhoneRef}
                                error={fieldErrors.hrDeptPhone}
                                inputMode="numeric"
                                maxLength={15}
                              />
                              <FloatingInput
                                id="hrEmail"
                                label="HR Email"
                                required
                                type="email"
                                value={hrDept.hrEmail}
                                onChange={(e) => { setHrDept({ ...hrDept, hrEmail: e.target.value }); clearFieldError("hrDeptEmail"); }}
                                onBlur={() => {
                                  if (hrDept.hrEmail && !isValidEmail(hrDept.hrEmail)) {
                                    setFieldError("hrDeptEmail", "Enter a valid HR email");
                                  }
                                }}
                                inputRef={hrEmailRef}
                                error={fieldErrors.hrDeptEmail}
                              />
                            </div>
                          </div>

                          <div className="rounded-xl border border-[#fecaca] bg-[#fef2f2]/60 px-3 py-2.5 sm:px-4">
                            <p className="flex items-start gap-2 text-[11px] leading-snug text-[#991b1b] sm:text-xs">
                              <svg className="mt-0.5 h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                                <circle cx="12" cy="12" r="9" />
                                <path d="M12 8v4" strokeLinecap="round" />
                                <path d="M12 16h.01" strokeWidth="2" strokeLinecap="round" />
                              </svg>
                              <span><span className="font-medium">Note:</span> We will only contact your employer before the final interview round.</span>
                            </p>
                          </div>
                        </div>
                      </FormSection>
                    )}

                    {activeStep.id === "availability" && (
                      <FormSection
                        step={String(currentStep + 1)}
                        title={activeStep.title}
                        subtitle={activeStep.subtitle}
                      >
                        <PresenceSection
                          fresherPresence={fresherPresence} setFresherPresence={setFresherPresence}
                          experiencedPresence={experiencedPresence} setExperiencedPresence={setExperiencedPresence}
                          fresherWorkHours={fresherWorkHours} setFresherWorkHours={setFresherWorkHours}
                          experiencedWorkHours={experiencedWorkHours} setExperiencedWorkHours={setExperiencedWorkHours}
                          fresherPresenceRef={fresherPresenceRef} fresherWorkHoursRef={fresherWorkHoursRef}
                          fieldErrors={fieldErrors}
                          setFieldErrors={setFieldErrors}
                          presenceConstraintsText={presenceConstraintsText}
                          setPresenceConstraintsText={setPresenceConstraintsText}
                          workHoursConstraintsText={workHoursConstraintsText}
                          setWorkHoursConstraintsText={setWorkHoursConstraintsText}
                        />
                      </FormSection>
                    )}

                    {message && (
                      <div className="animate-fade-in rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-4 py-2.5 text-sm text-[#B91C1C]">
                        {message}
                      </div>
                    )}

                    {isLastStep && (
                      <div className="flex items-center justify-center gap-2 text-xs text-[#6B7280]">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="text-[#9CA3AF]">
                          <rect x="5" y="11" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="1.5" />
                          <path d="M8 11V8a4 4 0 0 1 8 0v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                        Your information is secure
                      </div>
                    )}

                    <div className="mb-2 flex flex-col-reverse gap-3 border-t border-[#F3F4F6] pt-5 sm:mb-4 sm:flex-row sm:items-center sm:justify-between sm:pt-6">
                      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center">
                        <button
                          type="button"
                          onClick={() => { resetState(); setShowForm(false); }}
                          className="cursor-pointer rounded-xl border border-[#E5E7EB] bg-white px-5 py-2.5 text-sm font-medium text-[#6B7280] transition-all duration-200 hover:border-[#CBD5E1] hover:bg-[#F8FAFC] hover:text-[#111827]"
                        >
                          Cancel
                        </button>
                        {currentStep > 0 && (
                          <button
                            type="button"
                            onClick={handlePrevious}
                            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-5 py-2.5 text-sm font-medium text-[#111827] transition-all duration-200 hover:border-[#CBD5E1] hover:bg-[#F8FAFC]"
                          >
                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
                            </svg>
                            Previous
                          </button>
                        )}
                      </div>

                      {isLastStep ? (
                        <button
                          type="submit"
                          disabled={loading}
                          className="btn-premium inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto sm:px-8"
                        >
                          {loading ? (
                            <>
                              <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" className="opacity-25" />
                                <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="opacity-75" />
                              </svg>
                              Submitting...
                            </>
                          ) : (
                            <>
                              Submit Application
                              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                              </svg>
                            </>
                          )}
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={handleNext}
                          className="btn-premium inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white transition-all duration-200 sm:w-auto sm:px-8"
                        >
                          Next
                          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                          </svg>
                        </button>
                      )}
                    </div>
                    </form>
                  </div>
                </div>
              );
            })()}
          </div>
        )}
      </main>

      <ShowSuccessModal showSuccess={showSuccess} />
      <Toasts toasts={toasts} />
    </div>
  );
}
