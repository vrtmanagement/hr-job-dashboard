"use client";

export default function FresherDetails({
  previousStipend,
  setPreviousStipend,
  expectedStipend,
  setExpectedStipend,
  pastInternTenure,
  setPastInternTenure,
  highlight,
  setHighlight,
}) {
  const inputClass =
    "w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 transition placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20";

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">Previous Stipend</label>
          <input
            value={previousStipend}
            onChange={(e) => setPreviousStipend(e.target.value)}
            placeholder="e.g. ₹15,000/month"
            className={inputClass}
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">Expected Stipend</label>
          <input
            value={expectedStipend}
            onChange={(e) => setExpectedStipend(e.target.value)}
            placeholder="e.g. ₹20,000/month"
            className={inputClass}
          />
        </div>
      </div>
      <div>
        <label className="mb-1.5 block text-sm font-medium text-slate-700">Past Intern Tenure (months)</label>
        <input
          value={pastInternTenure}
          onChange={(e) => setPastInternTenure(e.target.value)}
          placeholder="e.g. 6"
          className={inputClass}
        />
      </div>
      <div>
        <label className="mb-1.5 block text-sm font-medium text-slate-700">
          Highlight your expertise & portfolio links
        </label>
        <textarea
          value={highlight}
          onChange={(e) => setHighlight(e.target.value)}
          rows={4}
          placeholder="Share projects, skills, and links that showcase your work..."
          className={`${inputClass} resize-y min-h-[100px]`}
        />
      </div>
    </div>
  );
}
