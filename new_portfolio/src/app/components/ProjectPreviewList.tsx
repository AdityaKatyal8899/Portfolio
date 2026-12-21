"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useVelocity,
  useReducedMotion,
} from "motion/react";
import { getTechIcon } from "./techIcons";

export interface PreviewProjectItem {
  id: string;
  name: string;
  year: string;
  shortDescription: string;
  image: string;
  techStack: string[];
  externalLink?: string;
  githubLink?: string;
  internalLink?: string;
  status?: {
    type: "live" | "dev" | "archived";
    label: string;
  };
  expandedContent?: {
    whatIsIt: string;
    whyBuildIt?: string;
  };
}

interface ProjectPreviewListProps {
  items: PreviewProjectItem[];
  mode: "navigate" | "accordion";
  yearBadge?: string;
  expandedId?: string | null;
  onToggleExpand?: (id: string) => void;
  ariaLabel?: string;
}

const CARD_WIDTH = 290;
const CARD_HEIGHT_ESTIMATE = 240;
const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export default function ProjectPreviewList({
  items,
  mode,
  yearBadge,
  expandedId,
  onToggleExpand,
  ariaLabel = "Projects List",
}: ProjectPreviewListProps) {
  const router = useRouter();
  const shouldReduceMotion = useReducedMotion();

  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [dismissedId, setDismissedId] = useState<string | null>(null);
  const [canHover, setCanHover] = useState(false);
  const [portalTarget, setPortalTarget] = useState<HTMLElement | null>(null);
  const leaveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const mouseX = useMotionValue(-999);
  const mouseY = useMotionValue(-999);

  const springConfig = { stiffness: 280, damping: 26, mass: 0.65 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const velocityX = useVelocity(mouseX);
  const rawVelocityTilt = useTransform(velocityX, [-1200, 0, 1200], [-4.5, 0, 4.5]);
  const smoothVelocityTilt = useSpring(rawVelocityTilt, { stiffness: 220, damping: 24 });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => {
      setCanHover(mq.matches);
      setPortalTarget(document.body);
    };
    const frame = requestAnimationFrame(update);
    mq.addEventListener("change", update);
    return () => {
      cancelAnimationFrame(frame);
      mq.removeEventListener("change", update);
    };
  }, []);

  const updatePointerPosition = useCallback(
    (clientX: number, clientY: number) => {
      if (!canHover) return;
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      const offsetX = 24;
      const offsetY = -110;

      // Flip left if near right edge so the Polaroid + left close button never clip
      const preferredX =
        clientX + offsetX + CARD_WIDTH > vw - 16
          ? clientX - CARD_WIDTH - 24
          : clientX + offsetX;

      const clampedX = Math.min(Math.max(46, preferredX), vw - CARD_WIDTH - 16);
      // Keep below the floating top navbar (88px) and above bottom edge
      const clampedY = Math.min(
        Math.max(88, clientY + offsetY),
        vh - CARD_HEIGHT_ESTIMATE - 16
      );

      mouseX.set(clampedX);
      mouseY.set(clampedY);
    },
    [canHover, mouseX, mouseY]
  );

  const clearLeaveTimer = () => {
    if (leaveTimerRef.current) {
      clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }
  };

  const handleRowEnter = (index: number, e: React.MouseEvent<HTMLDivElement>) => {
    if (!canHover) return;
    clearLeaveTimer();
    const item = items[index];
    if (dismissedId && item?.id !== dismissedId) {
      setDismissedId(null);
    }
    updatePointerPosition(e.clientX, e.clientY);
    setHoveredIndex(index);
  };

  const handleRowMove = () => {
    if (!canHover) return;
    clearLeaveTimer();
  };

  const handleListLeave = () => {
    clearLeaveTimer();
    leaveTimerRef.current = setTimeout(() => {
      setHoveredIndex(null);
      setDismissedId(null);
    }, 90);
  };

  const handleRowClick = (item: PreviewProjectItem) => {
    if (mode === "navigate" && item.internalLink) {
      router.push(item.internalLink);
    } else if (mode === "accordion" && onToggleExpand) {
      onToggleExpand(item.id);
    }
  };

  const handleRowKeyDown = (e: React.KeyboardEvent<HTMLDivElement>, item: PreviewProjectItem) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleRowClick(item);
    } else if (e.key === "Escape" && mode === "accordion" && expandedId === item.id && onToggleExpand) {
      e.preventDefault();
      onToggleExpand(item.id);
    }
  };

  const stopPropagation = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  const hoveredItem = hoveredIndex !== null ? items[hoveredIndex] : null;
  const isHoveredExpanded =
    mode === "accordion" && hoveredItem !== null && expandedId === hoveredItem.id;
  const activeItem =
    hoveredItem && hoveredItem.id !== dismissedId && !isHoveredExpanded
      ? hoveredItem
      : null;
  const baseTilt = hoveredIndex !== null ? (hoveredIndex % 2 === 0 ? -2.2 : 2.2) : 0;

  const polaroidOverlay =
    canHover && portalTarget
      ? createPortal(
          <AnimatePresence>
            {activeItem && (
              <motion.div
                key="polaroid-preview-overlay"
                className="polaroid-preview-shell"
                style={{
                  x: shouldReduceMotion ? mouseX : smoothX,
                  y: shouldReduceMotion ? mouseY : smoothY,
                  rotate: shouldReduceMotion ? 0 : smoothVelocityTilt,
                }}
                initial={{
                  opacity: 0,
                  scale: shouldReduceMotion ? 1 : 0.94,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  scale: shouldReduceMotion ? 1 : 0.96,
                  transition: { duration: 0.12, ease: EASE_OUT },
                }}
                transition={{
                  opacity: { duration: 0.16, ease: EASE_OUT },
                  scale: { duration: 0.18, ease: EASE_OUT },
                }}
              >
                <motion.div
                  className="polaroid-preview-card"
                  animate={{ rotate: shouldReduceMotion ? 0 : baseTilt }}
                  transition={{ type: "spring", stiffness: 260, damping: 20 }}
                  onMouseEnter={clearLeaveTimer}
                  onMouseLeave={handleListLeave}
                >
                  <button
                    type="button"
                    className="polaroid-close-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      setDismissedId(activeItem.id);
                    }}
                    aria-label={`Close ${activeItem.name} preview`}
                    title="Close preview"
                  >
                    ✕
                  </button>
                  <div className="polaroid-image-frame">
                    <img
                      key={activeItem.id}
                      src={activeItem.image}
                      alt={activeItem.name}
                      className="polaroid-image"
                    />
                  </div>
                  <div className="polaroid-caption">
                    <span className="polaroid-title">{activeItem.name}</span>
                    <span className="polaroid-year">{activeItem.year}</span>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          portalTarget
        )
      : null;

  return (
    <div className="preview-work-wrapper">
      {yearBadge && (
        <div className="preview-year-row">
          <span className="preview-year-stamp">{yearBadge}</span>
        </div>
      )}

      <div
        className={`preview-work-list mode-${mode}`}
        role={mode === "accordion" ? "tablist" : "list"}
        aria-label={ariaLabel}
        onMouseLeave={handleListLeave}
      >
        {items.map((item, idx) => {
          const isExpanded = mode === "accordion" && expandedId === item.id;
          const isHovered = hoveredIndex === idx;

          return (
            <PreviewWorkCard
              key={item.id}
              item={item}
              mode={mode}
              isExpanded={isExpanded}
              isHovered={isHovered}
              onMouseEnter={(e) => handleRowEnter(idx, e)}
              onMouseMove={handleRowMove}
              onClick={() => handleRowClick(item)}
              onKeyDown={(e) => handleRowKeyDown(e, item)}
              stopPropagation={stopPropagation}
            />
          );
        })}
      </div>

      {polaroidOverlay}
    </div>
  );
}

