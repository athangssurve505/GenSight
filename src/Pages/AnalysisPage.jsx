import { useState } from "react";
import AnalysisForm from "../Components/analysis/AnalysisForm";
import AnalysisResult from "../Components/analysis/AnalysisResult";

export default function AnalysisPage() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  return (
    <div className="min-h-screen bg-slate-900 text-white py-20">
      <div className="max-w-4xl mx-auto px-8">
        <h1 className="text-3xl font-bold mb-2">Run GEO Analysis</h1>
        <p className="text-slate-400 mb-10">
          Enter a question and competitor URLs to see what AI prefers.
        </p>

        <AnalysisForm
          setResult={setResult}
          setLoading={setLoading}
          loading={loading}
        />

        {result && <AnalysisResult result={result} />}
      </div>
    </div>
  );
}
