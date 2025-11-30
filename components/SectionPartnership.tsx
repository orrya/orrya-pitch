// components/SectionPartnership.tsx
import GlowCard from "./GlowCard";
import EchoOrb from "./EchoOrb";

export default function SectionPartnership() {
  return (
    <div className="w-full">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 md:flex-row md:items-center">
        <div className="md:w-7/12">
          <GlowCard accent="gold">
            <p className="text-[11px] font-semibold tracking-[0.26em] text-amber-200/90 uppercase">
              Partnership round · Pre-seed
            </p>

            <p className="mt-3 text-xl sm:text-2xl font-semibold text-slate-50">
              Opening a small pre-seed round to bring in the right partner.
            </p>

            <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-slate-200/90">
              Funding will be used to accelerate engineering, ship MU globally,
              deepen the intelligence engine, and expand distribution across
              Microsoft 365 organisations.
            </p>

            <div className="mt-4 grid gap-2 text-sm sm:text-[15px] text-slate-200/90">
              <p>• Simple structure, designed for speed.</p>
              <p>
                • Looking for a{" "}
                <span className="font-medium">technical investor-partner</span>{" "}
                with SaaS or operational experience.
              </p>
              <p>
                • Speaking with a very small number of people who understand the
                category —{" "}
                <span className="font-medium text-amber-200">
                  the quiet intelligence layer above email and calendar.
                </span>
              </p>
            </div>

            <p className="mt-4 text-[11px] text-slate-400/85">
              If there&apos;s a fit, we move quickly. The scarce resource here
              isn&apos;t capital — it&apos;s the category we can define together.
            </p>
          </GlowCard>
        </div>

        <div className="flex md:w-5/12 justify-center">
          <EchoOrb tint="gold" className="w-80 h-80" />
        </div>
      </div>
    </div>
  );
}
