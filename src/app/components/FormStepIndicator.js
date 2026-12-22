"use client";

export default function FormStepIndicator({ steps, currentStep }) {
  return (
    <div className="w-full shrink-0 animate-fade-in">
      <div className="mb-3 flex items-center justify-between gap-3 sm:mb-4">
        <p className="text-xs font-semibold text-[#E11D2E]">
          Step {currentStep + 1} of {steps.length}
        </p>
        <p className="truncate text-right text-xs font-medium text-[#6B7280] sm:text-sm">
          {steps[currentStep]?.title}
        </p>
      </div>
      <div className="flex gap-1.5 sm:gap-2">
        {steps.map((step, i) => {
          const done = i < currentStep;
          const active = i === currentStep;
          return (
            <div key={step.id} className="flex-1">
              <div className="h-1.5 overflow-hidden rounded-full bg-[#E5E7EB] sm:h-2">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    done || active ? "progress-fill-premium" : "bg-transparent"
                  }`}
                  style={{ width: done ? "100%" : active ? "100%" : "0%" }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function getWizardSteps(type) {
  const steps = [
    {
      id: "experience",
      title: "Experience Level",
      shortLabel: "Experience",
      subtitle: "This helps us show the right questions for your profile",
    },
    {
      id: "personal",
      title: "Personal Information",
      shortLabel: "Personal",
      subtitle: "Your contact details and resume",
    },
  ];

  if (type === "fresher") {
    steps.push({
      id: "details",
      title: "Additional Details",
      shortLabel: "Details",
    });
  } else if (type === "experienced") {
    steps.push({
      id: "professional",
      title: "Professional Details",
      shortLabel: "Professional",
      subtitle: "Compensation and career background",
    });
    steps.push({
      id: "references",
      title: "Reference Check",
      shortLabel: "References",
      subtitle: "Background Verification is done before giving the final interview and offer",
    });
  }

  if (type === "fresher" || type === "experienced") {
    steps.push({
      id: "availability",
      title: "Availability & Fit",
      shortLabel: "Availability",
      subtitle: "Office location and work schedule preferences",
    });
  }

  return steps;
}

export const STEP_FIELD_MAP = {
  experience: ["formType"],
  personal: ["fullName", "email", "phone", "targetRole", "linkedin", "resume"],
  details: ["expectedStipend"],
  professional: ["currentCTC", "expectedCTC", "totalCareerExp"],
  references: [
    "reportingManager",
    "reportingManagerDirectPhone",
    "reportingManagerTitle",
    "reportingManagerWorkEmail",
    "hrDept",
    "hrDeptPhone",
    "hrDeptTitle",
    "hrDeptEmail",
  ],
  availability: [
    "fresherPresence", "fresherWorkHours", "experiencedPresence", "experiencedWorkHours",
    "fresherPresenceDetails", "fresherWorkHoursDetails", "experiencedPresenceDetails", "experiencedWorkHoursDetails",
  ],
};

export function getStepIndexForField(fieldKey, type) {
  const steps = getWizardSteps(type);
  for (let i = 0; i < steps.length; i++) {
    const fields = STEP_FIELD_MAP[steps[i].id] || [];
    if (fields.includes(fieldKey)) return i;
  }
  return 0;
}
