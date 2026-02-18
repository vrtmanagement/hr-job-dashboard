 "use client";
import React, { useRef, useEffect } from "react";
import FileInput from "./FileInput";

export default function FresherForm(props) {
  const {
    fullName, setFullName, email, setEmail, phone, setPhone,
    targetRole, setTargetRole, previousStipend, setPreviousStipend,
    expectedStipend, setExpectedStipend, linkedin, setLinkedin,
    pastInternTenure, setPastInternTenure, resume, setResume,
    attachments, setAttachments, highlight, setHighlight,
    fresherPresence, setFresherPresence, fresherWorkHours, setFresherWorkHours,
    fieldErrors, loading, handleSubmit, setType, resetState, checkUniqueField
  } = props;

  // refs for important fields to scroll/focus on validation errors
  const fullNameRef = useRef(null);
  const emailRef = useRef(null);
  const phoneRef = useRef(null);
  const targetRoleRef = useRef(null);
  const linkedinRef = useRef(null);
  const resumeWrapRef = useRef(null);
  const fresherPresenceRef = useRef(null);
  const fresherWorkHoursRef = useRef(null);

  useEffect(() => {
    if (!fieldErrors || Object.keys(fieldErrors).length === 0) return;
    const order = ["fullName", "email", "phone", "targetRole", "linkedin", "resume", "fresherPresence", "fresherWorkHours"];
    for (const key of order) {
      if (fieldErrors[key]) {
        const refMap = {
          fullName: fullNameRef,
          email: emailRef,
          phone: phoneRef,
          targetRole: targetRoleRef,
          linkedin: linkedinRef,
          resume: resumeWrapRef,
          fresherPresence: fresherPresenceRef,
          fresherWorkHours: fresherWorkHoursRef,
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
    <form onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 gap-5">
        <div className="p-6 bg-white rounded-2xl border border-zinc-100 shadow-sm">
          <h3 className="font-semibold text-zinc-900 mb-2">Candidate Information</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-zinc-700">Full Name <span className="text-red-600">*</span></label>
                <input ref={fullNameRef} value={fullName} onChange={(e)=>setFullName(e.target.value)} className={`w-full border border-zinc-200 px-4 py-3 rounded-lg transition focus:ring-2 focus:ring-indigo-500 focus:outline-none ${fieldErrors.fullName ? "border-red-500" : "focus:border-indigo-500"}`} />
              {fieldErrors.fullName && <p className="text-red-600 text-sm mt-1">{fieldErrors.fullName}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-700">Personal Email <span className="text-red-600">*</span></label>
              <input ref={emailRef} type="email" value={email} onChange={(e)=>setEmail(e.target.value)} onBlur={()=>checkUniqueField("email", email)} placeholder="email@example.com" className={`w-full border border-zinc-200 px-4 py-3 rounded-lg transition focus:ring-2 focus:ring-indigo-500 focus:outline-none ${fieldErrors.email ? "border-red-500" : "focus:border-indigo-500"}`} />
              {fieldErrors.email && <p className="text-red-600 text-sm mt-1">{fieldErrors.email}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-700">Personal Phone <span className="text-red-600">*</span></label>
                  <input ref={phoneRef} value={phone} onChange={(e)=>setPhone(e.target.value)} onBlur={()=>checkUniqueField("phone", phone)} placeholder="+91 XXX XXX XXXX" className={`w-full border border-zinc-200 px-4 py-3 rounded-lg transition focus:ring-2 focus:ring-indigo-500 focus:outline-none ${fieldErrors.phone ? "border-red-500" : "focus:border-indigo-500"}`} />
              {fieldErrors.phone && <p className="text-red-600 text-sm mt-1">{fieldErrors.phone}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-700">Target Role <span className="text-red-600">*</span></label>
          <select ref={targetRoleRef} value={targetRole} onChange={(e)=>setTargetRole(e.target.value)} className={`w-full border border-zinc-200 px-4 py-3 rounded-lg transition focus:ring-2 focus:ring-indigo-500 focus:outline-none ${fieldErrors.targetRole ? "border-red-500" : "focus:border-indigo-500"}`}>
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
                <label className="block text-sm font-medium text-zinc-700">Previous Stipend</label>
                <input value={previousStipend} onChange={(e)=>setPreviousStipend(e.target.value)} className="w-full border border-zinc-200 px-4 py-3 rounded-lg transition focus:ring-2 focus:ring-indigo-500 focus:outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700">Expected Stipend</label>
                <input value={expectedStipend} onChange={(e)=>setExpectedStipend(e.target.value)} className="w-full border border-zinc-200 px-4 py-3 rounded-lg transition focus:ring-2 focus:ring-indigo-500 focus:outline-none" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-700">LinkedIn Link <span className="text-red-600">*</span></label>
              <input value={linkedin} onChange={(e)=>setLinkedin(e.target.value)} placeholder="Full URL" className={`w-full border border-zinc-200 px-4 py-3 rounded-lg transition focus:ring-2 focus:ring-indigo-500 focus:outline-none ${fieldErrors.linkedin ? "border-red-500" : "focus:border-indigo-500"}`} />
              {fieldErrors.linkedin && <p className="text-red-600 text-sm mt-1">{fieldErrors.linkedin}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-700">PAST INTERN TENURE (Months)</label>
              <input value={pastInternTenure} onChange={(e)=>setPastInternTenure(e.target.value)} className="w-full border border-zinc-200 px-4 py-3 rounded-lg transition focus:ring-2 focus:ring-indigo-500 focus:outline-none" />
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
              <label className="block text-sm font-medium text-zinc-700">Highlight your expertise and share portfolio links</label>
              <textarea value={highlight} onChange={(e)=>setHighlight(e.target.value)} className="w-full border border-zinc-200 px-4 py-3 rounded-lg transition focus:ring-2 focus:ring-indigo-500 focus:outline-none" rows={4} placeholder="Detail your impact..."></textarea>
            </div>
            <div>
              <FileInput label="Attach Proof / Assets (PDF)" onFileChange={setAttachments} />
              {attachments && attachments.name && <p className="text-sm text-green-600 mt-1">Selected file: {attachments.name}</p>}
            </div>
          </div>
        </div>

        <div className="p-4 rounded-lg bg-zinc-50/60 border border-zinc-100">
          <label className="block text-sm font-medium text-zinc-700">Office Presence <span className="text-red-600">*</span></label>
          <p className="text-sm text-zinc-600 mb-2">Office location: Santhosh Nagar, Hyderabad. Are you comfortable with this?</p>
          <div ref={fresherPresenceRef} className="flex gap-4 mt-2">
            <label className="inline-flex items-center gap-2">
              <input type="radio" name="presence" value="ready" checked={fresherPresence === "ready"} onChange={() => setFresherPresence("ready")} />
              Yes, comfortable
            </label>
            <label className="inline-flex items-center gap-2">
              <input type="radio" name="presence" value="constraints" checked={fresherPresence === "constraints"} onChange={() => setFresherPresence("constraints")} />
              I have constraints
            </label>
          </div>
          {fieldErrors.fresherPresence && <p className="text-red-600 text-sm mt-1">{fieldErrors.fresherPresence}</p>}
        </div>

        <div className="p-4 rounded-lg bg-white/60 border border-zinc-100">
          <label className="block text-sm font-medium text-zinc-700">Work Hours <span className="text-red-600">*</span></label>
          <p className="text-sm text-zinc-600 mb-2">Working days: 6 days/week. Timings: 1 PM - 10 PM. Are you comfortable with this?</p>
          <div ref={fresherWorkHoursRef} className="flex gap-4 mt-2">
            <label className="inline-flex items-center gap-2">
              <input type="radio" name="hours" value="aligned" checked={fresherWorkHours === "aligned"} onChange={() => setFresherWorkHours("aligned")} />
              Yes, comfortable
            </label>
            <label className="inline-flex items-center gap-2">
              <input type="radio" name="hours" value="constraints" checked={fresherWorkHours === "constraints"} onChange={() => setFresherWorkHours("constraints")} />
              I have constraints
            </label>
          </div>
          {fieldErrors.fresherWorkHours && <p className="text-red-600 text-sm mt-1">{fieldErrors.fresherWorkHours}</p>}
        </div>

        <div className="flex justify-between items-center mt-6">
          <button type="button" onClick={()=>{ setType(""); resetState(); }} className="px-4 py-2 border rounded-lg cursor-pointer transition hover:shadow-sm">Back</button>
          <div>
            <button type="submit" disabled={loading} className="px-6 py-2 bg-black text-white rounded-lg cursor-pointer transition transform hover:scale-[1.02] hover:shadow-lg active:scale-95">
              {loading ? "Submitting..." : "Submit Application"}
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}


