import { useState } from "react";
import InputField from "../../Components/ui/InputField";
import Button from "../../Components/ui/Button";
import UrlInputList from "./UrlInputList";

export default function AnalysisForm({ setResult, loading, setLoading }) {
  const [urls, setUrls] = useState([""]);
  const [question, setQuestion] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    // simulate LLM
    setTimeout(() => {
      setResult({
        aiAnswer: "GEO is the practice of optimizing content for AI engines.",
        gaps: [
          "Missing definition section",
          "No FAQ structure",
          "Long paragraphs"
        ],
        suggestions: [
          "Add short definition",
          "Add 3–5 FAQs",
          "Convert text to bullets"
        ]
      });
      setLoading(false);
    }, 2000);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-slate-800/50 border border-slate-700 rounded-xl p-8 space-y-6"
    >
      <InputField
        label="Target Question"
        placeholder="What is Generative Engine Optimization?"
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        required
      />

      <UrlInputList urls={urls} setUrls={setUrls} />

      <Button type="submit" disabled={loading} className="w-full">
        {loading ? "Analyzing..." : "Run Analysis"}
      </Button>
    </form>
  );
}