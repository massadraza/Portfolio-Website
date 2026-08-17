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
      "Built and deployed an autonomous multi-agent newsletter pipeline that has run consecutive weekly production cycles, orchestrating 30+ LangGraph nodes across ingestion, writing, and quality-control layers with dynamic parallel fan-out per subscriber ZIP code.",
      "Automatically caught and corrected unsupported factual claims in ~67% of AI-generated sections before publication by building a Claude-based fact-checking layer that cross-references every claim against its cited source and triggers a targeted revision when unsupported.",
      "Eliminated LLM cost and latency for structured-data sections by routing time-sensitive pest/weed content around GPT entirely, rendering it directly from parsed agricultural extension model data and reserving GPT-4o calls only for sections requiring real synthesis.",
      "Automatically screened and rewrote AI-generated content flagged for plagiarism in real time, achieving a 90% clean rate across production runs, by building a GPT-4o-mini plagiarism guard with an automatic rewrite-and-recheck loop before publication.",
    ],
    tags: ["LangGraph", "Claude", "GPT-4o", "Multi-Agent"],
  },
  {
    date: "Mar 2026 — Present",
    title: "Data Analytics & AI Skills Playbook",
    bullets: [
      "Built and open-sourced a 32-skill AI agent library — reusable prompts for ML auditing, data-leakage/drift detection, and production-readiness reviews — portable across Claude Code, GitHub Copilot, and Codex, published as a live documented site.",
      "Designed 6 multi-agent orchestration workflows in Claude Code that fan out parallel subagents per audit dimension and run independent adversarial verification on every finding before reporting, cutting false positives versus a single-pass review.",
      "Validated the system against a production LangGraph multi-agent pipeline (9 concurrent data-ingestion agents, FastAPI + pgvector RAG): surfaced 19 real reliability/idempotency/security issues, all confirmed under independent re-verification.",
      "Extended the toolkit with skills for staged ML models and LLM pipeline concerns (training/serving skew, RAG index health, LLM cost/routing audits), generalizing lessons from two production projects into reusable, cross-project review tooling.",
    ],
    tags: ["Claude Code", "AI Agent Skills", "Open Source"],
    href: "https://github.com/massadraza/Data-Analytics-and-AI-Skills-Playbook",
    hrefLabel: "View on GitHub",
  },
  {
    date: "Nov 2025 — Present",
    title: "Two-Stage Hybrid Ensemble Machine Learning for Dollar Spot Forecasting",
    org: "Rutgers School of Environmental and Biological Sciences",
    bullets: [
      "Engineered a two-stage seasonal-switching forecasting pipeline (RandomForest gate → XGBoost/LightGBM regressors) that dynamically routes each prediction between a recursive early-season model (weather + foci-history past covariates) and a non-recursive late-season model (weather-only), with switch points driven by a Smith-Kerns logistic risk threshold (RH/AT coefficients, 5-day window, threshold=20.0) rather than a fixed calendar date.",
      "Built a leakage-safe feature pipeline in shared_pipeline.py with lag/rolling covariates (3- and 7-day windows) across temperature, humidity, dewpoint, and rainfall, plus engineered disease-momentum features (foci_slope_lag1-3, Foci_growth_roll3/7, AT_range_roll3/7) informed by correlation analysis (e.g., slope_lag3 r=0.655 with foci slope) to capture disease-crash dynamics from cooling trends.",
      "Achieved a Stage 1 outbreak-gate ROC-AUC of 0.987 and average precision of 0.979 on a held-out 2017 test year (grouped by cultivar susceptibility — Highly/Moderately/Resistant), with a tuned decision threshold (0.296) balancing an 88% precision / 97% recall operating point.",
      "Ran a rigorous comparative evaluation against a baseline Smith-Kerns model across multiple outbreak-severity tiers (Mild/Moderate/Severe) and warning windows (1/3/5-day), using leave-one-year-out validation and confusion-matrix-derived precision/recall/F1/ROC-AUC to quantify the hybrid model's lift over the agronomic baseline.",
      "A manuscript for this project is currently being drafted in collaboration with two Rutgers University professors from the Department of Mechanical & Aerospace Engineering and Department of Plant Biology.",
    ],
    tags: ["RandomForest", "XGBoost", "LightGBM", "Time Series"],
  },
  {
    date: "Jan 2026",
    title: "StudyBuddy",
    bullets: [
      "Implemented RAG pipeline using LangChain and FAISS with 500-token document chunking and OpenAI embeddings; integrated semantic search for context-augmented LLM responses, reducing hallucinations through source grounding.",
      "Built RESTful API with FastAPI serving 5 route groups (auth, chat, practice, progress, study guides) handling conversational Q&A, adaptive practice question generation, and real-time answer evaluation with detailed feedback.",
      "Designed SQLAlchemy ORM database schema tracking user mastery scores (0.0-1.0) per topic, conversation history, and practice question performance to enable personalized learning paths.",
      "Developed full-stack application with React frontend consuming JWT-authenticated backend APIs, integrating multi-turn conversational chat with context-aware AI tutoring and progress visualization.",
    ],
    tags: ["LangGraph", "LangChain", "FAISS", "FastAPI", "React"],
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
