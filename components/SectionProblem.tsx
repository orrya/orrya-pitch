// components/SectionProblem.tsx
import GlowCard from "./GlowCard";
import EchoOrb from "./EchoOrb";

export default function SectionProblem() {
  return (
    <div className="w-full">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 md:flex-row md:items-center">
        <div className="md:w-7/12">
          <GlowCard accent="default">
            <p className="text-[11px] font-semibold tracking-[0.26em] text-slate-300/80 uppercase">
              Work is noisier than ever
            </p>

            <p className="mt-3 text-xl sm:text-2xl font-semibold text-slate-50">
              The hidden cost of modern work is a cognitive drag.
            </p>

            <div className="mt-4 grid gap-2 text-sm sm:text-[15px] text-slate-200/90">
              <p>• The average knowledge worker receives 121+ emails per day.</p>
              <p>• Managers spend 6–10 hours/week inside their inbox.</p>
              <p>• Executives lose 10–15+ hours/week just reading &amp; replying.</p>
              <p>
                • The average person context-switches{" "}
                <span className="font-medium text-sky-300">
                  300+ times per day
                </span>{" "}
                — destroying 20–30% of available cognitive capacity.
              </p>
            </div>

            <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-slate-200/90">
              Noise destroys deep work, increases stress, and drags productivity
              down. Orrya’s job is simple:{" "}
              <span className="font-medium text-sky-300">
                reduce the noise, reveal the signal
              </span>
              , and reshape your day around what actually matters.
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
