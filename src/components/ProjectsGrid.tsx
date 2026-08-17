interface Project {
  date: string;
  title: string;
  tagline: string;
  tags: string[];
  href?: string;
}

const PROJECTS: Project[] = [
  {
    date: "Mar 2026 — Present",
    title: "Data Analytics & AI Skills Playbook",
    tagline:
      "32-skill AI-assisted engineering library across 8 domains, cutting pre-ship review time 95% and closing a fact-checking gap in a production LangGraph pipeline.",
    tags: ["LLM Prompt Engineering", "Claude Code", "Python"],
  },
  {
    date: "Jan 2026",
    title: "StudyBuddy",
    tagline:
      "Multi-agent tutoring system: 6 specialized LangGraph agents over a pgvector semantic search pipeline, exposing 5 REST route groups with JWT/OAuth auth.",
    tags: ["React", "TypeScript", "FastAPI", "LangGraph", "pgvector"],
  },
  {
    date: "",
    title: "More on GitHub",
    tagline: "Additional projects, experiments, and coursework.",
    tags: ["github.com/massadraza"],
    href: "https://github.com/massadraza",
  },
];

export default function ProjectsGrid() {
  return (
    <section id="projects" className="section">
      <p className="section-eyebrow">Projects</p>
      <h2>What I&rsquo;ve been building</h2>
      <div className="project-grid">
        {PROJECTS.map((p) => {
          const content = (
            <>
              {p.date && <span className="project-card-date">{p.date}</span>}
              <h3>{p.title}</h3>
              <p>{p.tagline}</p>
              <ul className="project-tags">
                {p.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </>
          );
          return p.href ? (
            <a className="project-card" href={p.href} key={p.title}>
              {content}
            </a>
          ) : (
            <div className="project-card" key={p.title}>
              {content}
            </div>
          );
        })}
      </div>
    </section>
  );
}
