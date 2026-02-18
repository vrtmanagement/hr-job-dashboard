 "use client";
import React, { useRef, useEffect } from "react";
import FileInput from "./FileInput";

export default function ExperiencedForm(props) {
  const {
    reportingManager, setReportingManager, hrDept, setHrDept,
    currentCTC, setCurrentCTC, expectedCTC, setExpectedCTC,
    totalCareerExp, setTotalCareerExp, githubLinks, setGithubLinks,
    experiencedPresence, setExperiencedPresence, experiencedWorkHours, setExperiencedWorkHours,
    fullName, setFullName, email, setEmail, phone, setPhone,
    targetRole, setTargetRole, linkedin, setLinkedin, resume, setResume,
    attachments, setAttachments, fieldErrors, loading, handleSubmit,
    setType, resetState, checkUniqueField
  } = props;
 
  // refs for scrolling/focusing on validation errors
  const reportingManagerNameRef = useRef(null);
  const reportingManagerTitleRef = useRef(null);
  const reportingManagerPhoneRef = useRef(null);
  const reportingManagerEmailRef = useRef(null);
  const hrNameRef = useRef(null);
  const hrTitleRef = useRef(null);
  const hrPhoneRef = useRef(null);
  const hrEmailRef = useRef(null);
  const fullNameRef = useRef(null);
  const emailRef = useRef(null);
  const phoneRef = useRef(null);
  const targetRoleRef = useRef(null);
  const currentCTCRef = useRef(null);
  const expectedCTCRef = useRef(null);
  const totalCareerExpRef = useRef(null);
  const linkedinRef = useRef(null);
  const resumeWrapRef = useRef(null);
  const experiencedPresenceRef = useRef(null);
  const experiencedWorkHoursRef = useRef(null);

  useEffect(() => {
    if (!fieldErrors || Object.keys(fieldErrors).length === 0) return;
    const order = [
      "reportingManager", "reportingManagerDirectPhone", "reportingManagerTitle", "reportingManagerWorkEmail",
      "hrDept", "hrDeptPhone", "hrDeptTitle", "hrDeptEmail",
      "fullName", "email", "phone", "targetRole",
      "currentCTC", "expectedCTC", "totalCareerExp", "linkedin", "resume",
      "experiencedPresence", "experiencedWorkHours"
    ];
    for (const key of order) {
      if (fieldErrors[key]) {
        const refMap = {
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
          totalCareerExp: totalCareerExpRef,
          linkedin: linkedinRef,
          resume: resumeWrapRef,
          experiencedPresence: experiencedPresenceRef,
          experiencedWorkHours: experiencedWorkHoursRef,
        };
        const r = refMap[key];
        if (r && r.current) {
          try { r.current.scrollIntoView({ behavior: "smooth", block: "center" }); } catch {}
          try { r.current.focus && r.current.focus(); } catch {}
        }
        break;
      }
    }
  }, [fieldErrors]);

  return (
    <>
      <div className="mb-6 p-6 rounded-2xl bg-gradient-to-r from-white to-zinc-50 shadow-lg border border-zinc-100">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" aria-hidden className="text-indigo-600"><path d="M12 2l3 6 6 .5-4.5 3L19 20l-7-4-7 4 1.5-8.5L3 8.5 9 8 12 2z" fill="currentColor"/></svg>
          </div>
          <div>
            <h2 className="font-semibold text-lg mb-1 text-zinc-900">Reference Check</h2>
            <p className="text-sm text-zinc-600">As part of our screening and verification process, providing the LinkedIn profile of your previous employer’s CEO/Founder and the contact details of your previous HR and Reporting Manager is required. Applications missing these details will not be considered.</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 gap-5">
          <div className="p-6 bg-white rounded-2xl border border-zinc-100 shadow-sm">
            <h3 className="font-medium text-zinc-900 mb-3">Reporting Manager (Mandatory)</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-zinc-700">Manager Name <span className="text-red-600">*</span></label>
                <input ref={reportingManagerNameRef} value={reportingManager.managerName} onChange={(e)=>setReportingManager({...reportingManager, managerName: e.target.value})} className={`w-full border border-zinc-200 px-4 py-3 rounded-lg transition focus:ring-2 focus:ring-indigo-500 focus:outline-none ${fieldErrors.reportingManager ? "border-red-500" : "focus:border-indigo-500"}`} />
                {fieldErrors.reportingManager && <p className="text-red-600 text-sm mt-1">{fieldErrors.reportingManager}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700">Title <span className="text-red-600">*</span></label>
                <input ref={reportingManagerTitleRef} value={reportingManager.title} onChange={(e)=>setReportingManager({...reportingManager, title: e.target.value})} className={`w-full border border-zinc-200 px-4 py-3 rounded-lg transition focus:ring-2 focus:ring-indigo-500 focus:outline-none ${fieldErrors.reportingManagerTitle ? "border-red-500" : "focus:border-indigo-500"}`} placeholder="CEO / Head" />
                {fieldErrors.reportingManagerTitle && <p className="text-red-600 text-sm mt-1">{fieldErrors.reportingManagerTitle}</p>}
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-4 mt-4">
              <div>
                <label className="block text-sm font-medium text-zinc-700">Direct Phone <span className="text-red-600">*</span></label>
                <input ref={reportingManagerPhoneRef} value={reportingManager.directPhone} onChange={(e)=>setReportingManager({...reportingManager, directPhone: e.target.value})} className={`w-full border border-zinc-200 px-4 py-3 rounded-lg transition focus:ring-2 focus:ring-indigo-500 focus:outline-none ${fieldErrors.reportingManagerDirectPhone ? "border-red-500" : "focus:border-indigo-500"}`} placeholder="Contact No." />
                {fieldErrors.reportingManagerDirectPhone && <p className="text-red-600 text-sm mt-1">{fieldErrors.reportingManagerDirectPhone}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700">Work Email <span className="text-red-600">*</span></label>
                <input ref={reportingManagerEmailRef} value={reportingManager.workEmail} onChange={(e)=>setReportingManager({...reportingManager, workEmail: e.target.value})} className={`w-full border border-zinc-200 px-4 py-3 rounded-lg transition focus:ring-2 focus:ring-indigo-500 focus:outline-none ${fieldErrors.reportingManagerWorkEmail ? "border-red-500" : "focus:border-indigo-500"}`} placeholder="Official Email" />
                {fieldErrors.reportingManagerWorkEmail && <p className="text-red-600 text-sm mt-1">{fieldErrors.reportingManagerWorkEmail}</p>}
              </div>
            </div>
          </div>

          <div className="p-6 bg-white rounded-2xl border border-zinc-100 shadow-sm">
            <h3 className="font-medium text-zinc-900 mb-3">HR Dept. (Mandatory)</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-zinc-700">HR Lead Name <span className="text-red-600">*</span></label>
                <input ref={hrNameRef} value={hrDept.hrName} onChange={(e)=>setHrDept({...hrDept, hrName: e.target.value})} className={`w-full border border-zinc-200 px-4 py-3 rounded-lg transition focus:ring-2 focus:ring-indigo-500 focus:outline-none ${fieldErrors.hrDept ? "border-red-500" : "focus:border-indigo-500"}`} placeholder="HR Name" />
                {fieldErrors.hrDept && <p className="text-red-600 text-sm mt-1">{fieldErrors.hrDept}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700">HR Title <span className="text-red-600">*</span></label>
                <input ref={hrTitleRef} value={hrDept.hrTitle} onChange={(e)=>setHrDept({...hrDept, hrTitle: e.target.value})} className={`w-full border border-zinc-200 px-4 py-3 rounded-lg transition focus:ring-2 focus:ring-indigo-500 focus:outline-none ${fieldErrors.hrDeptTitle ? "border-red-500" : "focus:border-indigo-500"}`} placeholder="Title" />
                {fieldErrors.hrDeptTitle && <p className="text-red-600 text-sm mt-1">{fieldErrors.hrDeptTitle}</p>}
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-4 mt-4">
              <div>
                <label className="block text-sm font-medium text-zinc-700">HR Phone <span className="text-red-600">*</span></label>
                <input ref={hrPhoneRef} value={hrDept.hrPhone} onChange={(e)=>setHrDept({...hrDept, hrPhone: e.target.value})} className={`w-full border border-zinc-200 px-4 py-3 rounded-lg transition focus:ring-2 focus:ring-indigo-500 focus:outline-none ${fieldErrors.hrDeptPhone ? "border-red-500" : "focus:border-indigo-500"}`} placeholder="HR Phone" />
                {fieldErrors.hrDeptPhone && <p className="text-red-600 text-sm mt-1">{fieldErrors.hrDeptPhone}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700">HR Email <span className="text-red-600">*</span></label>
                <input ref={hrEmailRef} value={hrDept.hrEmail} onChange={(e)=>setHrDept({...hrDept, hrEmail: e.target.value})} className={`w-full border border-zinc-200 px-4 py-3 rounded-lg transition focus:ring-2 focus:ring-indigo-500 focus:outline-none ${fieldErrors.hrDeptEmail ? "border-red-500" : "focus:border-indigo-500"}`} placeholder="Official Email" />
                {fieldErrors.hrDeptEmail && <p className="text-red-600 text-sm mt-1">{fieldErrors.hrDeptEmail}</p>}
              </div>
            </div>
          </div>

          <div className="p-4 rounded-lg bg-zinc-50/60 border border-zinc-100">
            <strong className="text-zinc-900">Verification Note:</strong>
            <p className="text-sm text-zinc-600 mt-2">We will only reach out to your current or former employer before the final interview round.</p>
          </div>

          <div className="p-6 bg-white rounded-2xl border border-zinc-100 shadow-sm">
            <h3 className="font-medium text-zinc-900 mb-3">Candidate Details</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-zinc-700">Full Name <span className="text-red-600">*</span></label>
                <input ref={fullNameRef} value={fullName} onChange={(e)=>setFullName(e.target.value)} className={`w-full border border-zinc-200 px-4 py-3 rounded-lg ${fieldErrors.fullName ? "border-red-500" : "focus:border-indigo-500"} transition focus:ring-2 focus:ring-indigo-500`} />
                {fieldErrors.fullName && <p className="text-red-600 text-sm mt-1">{fieldErrors.fullName}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700">Personal Email <span className="text-red-600">*</span></label>
                <input ref={emailRef} type="email" value={email} onChange={(e)=>setEmail(e.target.value)} className={`w-full border border-zinc-200 px-4 py-3 rounded-lg ${fieldErrors.email ? "border-red-500" : "focus:border-indigo-500"} transition focus:ring-2 focus:ring-indigo-500`} />
                {fieldErrors.email && <p className="text-red-600 text-sm mt-1">{fieldErrors.email}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700">Personal Phone <span className="text-red-600">*</span></label>
                <input ref={phoneRef} value={phone} onChange={(e)=>setPhone(e.target.value)} className={`w-full border border-zinc-200 px-4 py-3 rounded-lg ${fieldErrors.phone ? "border-red-500" : "focus:border-indigo-500"} transition focus:ring-2 focus:ring-indigo-500`} />
                {fieldErrors.phone && <p className="text-red-600 text-sm mt-1">{fieldErrors.phone}</p>}
              </div>
            <div>
                <label className="block text-sm font-medium text-zinc-700">Target Role <span className="text-red-600">*</span></label>
                <select ref={targetRoleRef} value={targetRole} onChange={(e)=>setTargetRole(e.target.value)} className={`w-full border border-zinc-200 px-4 py-3 rounded-lg ${fieldErrors.targetRole ? "border-red-500" : "focus:border-indigo-500"} transition focus:ring-2 focus:ring-indigo-500`}>
                  <option value="">Choose...</option>
                  <option>Full-Stack Developer</option>
                  <option>Frontend Developer</option>
                  <option>Backend Developer</option>
                  <option>Data Scientist</option>
                  <option>Content Writer</option>
                  <option>Digital Marketing</option>
                </select>
                {fieldErrors.targetRole && <p className="text-red-600 text-sm mt-1">{fieldErrors.targetRole}</p>}
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-zinc-700">Current CTC <span className="text-red-600">*</span></label>
                  <input ref={currentCTCRef} value={currentCTC} onChange={(e)=>setCurrentCTC(e.target.value)} className={`w-full border border-zinc-200 px-4 py-3 rounded-lg ${fieldErrors.currentCTC ? "border-red-500" : "focus:border-indigo-500"} transition focus:ring-2 focus:ring-indigo-500`} />
                  {fieldErrors.currentCTC && <p className="text-red-600 text-sm mt-1">{fieldErrors.currentCTC}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-700">Expected CTC <span className="text-red-600">*</span></label>
                  <input ref={expectedCTCRef} value={expectedCTC} onChange={(e)=>setExpectedCTC(e.target.value)} className={`w-full border border-zinc-200 px-4 py-3 rounded-lg ${fieldErrors.expectedCTC ? "border-red-500" : "focus:border-indigo-500"} transition focus:ring-2 focus:ring-indigo-500`} />
                  {fieldErrors.expectedCTC && <p className="text-red-600 text-sm mt-1">{fieldErrors.expectedCTC}</p>}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700">LinkedIn Link <span className="text-red-600">*</span></label>
                <input ref={linkedinRef} value={linkedin} onChange={(e)=>setLinkedin(e.target.value)} className={`w-full border border-zinc-200 px-4 py-3 rounded-lg ${fieldErrors.linkedin ? "border-red-500" : "focus:border-indigo-500"} transition focus:ring-2 focus:ring-indigo-500`} />
                {fieldErrors.linkedin && <p className="text-red-600 text-sm mt-1">{fieldErrors.linkedin}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700">Total Career Exp <span className="text-red-600">*</span></label>
                <input value={totalCareerExp} onChange={(e)=>setTotalCareerExp(e.target.value)} placeholder="e.g. 5 Years" className={`w-full border border-zinc-200 px-4 py-3 rounded-lg ${fieldErrors.totalCareerExp ? "border-red-500" : "focus:border-indigo-500"} transition focus:ring-2 focus:ring-indigo-500`} />
                {fieldErrors.totalCareerExp && <p className="text-red-600 text-sm mt-1">{fieldErrors.totalCareerExp}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700">Master Resume (PDF) <span className="text-red-600">*</span></label>
                <div ref={resumeWrapRef}>
                  <FileInput label="" onFileChange={setResume} />
                </div>
                {resume && resume.name && <p className="text-sm text-green-600 mt-1">Selected file: {resume.name}</p>}
                {fieldErrors.resume && <p className="text-red-600 text-sm mt-1">{fieldErrors.resume}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700">List of AI frameworks, models implemented, or research links</label>
                <textarea value={githubLinks} onChange={(e)=>setGithubLinks(e.target.value)} className="w-full border border-zinc-200 px-4 py-3 rounded-lg" rows={3} placeholder="e.g. frameworks, links, notes"></textarea>
              </div>
              <div>
                <FileInput label="Attach Proof / Assets (PDF)" onFileChange={setAttachments} />
              </div>
              {attachments && attachments.name && <p className="text-sm text-green-600 mt-1">Selected file: {attachments.name}</p>}
            </div>
          </div>

            <div ref={experiencedPresenceRef} className="mt-4">
            <label className="block text-sm font-medium text-zinc-700">Final Fit - Office Presence <span className="text-red-600">*</span></label>
            <p className="text-sm text-zinc-600 mb-2">Office location: Santhosh Nagar, Hyderabad. Are you comfortable with this?</p>
            <div className="flex gap-4 mt-2">
              <label className="inline-flex items-center gap-2">
                <input type="radio" name="presence_exp" value="ready" checked={experiencedPresence === "ready"} onChange={() => setExperiencedPresence("ready")} />
                Yes, comfortable
              </label>
              <label className="inline-flex items-center gap-2">
                <input type="radio" name="presence_exp" value="constraints" checked={experiencedPresence === "constraints"} onChange={() => setExperiencedPresence("constraints")} />
                I have constraints
              </label>
            </div>
            {fieldErrors.experiencedPresence && <p className="text-red-600 text-sm mt-1">{fieldErrors.experiencedPresence}</p>}
          </div>

          <div ref={experiencedWorkHoursRef} className="mt-4">
            <label className="block text-sm font-medium text-zinc-700">Work Hours <span className="text-red-600">*</span></label>
            <p className="text-sm text-zinc-600 mb-2">Working days: 6 days/week. Timings: 1 PM - 10 PM. Are you comfortable with this?</p>
            <div className="flex gap-4 mt-2">
              <label className="inline-flex items-center gap-2">
                <input type="radio" name="hours_exp" value="aligned" checked={experiencedWorkHours === "aligned"} onChange={() => setExperiencedWorkHours("aligned")} />
                Yes, comfortable
              </label>
              <label className="inline-flex items-center gap-2">
                <input type="radio" name="hours_exp" value="constraints" checked={experiencedWorkHours === "constraints"} onChange={() => setExperiencedWorkHours("constraints")} />
                I have constraints
              </label>
            </div>
            {fieldErrors.experiencedWorkHours && <p className="text-red-600 text-sm mt-1">{fieldErrors.experiencedWorkHours}</p>}
          </div>

          <div className="flex justify-between items-center mt-6">
            <button type="button" onClick={()=>{ setType(""); resetState(); }} className="px-4 py-2 border rounded cursor-pointer transition hover:shadow-sm">Back</button>
            <div>
              <button type="submit" disabled={loading} className="px-6 py-2 bg-black text-white rounded cursor-pointer transition transform hover:scale-[1.02] hover:shadow-lg active:scale-95">
                {loading ? "Submitting..." : "Submit Application"}
              </button>
            </div>
          </div>
        </div>
      </form>
    </>
  );
}


