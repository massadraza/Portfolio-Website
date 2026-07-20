const STATS = [
  { value: "0.99", label: "ROC-AUC, dollar spot model" },
  { value: "R² 0.70", label: "outbreak-slope regression" },
  { value: "19", label: "node LangGraph pipeline" },
  { value: "1 of 4,000+", label: "selected, Break Through Tech" },
];

export default function StatsStrip() {
  return (
    <div className="stats-strip">
      {STATS.map((s) => (
        <div key={s.label} className="stats-strip-item">
          <span className="stats-strip-value">{s.value}</span>
          <span className="stats-strip-label">{s.label}</span>
        </div>
      ))}
    </div>
  );
}
