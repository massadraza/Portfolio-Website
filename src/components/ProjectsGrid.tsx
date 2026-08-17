interface Project {
  date: string;
  title: string;
  org?: string;
  bullets: string[];
  tags: string[];
  href?: string;
  hrefLabel?: string;
}

const PROJECTS: Project[] = [
  {
    date: "Apr 2026 — Present",
    title: "Turfgrass Weekly — A Newsletter Powered by AI Agents",
    org: "Rutgers School of Environmental and Biological Sciences",
    bullets: [
      "Automated the lab's weekly newsletter production, saving an estimated 5 to 10 hours per week of manual research and writing, via a 33-node LangGraph pipeline.",
      "Cut turfgrass research time 95% (1-2 hrs to 5 min) for golf course superintendents via an 11-agent AI system (Anthropic/OpenAI APIs) replacing manual weather, disease, and chemical lookups.",
      "Developed a subscriber platform (React, TypeScript, FastAPI, PostgreSQL) eligible for 6,800+ ZIP codes across the Northeast and Midwest, with signup, admin dashboard, and SendGrid email automation.",
      "Continued first-authoring the dollar spot forecasting manuscript, expanding the training dataset with new 2026 season field data and retraining the ensemble to improve accuracy as outbreak conditions evolved.",
    ],
    tags: ["LangGraph", "Claude", "OpenAI", "React", "FastAPI"],
  },
  {
    date: "Mar 2026 — Present",
    title: "Data Analytics & AI Skills Playbook",
    bullets: [
      "Built and open-sourced a 32-skill AI agent library — reusable prompts for ML auditing, data-leakage/drift detection, and production-readiness reviews — portable across Claude Code, GitHub Copilot, and Codex, published as a live documented site.",
      "Designed 6 multi-agent orchestration workflows in Claude Code that fan out parallel subagents per audit dimension and run independent adversarial verification on every finding before reporting, cutting false positives versus a single-pass review.",
      "Validated the system against a production LangGraph multi-agent pipeline (9 concurrent data-ingestion agents, FastAPI + pgvector RAG): surfaced 19 real reliability/idempotency/security issues, all confirmed under independent re-verification.",
      "Used custom-built LLM audit skills to find and fix issues in a production LangGraph pipeline, closing a fact-checking gap on 5 of 10 content sections and cutting redundant LLM spend for 50+ uncached GPT-4o calls per run.",
      "Extended the toolkit with skills for staged ML models and LLM pipeline concerns (training/serving skew, RAG index health, LLM cost/routing audits), generalizing lessons from two production projects into reusable, cross-project review tooling.",
    ],
    tags: ["Claude Code", "AI Agent Skills", "Open Source"],
    href: "https://github.com/massadraza/Data-Analytics-and-AI-Skills-Playbook",
    hrefLabel: "View on GitHub",
  },
  {
    date: "Nov 2025 — Apr 2026",
    title: "Two-Stage Hybrid Ensemble Machine Learning for Dollar Spot Forecasting",
    org: "Rutgers School of Environmental and Biological Sciences",
    bullets: [
      "Built a two-stage hybrid ensemble (Random Forest + XGBoost/LightGBM via Darts) aiming to outperform the documented $4,300 to $13,000 per season overall accuracy of the Smith-Kerns baseline.",
      "Engineered a first-stage outbreak-detection model that caught 97% of real disease cases with strong overall accuracy (0.987 AUC), using weather and disease-history features validated on a held-out 2017 field-trial season.",
      "Built a second-stage regressor predicting daily outbreak progression on top of onset detection, enabling driven spray timing instead of a fixed schedule, explaining 70% of real-world severity across 2,000+ training rows.",
      "First-authored a manuscript on dollar spot forecasting (in drafting phase), collaborating with Dr. Joseph Cohen (Mechanical & Aerospace Engineering) and Dr. Ming-Yi Chou (Plant Biology).",
    ],
    tags: ["RandomForest", "XGBoost", "LightGBM", "Time Series"],
  },
  {
    date: "Jan 2026",
    title: "StudyBuddy",
    bullets: [
      "Architected a multi-agent tutoring system with LangGraph, orchestrating 6 specialized LLM agents over a pgvector semantic search pipeline to deliver context-grounded Q&A.",
      "Deployed a full-stack app (React, TypeScript, FastAPI) exposing 5 REST route groups across Vercel, Railway, and Supabase with JWT/OAuth auth, powering real-time mastery scoring across various topics.",
    ],
    tags: ["LangGraph", "pgvector", "FastAPI", "React", "TypeScript"],
    href: "https://github.com/massadraza/StudyBuddy",
    hrefLabel: "View on GitHub",
  },
  {
    date: "Dec 2025",
    title: "Job Search Agent",
    bullets: [
      "Engineered an autonomous job search agent using n8n workflows, OpenAI GPT-4, and RapidAPI, processing 100+ daily job postings; implemented AI-powered match scoring and automated notifications, reducing manual search time by 90%.",
      "Developed an AI job matching system leveraging GPT-4 API for NLP-based job description analysis; designed multi-step reasoning prompts with skill extraction capabilities, achieving 85%+ accuracy in candidate-job fit scoring.",
      "Built a scalable data pipeline integrating RapidAPI with n8n workflows to aggregate multi-platform job data; architected ETL processes storing 3,000+ monthly listings with environment-based configuration and secure API key management.",
      "Designed responsive HTML email templates with CSS styling and JavaScript template literals; integrated SMTP automation and Google Sheets OAuth2 API for persistent job tracking with title-based deduplication.",
    ],
    tags: ["n8n", "GPT-4", "RapidAPI", "ETL"],
    href: "https://github.com/massadraza/Job-Search-Agent",
    hrefLabel: "View on GitHub",
  },
  {
    date: "Nov 2025",
    title: "Music Data Mining Study",
    bullets: [
      "Analyzed 3,000+ song dataset in R to test popularity trends across decades using z-tests and chi-square tests, validating that post-2000 songs showed significantly higher popularity scores.",
      "Built decision tree classifier using rpart to predict song mode from audio features (danceability, duration, year) with 70/30 train-test split and evaluated performance using confusion matrices.",
      "Applied Bayesian reasoning to calculate posterior probabilities for song characteristics, computing likelihood ratios to update prior beliefs based on temporal music data from the 2010s.",
    ],
    tags: ["R", "Statistics", "Decision Trees", "Bayesian"],
    href: "https://github.com/massadraza/Music-Data-Mining-Study",
    hrefLabel: "View on GitHub",
  },
];

export default function ProjectsGrid() {
  return (
    <section id="projects" className="section">
      <p className="section-eyebrow">Projects</p>
      <h2>What I&rsquo;ve been building</h2>
      <div className="project-list">
        {PROJECTS.map((p) => (
          <article className="project-card" key={p.title}>
            <div className="project-card-head">
              <span className="project-card-date">{p.date}</span>
              {p.org && <span className="project-card-org">{p.org}</span>}
            </div>
            <h3>{p.title}</h3>
            <ul className="project-bullets">
              {p.bullets.map((b) => (
                <li key={b.slice(0, 40)}>{b}</li>
              ))}
            </ul>
            <div className="project-card-foot">
              <ul className="project-tags">
                {p.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              {p.href && (
                <a className="project-card-link" href={p.href} target="_blank" rel="noreferrer">
                  {p.hrefLabel ?? "View"} ↗
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
