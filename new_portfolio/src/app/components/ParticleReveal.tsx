"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { animate, useReducedMotion } from "motion/react";

interface ParticleRevealProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  id?: string;
  /** "mount" triggers immediately; "scroll" triggers on every scroll-in (both down and up). */
  trigger?: "mount" | "scroll";
  duration?: number;
  delay?: number;
}

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export default function ParticleReveal({
  children,
  className = "",
  style,
  id,
  trigger = "scroll",
  duration = 0.72,
  delay = 0,
}: ParticleRevealProps) {
  const rawId = useId();
  const filterId = `particle-coalesce-${rawId.replace(/:/g, "")}`;
  const shouldReduceMotion = useReducedMotion();

  const containerRef = useRef<HTMLDivElement>(null);
  const dispRef = useRef<SVGFEDisplacementMapElement>(null);
  const blurRef = useRef<SVGFEGaussianBlurElement>(null);
  const animRef = useRef<{ stop: () => void } | null>(null);

  const [inView, setInView] = useState(trigger === "mount");
  const [settled, setSettled] = useState(false);

  // Observe both scrolling down and scrolling up into the viewport
  useEffect(() => {
    if (trigger !== "scroll") return;
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setSettled(false);
            setInView(true);
          } else {
            animRef.current?.stop();
            setInView(false);
            setSettled(false);
            if (containerRef.current) {
              containerRef.current.style.filter = "none";
              containerRef.current.style.opacity = "0";
            }
          }
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -80px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [trigger]);

  // Run particle coalesce animation whenever inView becomes true
  useEffect(() => {
    if (!inView || settled) return;
    const el = containerRef.current;
    if (!el) return;

    animRef.current?.stop();

    if (shouldReduceMotion) {
      el.style.filter = "none";
      const controls = animate(0, 1, {
        duration: 0.2,
        ease: "easeOut",
        onUpdate: (v) => {
          el.style.opacity = String(v);
        },
        onComplete: () => {
          el.style.opacity = "1";
          setSettled(true);
        },
      });
      animRef.current = controls;
      return () => controls.stop();
    }

    el.style.filter = `url(#${filterId})`;
    el.style.opacity = "0";

    const controls = animate(1, 0, {
      duration,
      delay,
      ease: EASE_OUT,
      onUpdate: (v) => {
        dispRef.current?.setAttribute("scale", (v * 64).toFixed(2));
        blurRef.current?.setAttribute("stdDeviation", (v * 4.5).toFixed(2));
        el.style.opacity = String(Math.min(1, (1 - v) * 1.45));
      },
      onComplete: () => {
        el.style.filter = "none";
        el.style.opacity = "1";
        setSettled(true);
      },
    });

    animRef.current = controls;
    return () => controls.stop();
  }, [inView, settled, shouldReduceMotion, filterId, duration, delay]);

  return (
    <>
      {!settled && !shouldReduceMotion && (
        <svg
          aria-hidden="true"
          width="0"
          height="0"
          style={{ position: "absolute", width: 0, height: 0, pointerEvents: "none" }}
        >
          <defs>
            <filter id={filterId} x="-15%" y="-15%" width="130%" height="130%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.12"
                numOctaves="2"
                seed="3"
                result="noise"
              />
              <feDisplacementMap
                ref={dispRef}
                in="SourceGraphic"
                in2="noise"
                scale="64"
                xChannelSelector="R"
                yChannelSelector="G"
                result="displaced"
              />
              <feGaussianBlur ref={blurRef} in="displaced" stdDeviation="4.5" />
            </filter>
          </defs>
        </svg>
      )}
      <div
        ref={containerRef}
        id={id}
        className={className}
        style={{
          opacity: settled ? 1 : 0,
          ...style,
        }}
      >
        {children}
      </div>
    </>
  );
}
