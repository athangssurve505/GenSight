import { useState } from "react";
import InputField from "../../Components/ui/InputField";
import Button from "../../Components/ui/Button";
import UrlInputList from "./UrlInputList";
import { geoAPI } from "../../services/api";

export default function AnalysisForm({ setResult, loading, setLoading }) {
  const [urls, setUrls] = useState([""]);
  const [question, setQuestion] = useState("");
  const [brandName, setBrandName] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    
    try {
      // Check if token exists
      const token = localStorage.getItem('authToken');
      if (!token) {
        setError("Session expired. Please login again.");
        setLoading(false);
        return;
      }

      // Filter out empty URLs
      const filteredUrls = urls.filter(url => url.trim());
      
      console.log("Submitting analysis with:", { brandName, question, urls: filteredUrls });
      const response = await geoAPI.analyze(brandName, question, filteredUrls);
      
      console.log("[ANALYSIS] Full response:", response);
      console.log("[ANALYSIS] Response analysis object:", response.analysis);
      
      const analysisData = response.analysis || response;
      console.log("[ANALYSIS] Using analysisData:", analysisData);
      
      setResult({
        aiAnswer: analysisData.ai_answer || "",
        gaps: analysisData.detected_gaps || [],
        suggestions: analysisData.recommendations || [],
        geoScore: analysisData.geo_score || 0,
        mentionedInResponse: analysisData.brand_mentioned || false,
        scrapedData: analysisData.scraped_data || null,
        sentiment: analysisData.sentiment || 'neutral',
        keyReasons: analysisData.key_reasons || [],
        prominence: analysisData.mention_prominence || 'none'
      });
      
      console.log("[ANALYSIS] Result set successfully");
    } catch (err) {
      const errorMsg = err.message || "Analysis failed. Please try again.";
      setError(errorMsg);
      console.error("Analysis error:", err);
      
      // If it's a token error, suggest re-login
      if (errorMsg.includes("Invalid or expired token") || errorMsg.includes("No token")) {
        setError("Session expired. Please login again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-slate-800/50 border border-slate-700 rounded-xl p-8 space-y-6"
    >
      <InputField
        label="Brand/Company Name"
        placeholder="Enter your brand name"
        value={brandName}
        onChange={(e) => setBrandName(e.target.value)}
        required
      />

      <InputField
        label="Target Question"
        placeholder="What is Generative Engine Optimization?"
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        required
      />

      <UrlInputList urls={urls} setUrls={setUrls} />

      {error && <p className="text-red-400 text-sm">{error}</p>}

      <Button type="submit" disabled={loading} className="w-full">
        {loading ? "Analyzing..." : "Run Analysis"}
      </Button>
    </form>
  );
}