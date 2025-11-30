// components/SectionTraction.tsx
import GlowCard from "./GlowCard";
import EchoOrb from "./EchoOrb";

export default function SectionTraction() {
  return (
    <div className="w-full">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 md:flex-row md:items-center">
        <div className="md:w-7/12">
          <GlowCard accent="blue">
            <p className="text-[11px] font-semibold tracking-[0.26em] text-slate-300/80 uppercase">
              Traction · Built end-to-end in under 4 weeks
            </p>

            <p className="mt-3 text-xl sm:text-2xl font-semibold text-slate-50">
              Velocity and taste from a solo builder — already shipping a working
              system on top of Microsoft 365.
            </p>

            <div className="mt-4 grid gap-2 text-sm sm:text-[15px] text-slate-200/90 sm:grid-cols-2">
              <ul className="space-y-1">
                <li>• Full portal with multi-page UX.</li>
                <li>• Email intelligence system with live bands.</li>
                <li>• AM/PM summary engine.</li>
                <li>• Calendar analytics engine (EchoCalendar).</li>
                <li>• EchoJar v1 — the work psyche engine.</li>
              </ul>
              <ul className="space-y-1">
                <li>• Real-time database sync.</li>
                <li>• Automated AI processes.</li>
                <li>• Clean design system across the portal.</li>
                <li>• Auth, security, and ready for market website.</li>
              </ul>
            </div>

            <p className="mt-4 text-[11px] text-slate-400/85">
              Not mockups. Fully working system: auth, AI, database,
              multi-page UX, summary engine, calendar engine, EchoJar — all built
              in four weeks while working full-time.
            </p>
          </GlowCard>
        </div>

        <div className="flex md:w-5/12 justify-center">
          <EchoOrb tint="teal" className="w-80 h-80" />
        </div>
      </div>
    </div>
  );
}
