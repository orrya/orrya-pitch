// components/SectionCloser.tsx
export default function SectionCloser() {
  return (
    <div className="flex h-full items-center">
      <div className="space-y-6 max-w-2xl">
        <div>
          <p className="text-[11px] tracking-[0.24em] text-slate-300/80 uppercase">
            Vision
          </p>
          <h2 className="mt-2 text-2xl sm:text-3xl font-semibold text-white">
            A quieter way to work, so people can live louder at home.
          </h2>
        </div>

        <p className="text-sm text-slate-200/90 leading-relaxed">
          Orrya is not just productivity software. It’s a quieter way to work so
          people can live louder at home. Built from real struggle — now built
          for the world.
        </p>

        <p className="text-sm text-slate-200/90 leading-relaxed">
          This didn’t start as a startup idea. It started as survival — a way to
          deal with overwhelming mental load. If Orrya can give people clarity,
          calm, and more time with their families… that’s a company worth
          building.
        </p>

        <div className="rounded-2xl border border-fuchsia-500/60 bg-fuchsia-500/5 px-4 py-4 text-xs text-fuchsia-100 shadow-[0_18px_40px_rgba(111,66,193,0.6)]">
          <p className="text-[11px] uppercase tracking-[0.18em] text-fuchsia-300 mb-1">
            The partner
          </p>
          <p>
            With the right partner, Orrya can become a category-defining brand —
            the quiet intelligence layer that sits above how the world works.
          </p>
        </div>
      </div>
    </div>
  );
}
