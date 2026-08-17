"use client";

import { useEffect, useRef, useState } from "react";

const STEPS = [
  {
    stat: "19",
    unit: "node DAG",
    title: "Orchestrate the pipeline with LangGraph",
    body: "A 19-node Python/LangGraph pipeline runs 10 parallel LLM agents (Anthropic + OpenAI APIs) across weather, pest, herbicide, and news domains, cutting 5–10 hours of manual research and writing per week.",
  },
  {
    stat: "React + FastAPI",
    unit: "subscriber platform",
    title: "Build the subscriber-facing surface",
    body: "A React/TypeScript frontend talks to a FastAPI backend for the newsletter signup flow — an admin dashboard and automated SendGrid confirmation emails, backed by PostgreSQL, eligible for 11,000+ ZIP codes across the Northeast and Midwest.",
  },
  {
    stat: "0",
    unit: "manual handbook lookups",
    title: "Design the data layer",
    body: "PostgreSQL-backed retrieval eliminates manual chemical handbook lookups, delivering zip-specific spray and fungicide guidance across weather, pest, herbicide, and news sources.",
  },
  {
    stat: "3",
    unit: "quality gates",
    title: "Make it fault-tolerant",
    body: "Automated retry logic plus plagiarism, cross-check, and citation-audit gates catch bad output before it ships — reliability engineering, not just model accuracy.",
  },
  {
    stat: "cron",
    unit: "scheduled production runs",
    title: "Ship it and keep it running",
    body: "Deployed with cron-scheduled production runs — the pipeline ships newsletters on its own schedule, unattended, and is designed to scale to 100+ concurrent users.",
  },
];

export default function PipelineStory() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.idx);
            setActive(idx);
          }
        });
      },
      { rootMargin: "-40% 0px -40% 0px", threshold: 0 }
    );
    refs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const step = STEPS[active];

  return (
    <section id="pipeline-story" className="section model-story">
      <p className="section-eyebrow">How the pipeline is built</p>
      <h2>A 19-node LangGraph system, end to end</h2>

      <div className="model-story-layout">
        <div className="model-story-steps">
          {STEPS.map((s, i) => (
            <div
              key={i}
              ref={(el) => {
                refs.current[i] = el;
              }}
              data-idx={i}
              className={`model-story-step ${i === active ? "model-story-step-active" : ""}`}
            >
              <span className="model-story-step-num">{i + 1}</span>
              <div>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="model-story-sticky">
          <div className="model-story-card">
            <span className="model-story-stat">{step.stat}</span>
            <span className="model-story-unit">{step.unit}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
