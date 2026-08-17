# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary audience: recruiters and hiring managers evaluating Massad Raza for internships/new-grad roles. Success is them reaching out, downloading the resume, or moving him to an interview. Secondary audience (evidenced by content depth on the LangGraph pipeline and the dollar-spot model): research/academic contacts assessing his technical and research work, but the site is optimized for the recruiter's job of quickly judging credibility and depth.

## Product Purpose

A personal portfolio site for Massad Raza, a Computer Science and Data Science student at Rutgers. It exists to demonstrate real, in-production technical work (not toy projects) and get a recruiter or collaborator to take the next step (contact, resume, interview).

## Positioning

Not a generic student portfolio of recommendation engines or chatbots. The differentiator is a real, deployed, multi-component production system (19-node LangGraph pipeline, React/FastAPI/PostgreSQL+pgvector, 9 external data sources, scheduled CI/CD) built for a domain-specific real-world problem (turfgrass disease forecasting) that has real financial stakes for its users (golf course turf managers' spray/no-spray decisions).

## Operating Context

- Rutgers Turfgrass Pathology Lab: primary current work context. Building a 19-node LangGraph pipeline that runs the lab's weekly newsletter (subscriber signup flow, retrieval over newsletter archives/academic papers/disease-pest trend data, automated fault-tolerance/quality gates, scheduled production runs).
- Break Through Tech — Cornell Tech: AI/ML Fellow, building an income-eligibility classifier on Census data for a CDFI-style lending screen. Selected from 4,000+ applicants.
- Ongoing manuscript: co-writing up dollar-spot hybrid model results with his professor and a plant-pathology domain expert.
- Resume is served as a static PDF at `/resume.pdf` (linked from Hero).
- Contact channels: email (massad.raza@outlook.com), LinkedIn (linkedin.com/in/massad-raza), GitHub (github.com/massadraza).

## Capabilities and Constraints

- Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, and Three.js (used for a hero background effect).
- Single-page site with anchor-navigated sections (Timeline, How it's built / Pipeline Story, Projects, Now, About) plus a command palette (⌘K) and custom cursor.
- Content is factual and specific (real metrics: 0.99 ROC-AUC, R² 0.70, 19-node pipeline, 20+ data-access functions) — future work must not fabricate or round up claims beyond what's stated.
- "Other Projects" section currently has only one named project (Turfgrass Newsletter Pipeline) plus a GitHub link for the rest; there is no populated multi-project case-study section yet.

## Brand Commitments

- Name: Massad Raza. Nav mark: "MR". No fixed visual identity constraints beyond the current implementation — open to visual direction work.

## Evidence on Hand

- Real, specific project metrics and technical details are already written into the copy (Hero, StatsStrip, PipelineStory, Timeline, Now, About) — treat these as ground truth, not placeholders.
- Resume PDF exists at `public/resume.pdf`.
- GitHub handle: massadraza (confirmed; placeholder links fixed in Footer.tsx and ProjectsGrid.tsx during this session).
- No case-study pages, testimonials, press, or additional project write-ups exist yet — future work must not invent them.

## Product Principles

- Lead with specific, real, verifiable technical depth over generic self-description — the site's credibility rests on concrete numbers and system detail, not adjectives.
- Optimize the primary path for a recruiter skimming quickly: get to "this person built something real and can be contacted" fast.
- Treat the turfgrass/plant-pathology domain as a genuine differentiator, not an oddity to downplay — the "why turfgrass, of all things" framing is intentional and should be preserved.
- Don't fabricate additional projects, testimonials, or metrics beyond what's confirmed; an honest thin "Other Projects" section is preferable to invented content.
