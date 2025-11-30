// components/SectionBusiness.tsx
import GlowCard from "./GlowCard";
import EchoOrb from "./EchoOrb";

export default function SectionBusiness() {
  return (
    <div className="w-full">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 md:flex-row md:items-center">
        <div className="md:w-7/12">
          <GlowCard accent="default">
            <p className="text-[11px] font-semibold tracking-[0.26em] text-slate-300/80 uppercase">
              Business model · Built for Microsoft 365
            </p>

            <p className="mt-3 text-xl sm:text-2xl font-semibold text-slate-50">
              Simple, SaaS, and ready for team rollouts.
            </p>

            <div className="mt-4 space-y-3 text-sm sm:text-[15px] text-slate-200/90">
              <p>
                • Solo users at{" "}
                <span className="font-medium text-slate-50">£15/month</span>{" "}
                (Superhuman charges ~£30).
              </p>
              <p>
                • At scale:{" "}
                <span className="font-medium text-slate-50">
                  £8–£12 per seat
                </span>{" "}
                for teams.
              </p>
              <p>
                • Built specifically for{" "}
                <span className="font-medium text-sky-300">
                  Microsoft 365 organisations — 345M+ paid seats
                </span>
                , with a clear path from individual users → team adoption →
                enterprise rollouts.
              </p>
              <p>
                • If a manager deploys Orrya to 100 people:{" "}
                <span className="font-medium">
                  £15 × 100 × 12 = £18,000 ARR immediately.
                </span>
              </p>
            </div>

            <p className="mt-4 text-[11px] text-slate-400/85">
              Clear path from solo operators to executive teams, then entire
              organisations — all on top of infrastructure they already pay for.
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
