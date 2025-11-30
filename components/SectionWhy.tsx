// components/SectionWhy.tsx
import GlowCard from "./GlowCard";
import EchoOrb from "./EchoOrb";

export default function SectionWhy() {
  return (
    <div className="w-full">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 md:flex-row md:items-center">
        <div className="md:w-7/12">
          <GlowCard accent="blue">
            <p className="text-[11px] font-semibold tracking-[0.26em] text-slate-300/80 uppercase">
              Built from a personal battle with mental load
            </p>

            <p className="mt-3 text-xl sm:text-2xl font-semibold text-slate-50">
              Orrya started in one of the hardest chapters of my life.
            </p>

            <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-slate-200/90">
              The name itself — <span className="font-medium">Orrya</span> — means
              "Origin Rooted in Remembering You Always”, a private dedication to my son. That period reshaped how I see work, time,
              responsibility, and the toll modern work takes on the mind.
            </p>

            <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-slate-200/90">
              We are drowning in emails, meetings, notifications, and hidden
              mental bookkeeping. It doesn’t have to be this way. Orrya is built
              to give people{" "}
              <span className="font-medium text-sky-300">quiet at work</span>, so
              they can have louder moments at home.
            </p>

            <p className="mt-5 text-[11px] text-slate-400/85">
              Orrya wasn’t a startup idea. It was a necessity. Then it became a
              mission.
            </p>
          </GlowCard>
        </div>

        <div className="flex md:w-5/12 justify-center">
          <EchoOrb tint="violet" className="w-80 h-80" />
        </div>
      </div>
    </div>
  );
}
