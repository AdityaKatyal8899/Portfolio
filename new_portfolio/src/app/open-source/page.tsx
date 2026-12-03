"use client";

import React, { useEffect, useState } from "react";
import ProjectPreviewList, { PreviewProjectItem } from "../components/ProjectPreviewList";

const PACKAGES: PreviewProjectItem[] = [
  {
    id: "seatlock",
    name: "SeatLock",
    year: "2026",
    shortDescription:
      "Concurrency-safe resource allocation engine with lock, book, cancel, and timeout semantics.",
    image: "/images/pack1.png",
    techStack: ["Python", "Threading", "Concurrency Control", "PyPI"],
    externalLink: "https://pypi.org/project/seatlock/",
    githubLink: "https://github.com/AdityaKatyal8899/Packages/tree/main/Allocation-Package",
    status: { type: "live", label: "PyPI Package" },
    expandedContent: {
      whatIsIt:
        "SeatLock is a reusable Python engine designed to handle concurrency-safe resource allocation using lock, book, cancel, and timeout semantics. It is published to PyPI for real-world integration, with over 1.2k+ downloads worldwide.",
      whyBuildIt:
        "I built SeatLock to implement a clean, reuseable concurrency control model for distributed scheduling domains. I wanted to prevent race conditions during concurrent bookings without tying the logic to a specific database backend.",
    },
  },
  {
    id: "mediainfo-py",
    name: "mediainfo-py",
    year: "2025",
    shortDescription:
      "Lightweight Python wrapper for FFmpeg's ffprobe to extract rich video metadata.",
    image: "/images/pack2.png",
    techStack: ["Python", "FFmpeg", "ffprobe", "Media Processing", "PyPI"],
    externalLink: "https://pypi.org/project/mediainfo-py/",
    githubLink: "https://github.com/AdityaKatyal8899/Packages/tree/main/Media-Package",
    status: { type: "live", label: "PyPI Package" },
    expandedContent: {
      whatIsIt:
        "mediainfo-py is a lightweight Python package that wraps FFmpeg’s ffprobe functionality to extract essential video metadata such as resolution, frame rate (FPS), codec, and duration using a clean, Pythonic interface.",
      whyBuildIt:
        "I built mediainfo-py because I needed a simple, lightweight wrapper for reading media stream headers without importing bloated frameworks. It has gained traction with over 2.9k+ downloads worldwide.",
    },
  },
];

export default function OpenSourcePage() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (!hash || !PACKAGES.some((p) => p.id === hash)) return;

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
      <section className="projects reveal show" id="packages" style={{ maxWidth: "1000px", margin: "0 auto", width: "100%" }}>
        <h2 className="section-title" style={{ marginBottom: "48px" }}>Open Source Projects</h2>

        <ProjectPreviewList
          items={PACKAGES}
          mode="accordion"
          yearBadge="PyPI Packages"
          expandedId={expandedId}
          onToggleExpand={handleToggle}
          ariaLabel="Open Source Accordion Explorer"
        />
      </section>
    </div>
  );
}
