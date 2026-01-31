export default function Workflow() {
  const steps = [
    "Submit competitors and a question",
    "Analyze content structure",
    "Simulate AI answers",
    "Detect gaps & mismatches",
    "Get actionable improvements"
  ];

  return (
    <section className="border-t border-slate-800 py-24">
      <div className="max-w-4xl mx-auto px-8">
        <h2 className="text-3xl font-bold text-center mb-16">
          GEO Analysis Flow
        </h2>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-slate-700 via-slate-600 to-slate-700" />

          <div className="space-y-14">
            {steps.map((step, i) => (
              <div key={i} className="relative flex items-start gap-8">
                
                {/* Step circle */}
                <div className="relative z-10 flex items-center justify-center w-12 h-12 rounded-full
                  bg-slate-900 border border-blue-500/40 text-blue-400 font-bold
                  shadow-[0_0_20px_rgba(59,130,246,0.35)]">
                  {i + 1}
                </div>

                {/* Card */}
                <div className="group relative bg-slate-900/60 border border-slate-700 rounded-xl p-6 w-full
                  transition hover:border-blue-400 hover:shadow-[0_0_30px_rgba(59,130,246,0.25)]">
                  <p className="text-slate-300">{step}</p>

                  {/* glow overlay */}
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition" />
                </div>

              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
