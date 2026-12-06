"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import ProjectPreviewList, { PreviewProjectItem } from "./components/ProjectPreviewList";
import GitHubChart from "./components/GitHubChart";
import HeroTerminal from "./components/HeroTerminal";
import AboutSnapshotCard from "./components/AboutSnapshotCard";
import ParticleReveal from "./components/ParticleReveal";
import { openResumeModal } from "./components/ResumeModal";

const FEATURED_PROJECTS: PreviewProjectItem[] = [
  {
    id: "cowatch",
    name: "CoWatch",
    year: "2026",
    shortDescription:
      "Real-time watch-party synchronization engine using WebSockets, drift correction, and an optimized HLS streaming pipeline.",
    image: "/images/project3.png",
    techStack: ["FastAPI", "Next.js", "Docker", "Redis", "HLS", "AWS"],
    externalLink: "https://cowatch-theta.vercel.app/",
    githubLink: "https://github.com/AdityaKatyal8899/CoWatch-Dev-env",
    internalLink: "/projects#cowatch",
    status: { type: "live", label: "Live" },
  },
  {
    id: "seatlock",
    name: "SeatLock",
    year: "2026",
    shortDescription:
      "Concurrency-safe resource allocation package for Python with atomic booking, cancellation, and timeout semantics.",
    image: "/images/pack1.png",
    techStack: ["Python", "Concurrency", "Locking Patterns", "PyPI"],
    externalLink: "https://pypi.org/project/seatlock/",
    githubLink: "https://github.com/AdityaKatyal8899/Packages/tree/main/Allocation-Package",
    internalLink: "/open-source#seatlock",
    status: { type: "live", label: "PyPI Package" },
  },
];

export default function HomePage() {
  useEffect(() => {
    const timer = setTimeout(() => {
      window.dispatchEvent(new CustomEvent("heroAnimationComplete"));
    }, 420);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Scroll reveal observer (fires once per section so content never vanishes on scroll-back)
    const reveals = document.querySelectorAll(".reveal:not(.show)");
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );
    reveals.forEach((el) => revealObserver.observe(el));
    return () => revealObserver.disconnect();
  }, []);

  return (
    <div className="home-container">
      {/* 🚀 Hero Section */}
      <section className="intro reveal show">
        <ParticleReveal trigger="mount" duration={0.58} style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center" }}>
          <h1 className="hero-heading">Hi, I'm Aditya — Full-Stack Developer & Backend Engineer</h1>
          <p className="hero-subtitle">Building intelligent and aesthetic experiences with code.</p>
          <div className="hero-actions">
            <a href="#featured-projects" className="neubrutal-btn">
              Explore Work <span className="btn-arrow">&darr;</span>
            </a>
            <button type="button" onClick={openResumeModal} className="neubrutal-btn secondary">
              View Resume
            </button>
          </div>
        </ParticleReveal>
      </section>

      <div className="section-divider reveal"></div>

      {/* 👤 About Summary (2-Column Bento) */}
      <section className="about reveal" id="about-summary">
        <ParticleReveal trigger="scroll" duration={0.52} className="about-inner">
          <h2 className="section-title">About Me</h2>

          <div className="about-bento-grid">
            <div className="about-bento-bio">
              <p className="about-text">
                I'm Aditya Katyal — a passionate Full Stack Developer and AI enthusiast who loves building practical, elegant, and fast applications.
                I focus on crafting immersive user experiences with solid backend logic, blending creativity with system design precision.
              </p>
              <p className="about-text">
                My engineering journey revolves around exploring AI integrations, system intelligence, and efficient automation.
                I build highly responsive systems, media pipelines, and full-stack solutions to solve real-world problems.
              </p>
              <div className="about-bento-cta">
                <Link href="/about" className="neubrutal-btn">
                  Read My Full Story <span className="btn-arrow">&rarr;</span>
                </Link>
              </div>
            </div>

            <AboutSnapshotCard />
          </div>
        </ParticleReveal>
      </section>

      <div className="section-divider reveal"></div>

      {/* 📊 GitHub Contributions Chart */}
      <section className="reveal" style={{ display: "flex", justifyContent: "center", width: "100%", maxWidth: "900px", margin: "0 auto 30px auto" }}>
        <ParticleReveal trigger="scroll" duration={0.52} style={{ width: "100%" }}>
          <GitHubChart />
        </ParticleReveal>
      </section>

      <div className="section-divider reveal"></div>

      {/* 💻 Interactive Command Prompt */}
      <section className="reveal" style={{ display: "flex", justifyContent: "center", width: "100%", maxWidth: "900px", margin: "0 auto 30px auto" }}>
        <ParticleReveal trigger="scroll" duration={0.72} style={{ width: "100%", display: "flex", justifyContent: "center" }}>
          <HeroTerminal />
        </ParticleReveal>
      </section>

      <div className="section-divider reveal"></div>

      {/* 🎓 Education */}
      <section className="about reveal" id="education-summary">
        <ParticleReveal trigger="scroll" duration={0.52} className="about-inner">
          <h3 className="subsection-title">Education</h3>
          <ul className="education-list" style={{ textAlign: "left", listStyle: "none", padding: 0 }}>
            <li className="education-item">
              <div className="edu-left">
                <img className="edu-logo" src="/images/1.png" alt="College Logo" width="32" height="32" />
                <div className="edu-texts">
                  <div className="edu-title">Abdul Kalam Technical University, Lucknow</div>
                  <div className="edu-sub">Bachelor's Degree of Computer Science and Engineering (BTech)</div>
                </div>
              </div>
              <div className="edu-year">2023 - 2027</div>
            </li>
            <li className="education-item">
              <div className="edu-left">
                <img className="edu-logo" src="/images/2.png" alt="School Logo" width="32" height="32" />
                <div className="edu-texts">
                  <div className="edu-title">Gagan Public School(CBSE), Aligarh</div>
                  <div className="edu-sub">Intermediate (Class 12th)</div>
                </div>
              </div>
              <div className="edu-year">2021 - 2023</div>
            </li>
          </ul>
        </ParticleReveal>
      </section>

      <div className="section-divider reveal"></div>

      {/* 🏆 Featured Projects previews */}
      <section className="projects reveal" id="featured-projects">
        <ParticleReveal trigger="scroll" duration={0.52} className="about-inner">
          <h2 className="section-title">Featured Work</h2>

          <ProjectPreviewList
            items={FEATURED_PROJECTS}
            mode="navigate"
            yearBadge="2026"
            ariaLabel="Featured Work List"
          />

          <div style={{ marginTop: "35px" }}>
            <Link href="/projects" className="neubrutal-btn">
              View All Projects <span className="btn-arrow">&rarr;</span>
            </Link>
          </div>
        </ParticleReveal>
      </section>

      {/* <div className="section-divider reveal show"></div> */}

      {/* 💡 Major Ideas I'm Exploring */}
      {/* <section className="about reveal show" id="ideas-exploring">
        <div className="about-inner">
          <h2 className="section-title">Ideas I'm Exploring</h2>
          <div className="about-badges" style={{ marginTop: "24px" }}>
            <div className="badge">
              <i className="fa-solid fa-brain"></i> [Idea Placeholder 1]
            </div>
            <div className="badge">
              <i className="fa-solid fa-network-wired"></i> [Idea Placeholder 2]
            </div>
            <div className="badge">
              <i className="fa-solid fa-microchip"></i> [Idea Placeholder 3]
            </div>
          </div>
        </div>
      </section> */}
    </div>
  );
}
