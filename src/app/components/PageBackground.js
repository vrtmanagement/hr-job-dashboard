"use client";

export default function PageBackground({ variant = "home" }) {
  if (variant === "home") {
    return (
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#FAFBFC]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_-10%,rgba(211,29,36,0.07),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_100%_100%,rgba(11,27,50,0.03),transparent_55%)]" />
      </div>
    );
  }

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#F7F8FA]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_80%_10%,rgba(225,29,46,0.06),transparent)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#ffffff_0%,transparent_30%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(225,29,46,0.04),transparent_55%)]" />
    </div>
  );
}
