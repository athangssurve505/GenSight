import ResultCard from "./ResultCard";

export default function AnalysisResult({ result }) {
  return (
    <div className="mt-12 space-y-8">
      <ResultCard title="AI Answer">
        <p className="text-slate-300">{result.aiAnswer}</p>
      </ResultCard>

      <div className="grid md:grid-cols-2 gap-6">
        <ResultCard title="Detected Gaps" tone="danger">
          <ul className="list-disc list-inside text-slate-300 space-y-1">
            {result.gaps.map((g) => (
              <li key={g}>{g}</li>
            ))}
          </ul>
        </ResultCard>

        <ResultCard title="Recommendations" tone="success">
          <ul className="list-disc list-inside text-slate-300 space-y-1">
            {result.suggestions.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </ResultCard>
      </div>
    </div>
  );
}
