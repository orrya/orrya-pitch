// components/GlowCard.tsx
import React from "react";

type GlowCardProps = {
  children: React.ReactNode;
  accent?: "default" | "gold" | "blue" | "pink";
  className?: string;
};

export default function GlowCard({
  children,
  accent = "default",
  className = "",
}: GlowCardProps) {
  let accentClasses = "";

  if (accent === "gold") {
    accentClasses =
      "border-amber-400/60 shadow-[0_0_60px_rgba(245,158,11,0.50)]";
  } else if (accent === "blue") {
    accentClasses =
      "border-sky-400/50 shadow-[0_0_60px_rgba(56,189,248,0.45)]";
  } else if (accent === "pink") {
    accentClasses =
      "border-fuchsia-400/50 shadow-[0_0_60px_rgba(217,70,239,0.45)]";
  } else {
    accentClasses = "border-white/10 shadow-[0_0_60px_rgba(15,23,42,0.9)]";
  }

  return (
    <div
      className={`relative overflow-hidden rounded-3xl border bg-slate-950/85 px-6 py-6 sm:px-8 sm:py-7 backdrop-blur-2xl ${accentClasses} ${className}`}
    >
      {/* subtle inner sheen */}
      <div className="pointer-events-none absolute inset-0 rounded-3xl bg-[radial-gradient(circle_at_0%_0%,rgba(255,255,255,0.12),transparent_55%),radial-gradient(circle_at_80%_120%,rgba(56,189,248,0.25),transparent_60%)] opacity-70" />
      <div className="relative">{children}</div>
    </div>
  );
}
