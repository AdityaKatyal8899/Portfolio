"use client";

import React, { useEffect, useState } from "react";
import ProjectPreviewList, { PreviewProjectItem } from "../components/ProjectPreviewList";

const PAST_PROJECTS: PreviewProjectItem[] = [
  {
    id: "kundli",
    name: "Kundli-WebApp",
    year: "2026",
    shortDescription:
      "High-precision astrology platform combining algorithmic celestial calculations with horoscopes.",
    image: "/images/project4.png",
    techStack: ["FastAPI", "Next.js", "PostgreSQL", "Astrology Domain Logic"],
    externalLink: "https://kundli-web-app.vercel.app/",
    githubLink: "https://github.com/AdityaKatyal8899/Kundli-WebApp",
    status: { type: "archived", label: "Archived" },
    expandedContent: {
      whatIsIt:
        "Kundli-WebApp is a mathematical calculations and astrology charting tool. It processes geographical coordinates and birth details to output astronomical positions, horoscopes, and chart matchings with high precision.",
      whyBuildIt:
        "I built this to practice turning complex formulas and astronomical coordinate calculations into clean, modular API services. I wanted to structure mathematical domains separate from interface representations for testing validity.",
    },
  },
  {
    id: "temp-share",
    name: "Temp Share",
    year: "2025",
    shortDescription:
      "Secure file sharing platform with automatic expiry policies and dynamic access tokens.",
    image: "/images/project2.png",
    techStack: ["React", "Flask", "Cloudinary", "Expiring LIFOs"],
    externalLink: "https://tempshare-ten.vercel.app/",
    githubLink: "https://github.com/AdityaKatyal8899/temp-front",
    status: { type: "archived", label: "Archived" },
    expandedContent: {
      whatIsIt:
        "Temp Share is an ephemeral storage service letting users upload documents and receive time-bound ownership access codes. Files are automatically expunged from the server and CDN when the expiration time expires.",
      whyBuildIt:
        "I built this to explore storage lifecycle policies and secure resource access tokens. I wanted to build a simple utility that guarantees automatic cleanups of temporary resources without manual cron script monitoring.",
    },
  },
  {
    id: "omaju",
    name: "Omaju",
    year: "2025",
    shortDescription:
      "A microservice-based AI orchestration hub facilitating text chat, VQA, and speech conversations.",
    image: "/images/project1.png",
    techStack: ["Next.js", "Flask", "Node.js", "MongoDB", "Gemini API", "Hugging Face", "PyTorch"],
    externalLink: "https://omaju-onboarding.vercel.app/",
    githubLink: "https://github.com/AdityaKatyal8899/Omaju",
    status: { type: "live", label: "Live" },
    expandedContent: {
      whatIsIt:
        "Omaju is an AI service orchestrator linking speech conversion, Visual Question Answering (VQA), and canvas generation interfaces. It manages multiple sub-services that communicate asynchronously to process user media inputs.",
      whyBuildIt:
        "I wanted to understand microservices architecture, specifically how to decouple CPU-heavy image generation models from frontend client requests. It served as a learning pipeline for API gateways and task queues.",
    },
  },
  {
    id: "findmyclicks",
    name: "FindMyClicks (FMC)",
    year: "2024",
    shortDescription:
      "An intelligent face embedding matching and finder platform that searches large volumes of images.",
    image: "/images/findmyclicks.png",
    techStack: ["Python", "FastAPI", "Face Recognition", "Dlib", "JavaScript", "CSS"],
    externalLink: "https://findmyclicks.vercel.app",
    githubLink: "https://github.com/AdityaKatyal8899/FindMyClicks",
    status: { type: "archived", label: "Archived" },
    expandedContent: {
      whatIsIt:
        "FindMyClicks (FMC) is a face embedding search engine. It processes reference face samples and scans massive sets of pictures to identify occurrences of that specific face in seconds, eliminating manual file reviews.",
      whyBuildIt:
        "I built this to explore computer vision libraries and automated facial detection workflows. I wanted to understand face coordinate mapping, spatial facial landmarks, and search optimizations over local file directories.",
    },
  },
  {
    id: "the-site",
    name: "THE Language Official Site",
    year: "2024",
    shortDescription:
      "The official download, documentation, and support site for THE programming language.",
    image: "/images/the_site.png",
    techStack: ["Next.js", "TypeScript", "TailwindCSS", "Vercel"],
    externalLink: "https://the-lang-official.vercel.app/",
    githubLink: "https://github.com/AdityaKatyal8899/THE_Site",
    status: { type: "archived", label: "Archived" },
    expandedContent: {
      whatIsIt:
        "THE Language Official Site is the documentation and distribution hub for THE programming language. It hosts language references, syntax tutorials, binary compiler releases, and links to community discussions.",
      whyBuildIt:
        "I built this page to support my custom compiler release and make downloading compiler binaries straightforward. It allowed me to design a structured reference documentation page for new users of the language.",
    },
  },
];

export default function PastProjectsPage() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (!hash || !PAST_PROJECTS.some((p) => p.id === hash)) return;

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
      <section className="projects reveal show" id="past-projects" style={{ maxWidth: "1000px", margin: "0 auto", width: "100%" }}>
        <h2 className="section-title" style={{ marginBottom: "48px" }}>Past Projects</h2>

        <ProjectPreviewList
          items={PAST_PROJECTS}
          mode="accordion"
          yearBadge="2024 – 2026"
          expandedId={expandedId}
          onToggleExpand={handleToggle}
          ariaLabel="Past Projects Accordion Explorer"
        />
      </section>
    </div>
  );
}
