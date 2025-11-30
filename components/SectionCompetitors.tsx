// components/SectionCompetitors.tsx
import GlowCard from "./GlowCard";
import { EchoJarBadge } from "./EchoJarBadge";

export default function SectionCompetitors() {
  return (
    <div className="w-full">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 md:grid-cols-2 md:gap-12">

        {/* LEFT COLUMN */}
        <GlowCard accent="default">
          <p className="text-[11px] font-semibold tracking-[0.26em] text-slate-300/80 uppercase">
            How Orrya compares to the industry
          </p>

          <p className="mt-3 text-xl sm:text-2xl font-semibold text-slate-50">
            Not an email client.  
            Not a calendar app.  
            An intelligence layer.
          </p>

          <p className="mt-4 text-sm sm:text-[15px] text-slate-200/90">
            Productivity is a £50B+ market — but no one owns the behavioural,
            cognition-aware layer above everyday tools. Orrya defines it.
          </p>

          <p className="mt-3 text-sm sm:text-[15px] font-medium text-slate-200/90">
            The difference:
          </p>
          <p className="mt-1 text-sm text-slate-300/90">
            <span className="text-slate-50 font-medium">Superhuman</span> is fast.  
            <span className="text-slate-50 font-medium ml-2">Motion</span> is structured.  
            <span className="text-slate-50 font-medium ml-2">Reclaim</span> is automated.  
            <br />
            <span className="text-sky-300 font-medium">
              Orrya is intelligent.
            </span>
          </p>

          <p className="mt-4 text-sm sm:text-[15px] text-slate-200/90">
            No competitor combines{" "}
            <span className="font-medium">email + calendar + reflection + work-psyche analysis</span>{" "}
            into one quiet layer.  
            EchoJar is the first behavioural OS for modern work.
          </p>
        </GlowCard>

        {/* RIGHT COLUMN */}
<GlowCard accent="blue">
  <div className="overflow-hidden rounded-2xl border border-slate-700/70 bg-slate-900/60">
    
    {/* HEADER */}
    <div className="grid grid-cols-[1fr_1.4fr_1.6fr_0.7fr] gap-4 border-b border-slate-700/70 bg-slate-900/80 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-300/80">
      <span>Product</span>
      <span>What they do</span>
      <span>What they lack</span>
      <span className="text-right pr-1">Valuation</span>
    </div>

    {/* ROWS */}
    <div className="divide-y divide-slate-800/80 text-xs sm:text-[13px] text-slate-200/90">

      <div className="grid grid-cols-[1fr_1.4fr_1.6fr_0.7fr] gap-4 px-4 py-3">
        <span className="font-medium text-slate-50">Super
            Human</span>
        <span>Fast, keyboard-driven email client.</span>
        <span>No intelligence, no summaries, no behavioural engine.</span>
        <span className="text-right pr-1">$600m</span>
      </div>

      <div className="grid grid-cols-[1fr_1.4fr_1.6fr_0.7fr] gap-4 px-4 py-3">
        <span className="font-medium text-slate-50">Motion</span>
        <span>Automated scheduling.</span>
        <span>No email intelligence, no daily signals.</span>
        <span className="text-right pr-1">$150m+</span>
      </div>

      <div className="grid grid-cols-[1fr_1.4fr_1.6fr_0.7fr] gap-4 px-4 py-3">
        <span className="font-medium text-slate-50">Reclaim.ai</span>
        <span>Time-blocking & adaptive calendar.</span>
        <span>No behavioural analysis or work psyche engine.</span>
        <span className="text-right pr-1">$40m+</span>
      </div>

      <div className="grid grid-cols-[1fr_1.4fr_1.6fr_0.7fr] gap-4 px-4 py-3">
        <span className="font-medium text-slate-50">Notion</span>
        <span>Notes & documents.</span>
        <span>Not an intelligence layer.</span>
        <span className="text-right pr-1">$10B</span>
      </div>

    </div>
  </div>
</GlowCard>

      </div>
    </div>
  );
}
