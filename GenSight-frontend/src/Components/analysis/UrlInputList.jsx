import InputField from "../../Components/ui/InputField";
import Button from "../../Components/ui/Button";

export default function UrlInputList({ urls, setUrls }) {
  const addUrl = () => urls.length < 3 && setUrls([...urls, ""]);
  const removeUrl = (i) =>
    urls.length > 1 && setUrls(urls.filter((_, x) => x !== i));

  const updateUrl = (val, i) => {
    const updated = [...urls];
    updated[i] = val;
    setUrls(updated);
  };

  return (
    <div className="space-y-6">
      {/* Section header */}
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-slate-300">
          Competitor Websites
        </label>
        <span className="text-xs text-slate-500">min 1 · max 3</span>
      </div>

      {/* URL inputs */}
      <div className="space-y-4">
        {urls.map((url, i) => (
          <div
            key={i}
            className="group relative bg-slate-900/40 border border-slate-800 rounded-lg p-3
            transition hover:border-blue-500/40"
          >
            <div className="flex gap-3 items-center">
              <InputField
                placeholder={`https://competitor-${i + 1}.com`}
                value={url}
                onChange={(e) => updateUrl(e.target.value, i)}
                required
                className="flex-1"
              />

              <Button
                type="button"
                variant="outline"
                disabled={urls.length === 1}
                onClick={() => removeUrl(i)}
                className="h-[42px] w-[42px] flex items-center justify-center text-slate-400 hover:text-red-400"
              >
                ✕
              </Button>
            </div>

            {/* index badge */}
            <span
              className="absolute -top-2 -left-2 w-6 h-6 rounded-full bg-slate-800
              border border-slate-700 text-xs flex items-center justify-center text-slate-400"
            >
              {i + 1}
            </span>
          </div>
        ))}
      </div>

      {/* Add button */}
      {urls.length < 3 && (
        <Button
          type="button"
          variant="ghost"
          onClick={addUrl}
          className="text-blue-400 hover:text-blue-300 px-3 py-2"
        >
          + Add another website
        </Button>
      )}
    </div>
  );
}
