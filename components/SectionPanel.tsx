// components/SectionPanel.tsx
import React from "react";

export default function SectionPanel({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#020617]">
      {/* Big background gradient bloom */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(88,28,135,0.55)_0,_#020617_55%,_#000_100%)] opacity-90" />

      {/* Orb glows (you said you want orbs on all pages) */}
      <div className="pointer-events-none absolute -bottom-40 right-[-10%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,_rgba(56,189,248,0.55),_transparent_60%)] blur-3xl opacity-70" />
      <div className="pointer-events-none absolute -top-40 left-[-10%] h-[320px] w-[320px] rounded-full bg-[radial-gradient(circle,_rgba(168,85,247,0.35),_transparent_60%)] blur-3xl opacity-60" />

      <div className="relative mx-auto flex h-full max-w-5xl items-center px-6 sm:px-10">
        {children}
      </div>
    </div>
  );
}
