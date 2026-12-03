"use client";

import React from "react";
import { getTechIcon } from "../components/techIcons";

interface SkillGroup {
  id: string;
  category: string;
  summary: string;
  items: string[];
}

const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "backend",
    category: "Backend & APIs",
    summary: "Designing fast APIs, concurrency control, and reliable data pipelines.",
    items: ["Python", "FastAPI", "SQL", "MongoDB", "WebSockets", "Concurrency Control"],
  },
  {
    id: "infra",
    category: "Systems & Infra",
    summary: "Containerized workflows, async task queues, and cloud edge deployments.",
    items: ["Docker", "Redis", "Celery", "AWS EC2", "AWS S3", "CloudFront", "Lambda"],
  },
  {
    id: "media-ai",
    category: "Media & AI",
    summary: "Streaming pipelines, metadata extraction, and model orchestration.",
    items: [
      "FFmpeg",
      "ffprobe",
      "OpenCV",
      "Gemini API",
      "PyTorch",
      "Hugging Face",
      "Antigravity",
      "Codex",
    ],
  },
  {
    id: "frontend",
    category: "Frontend & Tooling",
    summary: "Interactive interfaces, developer CLIs, and responsive UI motion.",
    items: ["Next.js", "React", "TypeScript", "JavaScript", "Motion", "CLI Tooling"],
  },
];

export default function SkillsPage() {
  return (
    <div className="page-container">
      <section className="skills reveal show" id="skills">
        <h2 className="section-title">Skills</h2>

        <div className="skills-bento-grid">
          {SKILL_GROUPS.map((group) => (
            <article key={group.id} className="skills-bento-card">
              <div className="skills-bento-header">
                <span className="skills-category-stamp">{group.category}</span>
              </div>
              <p className="skills-bento-summary">{group.summary}</p>
              <div className="skills-pill-list">
                {group.items.map((label) => {
                  const Icon = getTechIcon(label);
                  return (
                    <span key={label} className="skills-pill">
                      <Icon size={14} className="skills-pill-icon" aria-hidden="true" />
                      <span>{label}</span>
                    </span>
                  );
                })}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
