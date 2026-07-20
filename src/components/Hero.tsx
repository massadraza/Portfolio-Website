import ThreeBackground from "./ThreeBackground";
import FireworksBurst from "./FireworksBurst";
import StatsStrip from "./StatsStrip";

const TITLE_WORDS = "I build pipelines that turn research into production.".split(" ");

export default function Hero() {
  return (
    <section className="hero">
      <ThreeBackground />
      <FireworksBurst />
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
          At the Rutgers Turfgrass Pathology Lab I&rsquo;m architecting a distributed,
          19-node LangGraph pipeline — a full-stack system (React/TypeScript, FastAPI,
          PostgreSQL + pgvector) that integrates 9 external data sources and is
          designed to scale to 100+ concurrent users in production. The same lab is
          also where I built a hybrid disease-forecasting model, a viable alternative
          to the classic Smith-Kerns baseline on real held-out data.
        </p>
        <div className="hero-links kinetic-in" style={{ animationDelay: "760ms" }}>
          <a href="#pipeline-story">See the pipeline</a>
          <a href="/resume.pdf" target="_blank" rel="noreferrer">
            Resume
          </a>
          <a href="mailto:massad.raza@outlook.com">Contact</a>
        </div>
      </div>
      <StatsStrip />
    </section>
  );
}
