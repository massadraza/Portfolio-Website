const MILESTONES = [
  {
    date: "Nov 2025",
    title: "ML Research Assistant, Rutgers Turfgrass Pathology Lab",
    detail: "Built a two-stage hybrid ensemble (Random Forest + XGBoost/LightGBM) to outperform the Smith-Kerns baseline — 93.8% recall / 0.987 AUC on a held-out test season.",
    href: "#about",
  },
  {
    date: "Jan 2026",
    title: "StudyBuddy",
    detail: "Multi-agent tutoring system: 6 LangGraph agents over a pgvector semantic search pipeline, full-stack on React/TypeScript + FastAPI.",
    href: "#projects",
  },
  {
    date: "Mar 2026",
    title: "AI/ML Fellow, Break Through Tech — Cornell Tech",
    detail: "Selected from 4,000+ applicants. Classified 13,200+ NYC Airbnb listings via a tuned Decision Tree / Neural Network comparison — 82.4% accuracy.",
    href: "#now",
  },
  {
    date: "Mar 2026",
    title: "Data Analytics & AI Skills Playbook",
    detail: "32-skill AI-assisted engineering library across 8 domains, cutting pre-ship review time 95% and closing a fact-checking gap in production.",
    href: "#projects",
  },
  {
    date: "Apr 2026",
    title: "Software Engineer, Rutgers Turfgrass Pathology Lab",
    detail: "Architecting the 19-node LangGraph pipeline behind the lab's weekly newsletter — 10 parallel LLM agents, live in 11,000+ ZIP codes.",
    href: "#pipeline-story",
  },
  {
    date: "Present",
    title: "Manuscript in preparation",
    detail: "First-authoring the dollar spot forecasting results with Dr. Joseph Cohen and Dr. Ming-Yi Chou.",
    href: "#now",
  },
];

export default function Timeline() {
  return (
    <section id="timeline" className="section timeline">
      <p className="section-eyebrow">The path here</p>
      <h2>Nov 2025 to now</h2>
      <div className="timeline-track">
        {MILESTONES.map((m) => (
          <a key={m.title} href={m.href} className="timeline-item">
            <div className="timeline-node" aria-hidden />
            <div className="timeline-item-body">
              <span className="timeline-date">{m.date}</span>
              <h3>{m.title}</h3>
              <p>{m.detail}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