interface PreviewWorkCardProps {
  item: PreviewProjectItem;
  mode: "navigate" | "accordion";
  isExpanded: boolean;
  isHovered: boolean;
  onMouseEnter: (e: React.MouseEvent<HTMLDivElement>) => void;
  onMouseMove: (e: React.MouseEvent<HTMLDivElement>) => void;
  onClick: () => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLDivElement>) => void;
  stopPropagation: (e: React.MouseEvent) => void;
}

function PreviewWorkCard({
  item,
  mode,
  isExpanded,
  isHovered,
  onMouseEnter,
  onMouseMove,
  onClick,
  onKeyDown,
  stopPropagation,
}: PreviewWorkCardProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [drawerHeight, setDrawerHeight] = useState(0);

  useEffect(() => {
    const el = contentRef.current;
    if (!el || mode !== "accordion") return;

    const updateHeight = () => setDrawerHeight(el.scrollHeight);
    updateHeight();

    if (typeof ResizeObserver !== "undefined") {
      const observer = new ResizeObserver(updateHeight);
      observer.observe(el);
      return () => observer.disconnect();
    }
  }, [isExpanded, item.expandedContent, mode]);

  return (
    <div
      id={`card-${item.id}`}
      className={`preview-work-row ${isHovered ? "is-hovered" : ""} ${isExpanded ? "expanded" : ""}`}
      role="button"
      tabIndex={0}
      aria-expanded={mode === "accordion" ? isExpanded : undefined}
      aria-controls={mode === "accordion" ? `content-${item.id}` : undefined}
      onMouseEnter={onMouseEnter}
      onMouseMove={onMouseMove}
      onClick={onClick}
      onKeyDown={onKeyDown}
    >
      <div className="card-top-header">
        <div className="header-left">
          <h3 className="preview-card-heading">
            {item.externalLink ? (
              <a
                href={item.externalLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={stopPropagation}
                className="preview-row-title"
                aria-label={`Visit live site for ${item.name}`}
              >
                {item.name}
                <span className="preview-row-arrow">↗</span>
              </a>
            ) : (
              <span className="preview-row-title">{item.name}</span>
            )}
          </h3>
          {item.status && (
            <span className={`status-badge ${item.status.type}`}>
              {item.status.type !== "archived" && <span className="dot">●</span>}
              {item.status.label}
            </span>
          )}
        </div>

        <div className="header-right">
          {item.githubLink && (
            <a
              href={item.githubLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={stopPropagation}
              className="github-link-btn"
              title="View Codebase"
              aria-label={`View GitHub repository for ${item.name}`}
            >
              <i className="fa-brands fa-github"></i> GitHub
            </a>
          )}
          {mode === "accordion" && (
            <span className="expand-indicator" aria-hidden="true">
              <i className="fa-solid fa-chevron-down"></i>
            </span>
          )}
        </div>
      </div>

      <p className="preview-card-desc">{item.shortDescription}</p>

      <div className="preview-card-footer">
        <div className="project-tech-pills" aria-label="Tech stack">
          {item.techStack.map((tech) => {
            const TechIcon = getTechIcon(tech);
            return (
              <span key={tech} className="project-tech-pill">
                <TechIcon size={12} className="skills-pill-icon" aria-hidden="true" />
                <span>{tech}</span>
              </span>
            );
          })}
        </div>
        {mode === "navigate" && (
          <span className="preview-row-detail-hint" aria-hidden="true">
            Details &rarr;
          </span>
        )}
      </div>

      {mode === "accordion" && item.expandedContent && (
        <div
          id={`content-${item.id}`}
          className="expanded-drawer"
          aria-hidden={!isExpanded}
          style={{
            height: isExpanded ? `${drawerHeight}px` : "0px",
          }}
        >
          <div ref={contentRef} className="expanded-drawer-inner">
            <div className="doc-section">
              <h4>What is it?</h4>
              <p>{item.expandedContent.whatIsIt}</p>
            </div>
            {item.expandedContent.whyBuildIt && (
              <div className="doc-section">
                <h4>Why did I build it?</h4>
                <p>{item.expandedContent.whyBuildIt}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
