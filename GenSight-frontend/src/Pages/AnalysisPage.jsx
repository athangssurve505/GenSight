import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AnalysisForm from "../Components/analysis/AnalysisForm";
import AnalysisResult from "../Components/analysis/AnalysisResult";
import { authAPI } from "../services/api";

export default function AnalysisPage() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    authAPI.logout();
    navigate("/auth");
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white py-20">
      <div className="max-w-4xl mx-auto px-8">
        {/* Header with Logout Button */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Run GEO Analysis</h1>
            <p className="text-slate-400">
              Enter a question and competitor URLs to see what AI prefers.
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg text-sm font-medium transition-colors"
          >
            Logout
          </button>
        </div>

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
