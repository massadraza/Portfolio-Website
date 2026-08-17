const SKILL_GROUPS = [
  {
    label: "Languages",
    items: ["Python", "Java", "JavaScript", "TypeScript", "SQL", "HTML/CSS", "R"],
  },
  {
    label: "Developer Tools",
    items: ["Git/GitHub", "Docker", "Jupyter Notebook", "VS Code", "n8n", "RStudio"],
  },
  {
    label: "ML / Data Science",
    items: ["Scikit-Learn", "XGBoost", "LightGBM", "Darts", "Pandas", "NumPy", "Matplotlib", "Seaborn", "GridSearchCV"],
  },
  {
    label: "AI / LLM",
    items: ["OpenAI API", "Anthropic API", "LangChain", "LangGraph", "Prompt Engineering", "Loop Engineering", "Claude Code"],
  },
  {
    label: "Web / Cloud",
    items: ["FastAPI", "RESTful API Design", "TypeScript", "Tailwind CSS", "PostgreSQL/pgvector", "SQLAlchemy", "Vercel", "Railway", "Supabase"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section">
      <p className="section-eyebrow">Technical skills</p>
      <h2>Stack</h2>
      <div className="skills-grid">
        {SKILL_GROUPS.map((group) => (
          <div className="skills-group" key={group.label}>
            <h4>{group.label}</h4>
            <ul className="skills-chips">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
