const MILESTONES = [
  {
    date: "Nov 2025",
    title: "ML Research Assistant, Rutgers Turfgrass Pathology Lab",
    detail: "Started the two-stage hybrid dollar spot model, evaluated against the Smith-Kerns baseline.",
    href: "#about",
  },
  {
    date: "Jan 2026",
    title: "StudyBuddy",
    detail: "RAG pipeline with LangChain + FAISS, 500-token chunking, adaptive practice questions.",
    href: "#projects",
  },
  {
    date: "Mar 2026",
    title: "AI/ML Fellow, Break Through Tech — Cornell Tech",
    detail: "Selected from 4,000+ applicants. Income-eligibility classifier on Census data.",
    href: "#now",
  },
  {
    date: "Apr 2026",
    title: "Software Engineer Intern, Rutgers Turfgrass Pathology Lab",
    detail: "Architecting the 19-node LangGraph pipeline behind the lab's weekly newsletter.",
    href: "#pipeline-story",
  },
  {
    date: "Jun 2026",
    title: "Data Analytics & AI Skills Playbook",
    detail: "14 portable AI-assisted ML workflows; caught a 13-point precision drop from overfitting.",
    href: "#projects",
  },
  {
    date: "Present",
    title: "Manuscript in preparation",
    detail: "Writing up the dollar spot results with my professor and a plant-pathology domain expert.",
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
