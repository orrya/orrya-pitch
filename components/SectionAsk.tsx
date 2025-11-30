// components/SectionAsk.tsx
export default function SectionAsk() {
  return (
    <div className="flex h-full items-center">
      <div className="space-y-6 w-full max-w-3xl">
        <div>
          <p className="text-[11px] tracking-[0.24em] text-slate-300/80 uppercase">
            The raise
          </p>
          <h2 className="mt-2 text-2xl sm:text-3xl font-semibold text-white">
            Raising £300k to move fast.
          </h2>
          <p className="mt-2 text-xs text-slate-400">
            Capital to turn a working prototype into a category-defining
            product.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 text-xs">
          <div className="rounded-2xl border border-slate-700/80 bg-slate-950/80 px-4 py-4">
            <p className="text-[11px] uppercase tracking-[0.18em] text-slate-400 mb-1">
              Use of funds
            </p>
            <ul className="space-y-1 text-slate-200/90">
              <li>• Full-time founder runway.</li>
              <li>• Hiring 1–2 engineers.</li>
              <li>• AI optimisation &amp; infra.</li>
              <li>• Microsoft partnership &amp; distribution.</li>
              <li>• Launch, scale, and enterprise onboarding.</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-sky-500/70 bg-sky-500/5 px-4 py-4">
            <p className="text-[11px] uppercase tracking-[0.18em] text-sky-300 mb-1">
              Target valuation
            </p>
            <p className="text-slate-50 text-lg font-semibold">
              £2.5M – £3.5M pre-seed
            </p>
            <p className="mt-2 text-[11px] text-slate-200/90">
              Credible for where the product is today — with room to grow
              towards a £5M+ story as the intelligence layer matures.
            </p>
          </div>
        </div>

        <p className="text-xs text-slate-300/90">
          “I&apos;m raising £300k to go full time, ship MU globally, expand the
          intelligence engine, and bring Orrya to market. I&apos;m looking for a
          technical investor and partner who sees the category we can own.”
        </p>
      </div>
    </div>
  );
}
