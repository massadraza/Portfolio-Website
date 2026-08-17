const NOW_ITEMS = [
  {
    label: "Rutgers Turfgrass Pathology Lab",
    detail:
      "Software Engineer & ML Research Assistant — running the 19-node LangGraph pipeline in production and expanding the dollar spot training dataset with new 2026 season field data.",
  },
  {
    label: "Break Through Tech — Cornell Tech",
    detail: "AI/ML Fellow, selected from 4,000+ applicants for this national machine learning fellowship.",
  },
  {
    label: "Manuscript",
    detail:
      "First-authoring the dollar spot forecasting results with Dr. Joseph Cohen (Mechanical & Aerospace Engineering) and Dr. Ming-Yi Chou (Plant Biology).",
  },
];

export default function Now() {
  return (
    <section id="now" className="section">
      <p className="section-eyebrow">Right now</p>
      <h2>What I&rsquo;m working on</h2>
      <ul className="now-list">
        {NOW_ITEMS.map((item) => (
          <li key={item.label}>
            <span className="now-label">{item.label}</span>
            <span className="now-detail">{item.detail}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
