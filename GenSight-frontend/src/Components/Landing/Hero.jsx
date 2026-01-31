export default function Hero() {
  return (
    <section className="flex-1 py-20 px-6">
      <h1 className="text-4xl lg:text-5xl font-bold leading-tight">
        Make Your Content{" "}
        <span className="text-blue-400">Visible to AI</span>
      </h1>

      <p className="mt-6 text-slate-400 text-lg max-w-xl">
        Generative engines decide which sites get cited.  
        GenSight shows you exactly how to optimize for them.
      </p>

      <div className="mt-8 flex gap-4">
        <a
          href="/auth"
          className="px-6 py-3 rounded-md bg-blue-600 hover:bg-blue-700 transition"
        >
          Start Analysis
        </a>
        <a
          href="/auth"
          className="px-6 py-3 rounded-md border border-slate-700 hover:bg-slate-800 transition"
        >
          View Demo
        </a>
      </div>

      {/* subtle underline glow */}
      <div className="mt-10 h-px w-32 bg-linear-to-r from-blue-500/40 to-transparent" />
    </section>
  );
}
