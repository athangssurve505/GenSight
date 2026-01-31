import ResultCard from "./ResultCard";

export default function AnalysisResult({ result }) {
  return (
    <div className="mt-12 space-y-8">
      {/* GEO Score and Mention Status */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
          <h3 className="text-sm font-medium text-slate-400 mb-2">GEO Score</h3>
          <p className="text-4xl font-bold text-blue-400">{(result.geoScore || 0).toFixed(1)}/100</p>
          <p className="text-xs text-slate-500 mt-2">Generative Engine Optimization Score</p>
        </div>
        
        <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
          <h3 className="text-sm font-medium text-slate-400 mb-2">Brand Mention</h3>
          <p className={`text-2xl font-bold ${result.mentionedInResponse ? 'text-green-400' : 'text-red-400'}`}>
            {result.mentionedInResponse ? '✓ Mentioned' : '✗ Not Mentioned'}
          </p>
          <p className="text-xs text-slate-500 mt-2">Prominence: {result.prominence || 'none'}</p>
        </div>
      </div>

      {/* AI Answer */}
      <ResultCard title="AI Answer">
        <p className="text-slate-300 whitespace-pre-wrap">{result.aiAnswer || 'No answer generated'}</p>
      </ResultCard>

      {/* Key Reasons */}
      {result.keyReasons && result.keyReasons.length > 0 && (
        <ResultCard title="Key Reasons" tone="info">
          <ul className="list-disc list-inside text-slate-300 space-y-1">
            {result.keyReasons.map((reason, idx) => (
              <li key={idx}>{reason}</li>
            ))}
          </ul>
        </ResultCard>
      )}

      {/* Detected Gaps and Recommendations */}
      <div className="grid md:grid-cols-2 gap-6">
        <ResultCard title="Detected Gaps" tone="danger">
          {result.gaps && result.gaps.length > 0 ? (
            <ul className="list-disc list-inside text-slate-300 space-y-1">
              {result.gaps.map((g, idx) => (
                <li key={idx}>{g}</li>
              ))}
            </ul>
          ) : (
            <p className="text-slate-400 text-sm">No gaps detected</p>
          )}
        </ResultCard>

        <ResultCard title="Recommendations" tone="success">
          {result.suggestions && result.suggestions.length > 0 ? (
            <ul className="list-disc list-inside text-slate-300 space-y-1">
              {result.suggestions.map((s, idx) => (
                <li key={idx}>{s}</li>
              ))}
            </ul>
          ) : (
            <p className="text-slate-400 text-sm">No recommendations at this time</p>
          )}
        </ResultCard>
      </div>

      {/* Sentiment Analysis */}
      {result.sentiment && (
        <ResultCard title="Sentiment Analysis">
          <p className="text-slate-300 capitalize">
            <span className={`font-bold ${
              result.sentiment === 'positive' ? 'text-green-400' :
              result.sentiment === 'negative' ? 'text-red-400' :
              result.sentiment === 'mixed' ? 'text-yellow-400' :
              'text-slate-400'
            }`}>
              {result.sentiment}
            </span>
          </p>
        </ResultCard>
      )}

      {/* Scraped Data */}
      {result.scrapedData && Object.keys(result.scrapedData).length > 0 && (
        <ResultCard title="Scraped Data">
          <p className="text-slate-400 text-sm mb-4">
            Successfully scraped {Object.keys(result.scrapedData).length} URL(s)
          </p>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {Object.entries(result.scrapedData).map(([url, data]) => (
              <div key={url} className="bg-slate-900/50 p-3 rounded text-sm">
                <p className="text-blue-400 font-mono text-xs break-all">{url}</p>
                {data && <p className="text-slate-500 text-xs mt-1 line-clamp-2">{typeof data === 'string' ? data.substring(0, 200) : JSON.stringify(data).substring(0, 200)}</p>}
              </div>
            ))}
          </div>
        </ResultCard>
      )}
    </div>
  );
}
