"use client";

import React, { useEffect, useState } from "react";
import ProjectPreviewList, { PreviewProjectItem } from "../components/ProjectPreviewList";

const PROJECTS: PreviewProjectItem[] = [
  {
    id: "voneer",
    name: "VONEER",
    year: "2026",
    shortDescription:
      "Zero-retention video processing workbench that transcodes to HLS and delivers straight to your own storage.",
    image: "/images/voneer-home.jpg",
    techStack: ["FastAPI", "Next.js", "Python", "Celery", "Docker", "MongoDB", "AWS S3", "HLS"],
    externalLink: "https://voneer.vercel.app",
    githubLink: "https://github.com/AdityaKatyal8899/Voneer",
    status: { type: "live", label: "Live" },
    expandedContent: {
      whatIsIt:
        "VONEER is a zero-retention video processing workbench. It ingests media, transcodes it into adaptive HLS streams via Celery workers, and delivers the output directly to your own object storage without retaining your files.",
      whyBuildIt:
        "I built VONEER to separate heavy video transcoding from long-term media hosting—giving developers a fast, ephemeral HLS pipeline without storage lock-in.",
    },
  },
  {
    id: "cowatch",
    name: "CoWatch",
    year: "2026",
    shortDescription:
      "Real-time watch party platform with sub-second synchronization and optimized HLS video pipeline.",
    image: "/images/project3.png",
    techStack: ["FastAPI", "Next.js", "Docker", "Redis", "Celery", "Supabase", "FFmpeg", "AWS"],
    externalLink: "https://cowatch-theta.vercel.app/",
    githubLink: "https://github.com/AdityaKatyal8899/CoWatch-Dev-env",
    status: { type: "live", label: "Live" },
    expandedContent: {
      whatIsIt:
        "CoWatch is a watch-party platform designed for synchronized media playback. It leverages WebSockets for real-time state broadcasts and incorporates dynamic drift-correction algorithms to keep multiple client viewports synced within a fraction of a second. It includes optimized media processing streams using HLS segmenting.",
      whyBuildIt:
        "I built CoWatch to learn about real-time communications and media transport protocols. I wanted to understand how to handle large volumes of WebSocket connections efficiently and resolve playback synchronization discrepancies across varying network latency boundaries.",
    },
  },
  {
    id: "dock",
    name: "DOCK",
    year: "2026",
    shortDescription:
      "Local-first project setup CLI (Deployment Operations and Configurations Kit) that validates dock.yaml and coordinates Docker.",
    image: "/images/dock.png",
    techStack: ["Python", "CLI", "Docker", "YAML", "PyPI"],
    externalLink: "https://www.dockcloud.online/",
    githubLink: "https://github.com/AdityaKatyal8899/DOCK",
    status: { type: "live", label: "v0.2.1" },
    expandedContent: {
      whatIsIt:
        "Dock (Deployment Operations and Configurations Kit) is a local-first project setup CLI. Describe a project in dock.yaml, and Dock validates the config and coordinates your local Docker installation to initialize and run the container.",
    },
  },
  {
    id: "katyalstore",
    name: "KatyalStore",
    year: "2025",
    shortDescription:
      "A clean Android application distribution store for exploring and downloading projects.",
    image: "/images/katyalstore.png",
    techStack: ["Next.js", "TypeScript", "TailwindCSS", "MongoDB", "Vercel"],
    externalLink: "https://katyalstore.vercel.app/",
    githubLink: "https://github.com/AdityaKatyal8899/KatyalStore",
    status: { type: "live", label: "Live" },
    expandedContent: {
      whatIsIt:
        "KatyalStore acts as a self-hosted App Store repository for Android packages. It provides download logs, package version tracking, and simple descriptions for Android utilities I build.",
      whyBuildIt:
        "I built KatyalStore to simplify how I share APK releases. Rather than distributing raw files via cloud links, I wanted a central, readable dashboard where users could explore version logs and download package binaries securely.",
    },
  },
];

export default function ProjectsPage() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  // Open matching card when navigated via hash (e.g. /projects#cowatch)
  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (!hash || !PROJECTS.some((p) => p.id === hash)) return;

    const frame = requestAnimationFrame(() => {
      setExpandedId(hash);
      document.getElementById(`card-${hash}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  // Listen for Escape key globally to collapse any expanded card
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setExpandedId(null);
      }
    };
    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
  }, []);

  const handleToggle = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="page-container">
      <section className="projects reveal show" id="projects" style={{ maxWidth: "1000px", margin: "0 auto", width: "100%" }}>
        <h2 className="section-title" style={{ marginBottom: "48px" }}>Project Explorer</h2>

        <ProjectPreviewList
          items={PROJECTS}
          mode="accordion"
          yearBadge="2025 – 2026"
          expandedId={expandedId}
          onToggleExpand={handleToggle}
          ariaLabel="Projects Accordion Explorer"
        />
      </section>
    </div>
  );
}
