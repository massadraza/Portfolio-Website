import ThreeBackground from "./ThreeBackground";
import DagHero from "./DagHero";

const TITLE_WORDS = "I ship AI agents that run in production, not just in notebooks.".split(" ");

export default function Hero() {
  return (
    <section className="hero">
      <ThreeBackground />
      <div className="hero-content">
        <p className="hero-eyebrow kinetic-in" style={{ animationDelay: "0ms" }}>
          Hi, I&rsquo;m Massad.
        </p>
        <h1 className="hero-title">
          {TITLE_WORDS.map((word, i) => (
            <span key={i}>
              <span className="kinetic-word" style={{ animationDelay: `${120 + i * 55}ms` }}>
                {word}
              </span>{" "}
            </span>
          ))}
        </h1>
        <p className="hero-pitch kinetic-in" style={{ animationDelay: "620ms" }}>
          At the Rutgers Turfgrass Pathology Lab I&rsquo;m architecting a 33-node Python/LangGraph
          pipeline — a full-stack system (React/TypeScript, FastAPI, PostgreSQL) that orchestrates
          an 11-agent AI system and is designed to scale to 100+ concurrent users in production.
          The same lab is also where I built a hybrid disease-forecasting model, a viable
          alternative to the classic Smith-Kerns baseline on real held-out data.
        </p>
        <div className="hero-links kinetic-in" style={{ animationDelay: "760ms" }}>
          <a href="#pipeline-story">See the pipeline</a>
          <a href="/resume.pdf" target="_blank" rel="noreferrer">
            Resume
          </a>
          <a href="mailto:massad.raza@outlook.com">Contact</a>
        </div>
        <DagHero />
        <div className="mini-panel-row">
          <div className="mini-panel">
            <h4>Orchestration</h4>
            <p>33-node LangGraph pipeline, 11-agent AI system across weather, pest, herbicide, and news domains.</p>
          </div>
          <div className="mini-panel">
            <h4>Subscriber Platform</h4>
            <p>React/TypeScript + FastAPI + PostgreSQL, live in 6,800+ ZIP codes across the Northeast and Midwest.</p>
          </div>
          <div className="mini-panel">
            <h4>Fault Tolerance</h4>
            <p>Automated retry logic plus plagiarism, cross-check, and citation-audit gates before anything ships.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
