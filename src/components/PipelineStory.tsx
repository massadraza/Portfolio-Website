"use client";

import { useEffect, useRef, useState } from "react";

const STEPS = [
  {
    stat: "19",
    unit: "node DAG",
    title: "Orchestrate the pipeline with LangGraph",
    body: "A 19-node, DAG-based pipeline integrates 9 external data sources through the Anthropic and OpenAI APIs, designed to scale to 100+ concurrent users in production — not a single script, a real orchestrated system.",
  },
  {
    stat: "React + FastAPI",
    unit: "full-stack signup flow",
    title: "Build the subscriber-facing surface",
    body: "A React/TypeScript frontend talks to a FastAPI backend for the newsletter signup flow — form validation, duplicate detection, automated confirmation emails via SendGrid, and one-click unsubscribe, all backed by PostgreSQL.",
  },
  {
    stat: "20+",
    unit: "data-access functions",
    title: "Design the data layer",
    body: "A PostgreSQL + pgvector schema with 20+ data-access functions stores vector embeddings and powers retrieval-augmented lookups across newsletter archives, academic papers, and disease/pest trend data.",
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
    body: "Deployed via Vite/Railway CI/CD with cron-scheduled production runs — the pipeline ships newsletters on its own schedule, unattended.",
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
