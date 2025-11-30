// components/SectionProduct.tsx
import GlowCard from "./GlowCard";
import { EchoJarBadge } from "./EchoJarBadge";

export default function SectionProduct() {
  return (
    <div className="w-full">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 md:grid-cols-2 md:gap-12">

        {/* LEFT COLUMN */}
        <GlowCard accent="default">
          <p className="text-[11px] font-semibold tracking-[0.26em] text-slate-300/80 uppercase">
            The product · Quiet command centre
          </p>

          <p className="mt-3 text-xl sm:text-2xl font-semibold text-slate-50">
            The first quiet intelligence layer above email and calendar.
          </p>

          <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-slate-200/90">
            Echo acts as a behavioural OS on top of your Microsoft 365 stack —
            reading email, calendar and daily patterns, then reshaping your day
            around deep work instead of noise.
          </p>
        </GlowCard>

        {/* RIGHT COLUMN */}
        <GlowCard accent="blue">
          <p className="text-[11px] font-semibold tracking-[0.26em] text-slate-300/80 uppercase">
            Feature System · What Echo does
          </p>

          <div className="mt-3 grid gap-5 text-sm sm:text-[15px] text-slate-200/90">
            <div>
              <p className="font-semibold text-slate-50">
                1. Dashboard — Quiet command centre
              </p>
              <p className="mt-1 text-slate-300/90">
                Summary, calendar work story, signals and email intelligence in
                one calm space.
              </p>
            </div>

            <div>
              <p className="font-semibold text-slate-50">2. Email Intelligence</p>
              <p className="mt-1 text-slate-300/90">
                Three lanes (Action / Follow-up / Noise). Focus mode. One-click
                clear & reply.
              </p>
            </div>

            <div>
              <p className="font-semibold text-slate-50">3. AM/PM Summaries</p>
              <p className="mt-1 text-slate-300/90">
                Calm digests twice a day — highlighting wins, strains and themes.
              </p>
            </div>

            <div>
              <p className="font-semibold text-slate-50">
                4. Calendar Intelligence (EchoCalendar)
              </p>
              <p className="mt-1 text-slate-300/90">
                Noise scoring, deep-work windows, fragmentation, context switching,
                and <span className="font-medium text-emerald-300">
                  defend-this-block
                </span>.
              </p>
            </div>

            <div>
              <p className="font-semibold text-slate-50 flex items-center gap-2">
                5. <EchoJarBadge /> — Work psyche engine
              </p>
              <p className="mt-1 text-slate-300/90">
                Patterns, stress signals, personas, themes, and cognitive load —
                a first of its kind behavioural OS.
              </p>
            </div>
          </div>
        </GlowCard>
      </div>
    </div>
  );
}
