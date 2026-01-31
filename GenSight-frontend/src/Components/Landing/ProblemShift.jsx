export default function ProblemShift() {
  return (
    <section className="flex-1 py-20 px-6">
      <div className="grid gap-6">

        {/* SEO Card */}
        <div className="group relative bg-slate-900/60 border border-slate-800 rounded-xl p-6 transition hover:shadow-[0_0_30px_rgba(148,163,184,0.15)]">
          <h2 className="text-xl font-semibold text-slate-300">
            Old World: SEO
          </h2>
          <p className="mt-3 text-slate-400 text-sm">
            Keywords, crawlers, and waiting for traffic.
          </p>
        </div>

        {/* GEO Card */}
        <div className="group relative bg-slate-900/70 border border-blue-500/40 rounded-xl p-6 transition hover:shadow-[0_0_40px_rgba(59,130,246,0.35)]">
          <h2 className="text-xl font-semibold text-blue-400">
            New World: GEO
          </h2>
          <p className="mt-3 text-slate-300 text-sm">
            Structured answers, explainability, AI selection.
          </p>
        </div>

      </div>
    </section>
  );
}
