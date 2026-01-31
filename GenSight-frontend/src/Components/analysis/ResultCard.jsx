export default function ResultCard({ title, children, tone = "default" }) {
  const tones = {
    default: "border-slate-700",
    danger: "border-red-500/40",
    success: "border-green-500/40"
  };

  return (
    <div className={`bg-slate-800 border ${tones[tone]} rounded-xl p-6`}>
      <h3 className="font-semibold mb-3">{title}</h3>
      {children}
    </div>
  );
}
