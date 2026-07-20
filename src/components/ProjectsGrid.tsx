interface Project {
  title: string;
  tagline: string;
  tags: string[];
  href?: string;
}

const PROJECTS: Project[] = [
  {
    title: "Turfgrass Newsletter Pipeline",
    tagline: "Multi-agent automated weekly newsletter with a fungicide-timing section.",
    tags: ["n8n", "Python", "LLM agents"],
  },
  {
    title: "Other Projects",
    tagline: "More on GitHub.",
    tags: ["various"],
    href: "https://github.com/your-username",
  },
];

export default function ProjectsGrid() {
  return (
    <section id="projects" className="section">
      <p className="section-eyebrow">More work</p>
      <h2>Other projects</h2>
      <div className="project-grid">
        {PROJECTS.map((p) => {
          const content = (
            <>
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
