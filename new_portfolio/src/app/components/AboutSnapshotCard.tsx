"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { openResumeModal } from "./ResumeModal";

const HIGH_FIVE_ID = "portfolio-high-five";
const EMAIL_ADDRESS = "adityakatyal45678@gmail.com";
const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export default function AboutSnapshotCard() {
  const shouldReduceMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const [highFives, setHighFives] = useState<number | null>(null);
  const [hasStamped, setHasStamped] = useState(false);
  const [popId, setPopId] = useState(0);

  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    let active = true;

    const loadVotes = async () => {
      try {
        const res = await fetch("/api/vote");
        if (res.ok) {
          const data: Record<string, number> = await res.json();
          if (active) {
            setHighFives(data[HIGH_FIVE_ID] ?? 0);
            return;
          }
        }
      } catch {
        // Fallback to localStorage when offline/local without MongoDB
      }

      if (active) {
        const saved = Number(localStorage.getItem(HIGH_FIVE_ID) || "0");
        setHighFives(Number.isFinite(saved) ? saved : 0);
      }
    };

    loadVotes();

    return () => {
      active = false;
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(EMAIL_ADDRESS).catch(() => {});
    }
    setCopied(true);
    if (copyTimerRef.current) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  const handleHighFive = async () => {
    setHasStamped(true);
    setPopId((prev) => prev + 1);
    setHighFives((prev) => {
      const next = (prev ?? 0) + 1;
      try {
        localStorage.setItem(HIGH_FIVE_ID, String(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });

    try {
      const res = await fetch("/api/vote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ projectId: HIGH_FIVE_ID }),
      });
      if (res.ok) {
        const data: Record<string, number> = await res.json();
        if (typeof data[HIGH_FIVE_ID] === "number") {
          setHighFives(data[HIGH_FIVE_ID]);
        }
      }
    } catch {
      // Optimistic count remains intact if API is unavailable locally
    }
  };

  return (
    <div className="snapshot-card">
      <div className="snapshot-header">
        <span className="snapshot-stamp">Snapshot</span>
        <span className="snapshot-status">
          <span className="snapshot-status-dot" aria-hidden="true" />
          Open to work
        </span>
      </div>

      <dl className="snapshot-stats">
        <div className="snapshot-stat-row">
          <dt>Building</dt>
          <dd>DOCK &amp; media pipelines</dd>
        </div>
        <div className="snapshot-stat-row">
          <dt>Open Source</dt>
          <dd>4.1k+ PyPI downloads</dd>
        </div>
        <div className="snapshot-stat-row">
          <dt>Focus</dt>
          <dd>Distributed Systems &amp; AI APIs</dd>
        </div>
      </dl>

      <div className="snapshot-actions">
        <button
          type="button"
          className={`snapshot-btn ${copied ? "is-copied" : ""}`}
          onClick={handleCopyEmail}
          aria-live="polite"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {copied ? (
              <motion.span
                key="copied"
                className="snapshot-btn-inner"
                initial={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, filter: "blur(2px)", scale: 0.96 }
                }
                animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
                exit={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, filter: "blur(2px)", scale: 0.96 }
                }
                transition={{ duration: 0.16, ease: EASE_OUT }}
              >
                <i className="fa-solid fa-check" aria-hidden="true"></i>
                Copied Email
              </motion.span>
            ) : (
              <motion.span
                key="copy"
                className="snapshot-btn-inner"
                initial={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, filter: "blur(2px)", scale: 0.96 }
                }
                animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
                exit={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, filter: "blur(2px)", scale: 0.96 }
                }
                transition={{ duration: 0.16, ease: EASE_OUT }}
              >
                <i className="fa-regular fa-copy" aria-hidden="true"></i>
                Copy Email
              </motion.span>
            )}
          </AnimatePresence>
        </button>

        <button
          type="button"
          onClick={openResumeModal}
          className="snapshot-btn snapshot-resume-btn"
          aria-label="Open Resume viewer"
        >
          <i className="fa-regular fa-file-lines" aria-hidden="true"></i>
          <span>Resume</span>
        </button>

        <div className="highfive-wrap">
          <motion.button
            type="button"
            className={`snapshot-btn highfive-btn ${hasStamped ? "stamped" : ""}`}
            onClick={handleHighFive}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.94, rotate: -3 }}
            aria-label="Send a high-five"
          >
            <motion.span
              key={`hand-${popId}`}
              className="highfive-icon"
              initial={false}
              animate={
                popId > 0 && !shouldReduceMotion
                  ? { rotate: [0, -16, 12, 0], scale: [1, 1.25, 1] }
                  : undefined
              }
              transition={{ duration: 0.35, ease: EASE_OUT }}
            >
              <i className="fa-solid fa-hand" aria-hidden="true"></i>
            </motion.span>
            <span>High-Five</span>
            <span className="highfive-count">
              {highFives === null ? "–" : highFives}
            </span>
          </motion.button>

          <AnimatePresence>
            {popId > 0 && !shouldReduceMotion && (
              <motion.span
                key={`pop-${popId}`}
                className="highfive-pop"
                aria-hidden="true"
                initial={{ opacity: 1, y: 0, scale: 0.9 }}
                animate={{ opacity: 0, y: -22, scale: 1.05 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: EASE_OUT }}
              >
                +1!
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
