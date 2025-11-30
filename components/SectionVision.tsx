// components/SectionVision.tsx
import GlowCard from "./GlowCard";
import EchoOrb from "./EchoOrb";

export default function SectionVision() {
  return (
    <div className="w-full">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 md:flex-row md:items-center">
        <div className="md:w-7/12">
          <GlowCard accent="default">
            <p className="text-[11px] font-semibold tracking-[0.26em] text-slate-300/80 uppercase">
              Vision · The quiet intelligence layer
            </p>

            <p className="mt-3 text-xl sm:text-2xl font-semibold text-slate-50">
              Work should be quiet so life can be loud.
            </p>

            <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-slate-200/90">
              Orrya is not just productivity software. It&apos;s a quieter way
              to work so people can live louder at home — built from real
              struggle, now built for the world.
            </p>

            <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-slate-200/90">
              This didn&apos;t start as a startup idea. It started as survival —
              a way to deal with overwhelming mental load. If Orrya can give
              people clarity, calm, and more time with their families, that&apos;s
              a company worth building.
            </p>

            <p className="mt-4 text-[11px] text-slate-400/85">
              With the right partner, we can build Orrya into a category-defining
              brand: the quiet intelligence layer that sits above the world&apos;s
              work.
            </p>
          </GlowCard>
        </div>

        <div className="flex md:w-5/12 justify-center">
          <EchoOrb tint="blue" className="w-80 h-80" />
        </div>
      </div>
    </div>
  );
}
