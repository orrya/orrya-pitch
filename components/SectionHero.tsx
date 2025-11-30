// components/SectionHero.tsx
import Image from "next/image";

export default function SectionHero() {
  // SectionPanel already handles centering + full-screen.
  // Here we only handle typography & width.
  return (
    <div className="w-full max-w-3xl mx-auto pl-4 sm:pl-10">
      {/* Logo + eyebrow */}
      <div className="flex items-center gap-3 mb-8">
        <div className="relative h-14 w-14">
          <Image
            src="/orrya-logo.png"
            alt="Orrya logo"
            fill
            className="object-contain drop-shadow-[0_0_18px_rgba(255,255,255,0.35)]"
          />
        </div>
        <p className="text-[11px] tracking-[0.28em] uppercase text-slate-300/90">
          Orrya · Quiet Intelligence
        </p>
      </div>

      {/* Headline */}
      <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-semibold leading-tight text-white">
        Quiet tools for{" "}
        <span className="bg-[linear-gradient(120deg,#f9a8ff,#c4b5fd,#38bdf8)] bg-clip-text text-transparent">
          louder thinking.
        </span>
      </h1>

      {/* Body */}
      <p className="mt-5 text-sm sm:text-base text-slate-200/90 max-w-xl leading-relaxed">
        Echo is the first Orrya companion. It sits above your inbox and
        calendar, understands what truly matters, and quietly reshapes your day
        around a handful of high-signal conversations.
      </p>

      <p className="mt-4 text-xs text-slate-400">
        Already working on Microsoft 365 — deployable inside teams within weeks.
      </p>
    </div>
  );
}
