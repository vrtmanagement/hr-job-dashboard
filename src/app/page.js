"use client"
import { useState } from "react";
import Toasts from "./components/Toasts";
import ShowSuccessModal from "./components/ShowSuccessModal";
import FresherForm from "./components/FresherForm";
import ExperiencedForm from "./components/ExperiencedForm";
import CareerSelect from "./components/CareerSelect";
export default function Home() {
  const [type, setType] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [showSuccess, setShowSuccess] = useState(false);
  // simple toast system
  const [toasts, setToasts] = useState([]);
  function showToast(text, type = "info", timeout = 4000) {
    const id = Date.now() + Math.random().toString(36).slice(2, 8);
    setToasts((t) => [...t, { id, text, type }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), timeout);
  }

  // common fields
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [targetRole, setTargetRole] = useState("");
  const [linkedin, setLinkedin] = useState("");
  const [resume, setResume] = useState(null);
  const [attachments, setAttachments] = useState(null);

  // fresher fields
  const [appLegalName, setAppLegalName] = useState("");
  const [previousStipend, setPreviousStipend] = useState("");
  const [expectedStipend, setExpectedStipend] = useState("");
  const [pastInternTenure, setPastInternTenure] = useState("");
  const [highlight, setHighlight] = useState("");
  const [fresherPresence, setFresherPresence] = useState("");
  const [fresherWorkHours, setFresherWorkHours] = useState("");

  // experienced fields
  const [currentCTC, setCurrentCTC] = useState("");
  const [expectedCTC, setExpectedCTC] = useState("");
  const [totalCareerExp, setTotalCareerExp] = useState("");
  const [githubLinks, setGithubLinks] = useState("");
  const [experiencedPresence, setExperiencedPresence] = useState("");
  const [experiencedWorkHours, setExperiencedWorkHours] = useState("");
  // Reference check fields for experienced
  const [reportingManager, setReportingManager] = useState({
    managerName: "",
    title: "",
    directPhone: "",
    workEmail: "",
  });
  const [hrDept, setHrDept] = useState({
    hrName: "",
    hrTitle: "",
    hrPhone: "",
    hrEmail: "",
  });

  const resetState = () => {
    setFullName("");
    setEmail("");
    setPhone("");
    setTargetRole("");
    setLinkedin("");
    setResume(null);
    setAttachments(null);
    setAppLegalName("");
    setPreviousStipend("");
    setExpectedStipend("");
    setPastInternTenure("");
    setHighlight("");
    setCurrentCTC("");
    setExpectedCTC("");
    setTotalCareerExp("");
    setGithubLinks("");
    setReportingManager({ managerName: "", title: "", directPhone: "", workEmail: "" });
    setHrDept({ hrName: "", hrTitle: "", hrPhone: "", hrEmail: "" });
    setFresherPresence("");
    setFresherWorkHours("");
    setExperiencedPresence("");
    setExperiencedWorkHours("");
    setFieldErrors({});
    setShowSuccess(false);
  };

  function validateLocal() {
    const errs = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!fullName.trim()) errs.fullName = "Full Name is required";
    else if (!/^[A-Za-z]/.test(fullName.trim())) errs.fullName = "Name must start with a letter";
    if (!email.trim()) errs.email = "Email is required";
    else if (!emailRegex.test(email.trim())) errs.email = "Enter a valid email address";
    // phone: allow digits, spaces, +, -, parentheses; require 7-15 digits
    const digits = phone.replace(/\D/g, "");
    if (!phone.trim()) errs.phone = "Phone is required";
    else if (digits.length < 7 || digits.length > 15) errs.phone = "Enter a valid phone number";
    if (!targetRole.trim()) errs.targetRole = "Target Role is required";
    if (type === "experienced") {
      if (!reportingManager.managerName.trim()) errs.reportingManager = "Reporting Manager Name is required";
      if (!reportingManager.directPhone || !String(reportingManager.directPhone).trim()) errs.reportingManagerDirectPhone = "Reporting Manager Direct Phone is required";
      if (!reportingManager.title || !String(reportingManager.title).trim()) errs.reportingManagerTitle = "Reporting Manager Title is required";
      if (!reportingManager.workEmail || !String(reportingManager.workEmail).trim()) errs.reportingManagerWorkEmail = "Reporting Manager Work Email is required";
      else if (!emailRegex.test(reportingManager.workEmail.trim())) errs.reportingManagerWorkEmail = "Enter a valid work email";
      if (!hrDept.hrName.trim()) errs.hrDept = "HR Lead Name is required";
      if (!hrDept.hrPhone || !String(hrDept.hrPhone).trim()) errs.hrDeptPhone = "HR Dept Phone is required";
      if (!hrDept.hrTitle || !String(hrDept.hrTitle).trim()) errs.hrDeptTitle = "HR Dept Title is required";
      if (!hrDept.hrEmail || !String(hrDept.hrEmail).trim()) errs.hrDeptEmail = "HR Dept Email is required";
      else if (!emailRegex.test(hrDept.hrEmail.trim())) errs.hrDeptEmail = "Enter a valid HR email";
      if (!totalCareerExp || !String(totalCareerExp).trim()) errs.totalCareerExp = "Total Career Experience is required";
      if (!resume || !resume.name) errs.resume = "Master Resume (PDF) is required";
      if (!currentCTC || !String(currentCTC).trim()) errs.currentCTC = "Current CTC is required";
      if (!expectedCTC || !String(expectedCTC).trim()) errs.expectedCTC = "Expected CTC is required";
      if (!linkedin || !String(linkedin).trim()) errs.linkedin = "LinkedIn Link is required";
      if (!experiencedPresence || !String(experiencedPresence).trim()) errs.experiencedPresence = "Office presence selection is required";
      if (!experiencedWorkHours || !String(experiencedWorkHours).trim()) errs.experiencedWorkHours = "Work hours selection is required";
    }
    if (type === "fresher") {
      if (!fresherPresence || !String(fresherPresence).trim()) errs.fresherPresence = "Office presence selection is required";
      if (!fresherWorkHours || !String(fresherWorkHours).trim()) errs.fresherWorkHours = "Work hours selection is required";
      if (!linkedin || !String(linkedin).trim()) errs.linkedin = "LinkedIn Link is required";
      if (!resume || !resume.name) errs.resume = "Master Resume (PDF) is required";
    }
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");
    setFieldErrors({});
    if (!validateLocal()) return;
    setLoading(true);

    // Build payload with only fields relevant to selected form type
    const base = {
      formType: type,
      fullName,
      email,
      phone,
      targetRole,
      linkedin,
      submittedAt: new Date().toISOString(),
    };
    if (type === "fresher") {
      base.applicantLegalName = appLegalName;
      base.previousStipend = previousStipend;
      base.expectedStipend = expectedStipend;
      base.pastInternTenure = pastInternTenure;
      base.highlight = highlight;
      base.fresherPresence = fresherPresence;
      base.fresherWorkHours = fresherWorkHours;
    } else if (type === "experienced") {
      base.currentCTC = currentCTC;
      base.expectedCTC = expectedCTC;
      base.totalCareerExp = totalCareerExp;
      base.githubLinks = githubLinks;
      base.experiencedPresence = experiencedPresence;
      base.experiencedWorkHours = experiencedWorkHours;
      base.referenceCheck = { reportingManager, hrDept };
    }
    const payload = base;

    try {
      let res;
      let json;
      // If files are present, send multipart/form-data
        if (resume || attachments) {
        const form = new FormData();
        // always include these core fields
        form.append("formType", type);
        form.append("fullName", fullName);
        form.append("email", email);
        form.append("phone", phone);
        form.append("targetRole", targetRole);
        form.append("linkedin", linkedin);
        form.append("submittedAt", new Date().toISOString());

        // include only fields relevant to the selected form type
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
          // referenceCheck only for experienced
          form.append("referenceCheck", JSON.stringify({ reportingManager, hrDept }));
        }

        // files
        if (resume) form.append("resume", resume);
        if (attachments) form.append("attachments", attachments);

        res = await fetch("/api/submit", {
          method: "POST",
          body: form,
        });
        json = await res.json();
      } else {
        res = await fetch("/api/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        json = await res.json();
      }
      if (!res.ok) {
        if (json?.fieldErrors) {
          setFieldErrors(json.fieldErrors);
          setMessage("Please fix the highlighted fields.");
          return;
        }
        if (json?.code === "DUPLICATE") {
          setFieldErrors({ email: "Already used", phone: "Already used" });
          setMessage("Email or phone already used.");
          return;
        }
        throw new Error(json?.error || "Submission failed");
      }

      // success: keep UX minimal; don't show raw server response on the form page
      setShowSuccess(true);
      showToast("Application submitted successfully", "success");
      setTimeout(() => {
        setShowSuccess(false);
        resetState();
        setType("");
      }, 3000);
    } catch (err) {
      setMessage("Error: " + (err.message || err));
      showToast("Submission failed: " + (err.message || ""), "error");
    } finally {
      setLoading(false);
    }
  }

  async function checkUniqueField(field, value) {
    try {
      if (!value) return;
      const res = await fetch("/api/check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ field, value }),
      });
      const json = await res.json();
      if (res.ok) {
        if (!json.unique) {
          setFieldErrors((prev) => ({ ...prev, [field]: "Already used" }));
        } else {
          setFieldErrors((prev) => {
            const copy = { ...prev };
            delete copy[field];
            return copy;
          });
        }
      } else {
        // server error; don't block user, but show message
        console.warn("checkUniqueField error:", json);
      }
    } catch (err) {
      console.error("checkUniqueField network error:", err);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-zinc-50 to-white py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl w-full bg-white/95 backdrop-blur-sm p-6 sm:p-8 rounded-3xl shadow-2xl border border-zinc-100">
        <div className="flex items-center gap-4 mb-4">
          <img src="/tab-icon.png" alt="logo" className="h-10 w-10 sm:h-12 sm:w-12 md:h-44 md:w-44 object-contain rounded-md" />
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-zinc-900">Job Application Form</h1>
            <p className="text-xs text-zinc-500 mt-1">Initial screening form — please complete the required fields.</p>
          </div>
        </div>

        <CareerSelect type={type} setType={setType} />

        {type ? (
          <>
            {type === "fresher" && (
              <FresherForm
                fullName={fullName} setFullName={setFullName}
                email={email} setEmail={setEmail}
                phone={phone} setPhone={setPhone}
                targetRole={targetRole} setTargetRole={setTargetRole}
                previousStipend={previousStipend} setPreviousStipend={setPreviousStipend}
                expectedStipend={expectedStipend} setExpectedStipend={setExpectedStipend}
                linkedin={linkedin} setLinkedin={setLinkedin}
                pastInternTenure={pastInternTenure} setPastInternTenure={setPastInternTenure}
                resume={resume} setResume={setResume}
                attachments={attachments} setAttachments={setAttachments}
                highlight={highlight} setHighlight={setHighlight}
                fresherPresence={fresherPresence} setFresherPresence={setFresherPresence}
                fresherWorkHours={fresherWorkHours} setFresherWorkHours={setFresherWorkHours}
                fieldErrors={fieldErrors} loading={loading} handleSubmit={handleSubmit}
                setType={setType} resetState={resetState} checkUniqueField={checkUniqueField}
              />
            )}

            {type === "experienced" && (
              <ExperiencedForm
                reportingManager={reportingManager} setReportingManager={setReportingManager}
                hrDept={hrDept} setHrDept={setHrDept}
                currentCTC={currentCTC} setCurrentCTC={setCurrentCTC}
                expectedCTC={expectedCTC} setExpectedCTC={setExpectedCTC}
                totalCareerExp={totalCareerExp} setTotalCareerExp={setTotalCareerExp}
                githubLinks={githubLinks} setGithubLinks={setGithubLinks}
                experiencedPresence={experiencedPresence} setExperiencedPresence={setExperiencedPresence}
                experiencedWorkHours={experiencedWorkHours} setExperiencedWorkHours={setExperiencedWorkHours}
                fullName={fullName} setFullName={setFullName}
                email={email} setEmail={setEmail}
                phone={phone} setPhone={setPhone}
                targetRole={targetRole} setTargetRole={setTargetRole}
                linkedin={linkedin} setLinkedin={setLinkedin}
                resume={resume} setResume={setResume}
                attachments={attachments} setAttachments={setAttachments}
                fieldErrors={fieldErrors} loading={loading} handleSubmit={handleSubmit}
                setType={setType} resetState={resetState} checkUniqueField={checkUniqueField}
              />
            )}
          </>
        ) : (
          <div className="text-sm text-zinc-600">Please select a career path above to continue.</div>
        )}

        <ShowSuccessModal showSuccess={showSuccess} />

        {message && <div className="mt-4 p-3 rounded bg-zinc-100">{message}</div>}
        <Toasts toasts={toasts} />
      </div>
    </div>
  );
}
