"use client";

export default function PageBackground({ variant = "home" }) {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#F8FAFC]">
      <div
        className="absolute inset-0 opacity-60"
        style={{ backgroundImage: "url(/bg-pattern.svg)", backgroundSize: "220px 220px" }}
      />
      {variant === "form" && (
        <div
          className="absolute inset-0 opacity-70"
          style={{ backgroundImage: "url(/bg-form.svg)", backgroundSize: "cover", backgroundPosition: "top" }}
        />
      )}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,rgba(203,28,30,0.05),transparent)]" />
      <div className="absolute -right-40 top-0 h-[500px] w-[500px] rounded-full bg-[#cb1c1e]/[0.03] blur-3xl" />
      <div className="absolute -left-32 bottom-0 h-[400px] w-[400px] rounded-full bg-[#cb1c1e]/[0.02] blur-3xl" />
    </div>
  );
}
