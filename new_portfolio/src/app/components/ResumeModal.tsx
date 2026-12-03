"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function openResumeModal() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("openResumeModal"));
  }
}

export default function ResumeModal() {
  const shouldReduceMotion = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);
  const [portalTarget, setPortalTarget] = useState<HTMLElement | null>(null);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setPortalTarget(document.body);
    });
    const handleOpen = () => setIsOpen(true);
    window.addEventListener("openResumeModal", handleOpen);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("openResumeModal", handleOpen);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  if (!portalTarget) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="resume-modal-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsOpen(false);
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0.14 : 0.18, ease: EASE_OUT }}
          role="dialog"
          aria-modal="true"
          aria-label="Resume Viewer"
        >
          <motion.div
            className="resume-modal-card"
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.96, y: 8 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.97, y: 4 }
            }
            transition={{ duration: shouldReduceMotion ? 0.14 : 0.22, ease: EASE_OUT }}
          >
            <div className="resume-modal-header">
              <div className="resume-modal-title-group">
                <span className="snapshot-stamp">Resume</span>
                <span className="resume-modal-filename">Aditya_Katyal_Resume.pdf</span>
              </div>

              <div className="resume-modal-actions">
                <a
                  href="/Resume.pdf"
                  download="Aditya_Katyal_Resume.pdf"
                  className="resume-modal-action-btn primary"
                >
                  <i className="fa-solid fa-download" aria-hidden="true"></i>
                  <span>Download</span>
                </a>
                <a
                  href="/Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="resume-modal-action-btn"
                  title="Open PDF in new tab"
                >
                  <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
                </a>
                <button
                  type="button"
                  className="resume-modal-close-btn"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close resume viewer"
                >
                  <i className="fa-solid fa-xmark" aria-hidden="true"></i>
                </button>
              </div>
            </div>

            <div className="resume-modal-body">
              <iframe
                src="/Resume.pdf#view=FitH"
                title="Aditya Katyal Resume"
                className="resume-modal-iframe"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    portalTarget
  );
}
