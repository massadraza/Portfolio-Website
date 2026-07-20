const NOW_ITEMS = [
  {
    label: "Rutgers Turfgrass Pathology Lab",
    detail:
      "Building the 19-node LangGraph pipeline that runs the lab's newsletter — currently on the fault-tolerance layer (retry logic, plagiarism/citation checks).",
  },
  {
    label: "Break Through Tech — Cornell Tech",
    detail:
      "AI/ML Fellow, building an income-eligibility classifier on Census data for a CDFI-style lending screen.",
  },
  {
    label: "Manuscript",
    detail:
      "Co-writing up the dollar spot hybrid model results with my professor and a plant-pathology domain expert.",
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
