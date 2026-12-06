"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import {
  Home,
  User,
  FolderKanban,
  Archive,
  Code2,
  Cpu,
  Gamepad2,
  Mail,
  ChevronRight,
} from "lucide-react";
import { AnimatedThemeToggler } from "./AnimatedThemeToggler";

const NAV_ITEMS = [
  { href: "/", label: "Home", Icon: Home },
  { href: "/about", label: "About", Icon: User },
  { href: "/projects", label: "Projects", Icon: FolderKanban },
  { href: "/past-projects", label: "Past Projects", Icon: Archive },
  { href: "/open-source", label: "Open Source", Icon: Code2 },
  { href: "/skills", label: "Skills", Icon: Cpu },
  { href: "/touching-grass", label: "Touching Grass", Icon: Gamepad2 },
  { href: "/contact", label: "Contact", Icon: Mail },
];

export default function Navbar() {
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);
  const [heroFinished, setHeroFinished] = useState(pathname !== "/");

  useEffect(() => {
    if (pathname !== "/") {
      const frame = requestAnimationFrame(() => setHeroFinished(true));
      return () => cancelAnimationFrame(frame);
    }

    const frame = requestAnimationFrame(() => setHeroFinished(false));
    const handleComplete = () => setHeroFinished(true);
    window.addEventListener("heroAnimationComplete", handleComplete);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("heroAnimationComplete", handleComplete);
    };
  }, [pathname]);

  const toggleMenu = () => {
    setIsOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <header className="site-header">
      {/* Desktop Floating Light Neubrutalist Pill Navbar */}
      <nav
        className={`desktop-nav-pill ${heroFinished ? "show-nav" : "hide-nav"}`}
        aria-label="Primary Navigation"
      >
        <div className="desktop-nav-links">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`desktop-nav-link ${isActive ? "active" : ""}`}
              >
                {isActive && (
                  <motion.span
                    layoutId="desktop-nav-active-pill"
                    className="desktop-nav-active-bg"
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 380, damping: 32 }
                    }
                  />
                )}
                <span className="desktop-nav-label">{item.label}</span>
              </Link>
            );
          })}
        </div>

        <div className="desktop-nav-divider" aria-hidden="true" />

        <AnimatedThemeToggler className="desktop-theme-toggler" />
      </nav>

      {/* Mobile Collapsible Icon Pill Sidebar */}
      <div
        className={`mobile-sidebar-dock ${isOpen ? "open" : ""} ${heroFinished ? "show-nav" : "hide-nav"}`}
      >
        <nav className="mobile-sidebar-pill" aria-label="Mobile Navigation">
          <div className="mobile-sidebar-links">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.Icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className={`mobile-sidebar-link ${isActive ? "active" : ""}`}
                  aria-label={item.label}
                  title={item.label}
                >
                  {isActive && (
                    <motion.span
                      layoutId="mobile-nav-active-pill"
                      className="mobile-sidebar-active-bg"
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 380, damping: 32 }
                      }
                    />
                  )}
                  <Icon size={17} strokeWidth={2.2} className="mobile-sidebar-icon" />
                </Link>
              );
            })}
          </div>

          <div className="mobile-sidebar-divider" aria-hidden="true" />

          <AnimatedThemeToggler className="mobile-theme-toggler" />
        </nav>

        <button
          type="button"
          className="mobile-sidebar-toggle"
          onClick={toggleMenu}
          aria-label={isOpen ? "Collapse navigation" : "Expand navigation"}
          aria-expanded={isOpen}
        >
          <ChevronRight size={16} strokeWidth={2.5} className="mobile-sidebar-arrow" />
        </button>
      </div>
    </header>
  );
}
