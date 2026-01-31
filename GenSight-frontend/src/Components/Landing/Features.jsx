export default function ValueProps() {
  const values = [
    {
      title: "AI Visibility",
      desc: "See exactly why generative engines ignore your content.",
      icon: "👁️"
    },
    {
      title: "Answer Structure",
      desc: "Understand how AI formats and prioritizes responses.",
      icon: "🧠"
    },
    {
      title: "Gap Detection",
      desc: "Discover missing sections blocking AI citations.",
      icon: "🧩"
    },
    {
      title: "GEO Optimization",
      desc: "Optimize content specifically for AI answer inclusion.",
      icon: "⚙️"
    },
    {
      title: "Explainable Analysis",
      desc: "Every insight is traceable. No black-box outputs.",
      icon: "🔍"
    },
    {
      title: "Fast Iteration",
      desc: "Run multiple analyses and improve instantly.",
      icon: "⚡"
    }
  ];

  return (
    <section className="border-t border-slate-800 py-24">
      <div className="max-w-6xl mx-auto px-8">
        <h2 className="text-3xl font-bold text-center mb-14">
          Why GenSight Works
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {values.map((v) => (
            <div
              key={v.title}
              className="group relative bg-slate-900/60 border border-slate-800 rounded-xl p-7
              transition hover:border-blue-400 hover:shadow-[0_0_40px_rgba(59,130,246,0.25)]"
            >
              {/* glow overlay */}
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition" />

              <div className="relative">
                <div className="text-3xl mb-4">{v.icon}</div>
                <h3 className="text-lg font-semibold text-white">{v.title}</h3>
                <p className="mt-2 text-slate-400 text-sm">{v.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
