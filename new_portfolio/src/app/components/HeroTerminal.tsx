"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { openResumeModal } from "./ResumeModal";

interface TerminalEntry {
  id: number;
  command?: string;
  lines: Array<{
    text: string;
    href?: string;
    linkLabel?: string;
  }>;
}

const QUICK_COMMANDS = [
  "whoami",
  "dock up",
  "seatlock --test",
  "ls projects",
  "sudo hire",
  "coffee",
];

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export default function HeroTerminal() {
  const shouldReduceMotion = useReducedMotion();
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState<number>(-1);
  const [entries, setEntries] = useState<TerminalEntry[]>([
    {
      id: 0,
      lines: [{ text: "Type 'help' or click a command below." }],
    },
  ]);

  const outputRef = useRef<HTMLDivElement>(null);
  const timersRef = useRef<number[]>([]);
  const entryIdRef = useRef(1);

  const clearTimers = () => {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [entries]);

  const appendLinesGradually = (
    cmd: string,
    lines: TerminalEntry["lines"],
    delayStepMs = 150
  ) => {
    const id = entryIdRef.current++;
    setEntries((prev) => [...prev.slice(-6), { id, command: cmd, lines: [lines[0]] }]);

    lines.slice(1).forEach((line, idx) => {
      const timer = window.setTimeout(() => {
        setEntries((prev) =>
          prev.map((entry) =>
            entry.id === id ? { ...entry, lines: [...entry.lines, line] } : entry
          )
        );
      }, (idx + 1) * delayStepMs);
      timersRef.current.push(timer);
    });
  };

  const runCommand = (rawCmd: string) => {
    const cmd = rawCmd.trim();
    if (!cmd) return;

    clearTimers();
    setHistory((prev) => [cmd, ...prev].slice(0, 20));
    setHistoryIdx(-1);

    const normalized = cmd.toLowerCase();

    if (normalized === "clear") {
      setEntries([
        {
          id: entryIdRef.current++,
          lines: [{ text: "Cleared. Type 'help' or click a command." }],
        },
      ]);
      return;
    }

    if (normalized === "help") {
      appendLinesGradually(cmd, [
        { text: "Commands: whoami, dock up, seatlock --test, ls projects, resume, sudo hire, coffee, clear" },
      ], 0);
      return;
    }

    if (normalized === "resume" || normalized === "open resume") {
      openResumeModal();
      appendLinesGradually(cmd, [
        { text: "✔ Opened Resume card." },
      ], 0);
      return;
    }

    if (normalized === "whoami") {
      appendLinesGradually(cmd, [
        { text: "Aditya Katyal — Full-Stack & Backend Engineer" },
        { text: "Focus: real-time sync, media pipelines, & Python CLI tools." },
      ], 120);
      return;
    }

    if (normalized === "dock up") {
      appendLinesGradually(cmd, [
        { text: "✔ parsed dock.yaml (v0.2.1)" },
        { text: "✔ connected to local Docker daemon" },
        { text: "✔ container ready in 14ms" },
      ], shouldReduceMotion ? 0 : 160);
      return;
    }

    if (normalized === "seatlock --test" || normalized === "seatlock") {
      appendLinesGradually(cmd, [
        { text: 'lock(slot="A") -> ACQUIRED' },
        { text: "concurrent request -> BLOCKED (0 race conditions)" },
      ], 140);
      return;
    }

    if (normalized === "ls projects" || normalized === "ls") {
      appendLinesGradually(cmd, [
        { text: "cowatch/   dock/   seatlock/   mediainfo-py/" },
        { text: "Explore full details:", href: "/projects", linkLabel: "Open /projects →" },
      ], 110);
      return;
    }

    if (normalized === "sudo hire" || normalized === "hire") {
      if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        navigator.clipboard.writeText("adityakatyal45678@gmail.com").catch(() => {});
      }
      appendLinesGradually(cmd, [
        { text: "Access granted ✓ — copied adityakatyal45678@gmail.com" },
        { text: "Prefer a message?", href: "/contact", linkLabel: "Open /contact →" },
      ], 120);
      return;
    }

    if (normalized === "coffee") {
      appendLinesGradually(cmd, [{ text: "HTTP 418: I'm a teapot ☕" }], 0);
      return;
    }

    appendLinesGradually(cmd, [
      { text: `command not found: ${cmd} (try 'help')` },
    ], 0);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIdx = Math.min(historyIdx + 1, history.length - 1);
      setHistoryIdx(nextIdx);
      setInput(history[nextIdx]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput("");
      } else {
        const nextIdx = historyIdx - 1;
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx]);
      }
    }
  };

  return (
    <motion.div
      className="hero-terminal"
      initial={{
        opacity: 0,
        scale: shouldReduceMotion ? 1 : 0.97,
        y: shouldReduceMotion ? 0 : 10,
      }}
      animate={{
        opacity: 1,
        scale: 1,
        y: 0,
      }}
      transition={{
        duration: shouldReduceMotion ? 0.2 : 0.34,
        delay: shouldReduceMotion ? 0 : 0.34,
        ease: EASE_OUT,
      }}
    >
      <div className="hero-terminal-header">
        <span className="hero-terminal-title">aditya@backend:~</span>
        <button
          type="button"
          className="hero-terminal-clear"
          onClick={() => runCommand("clear")}
        >
          clear
        </button>
      </div>

      <div className="hero-terminal-output" ref={outputRef} aria-live="polite">
        {entries.map((entry) => (
          <div key={entry.id} className="hero-terminal-entry">
            {entry.command && (
              <div className="hero-terminal-cmd-line">
                <span className="hero-terminal-prompt">$</span> {entry.command}
              </div>
            )}
            {entry.lines.map((line, i) => {
              const isSuccess =
                line.text.startsWith("✔") ||
                line.text.includes("ACQUIRED") ||
                line.text.includes("Access granted");
              return (
                <div
                  key={i}
                  className={`hero-terminal-res-line ${isSuccess ? "is-success" : ""}`}
                >
                  <span>{line.text}</span>
                  {line.href && line.linkLabel && (
                    <Link href={line.href} className="hero-terminal-link">
                      {line.linkLabel}
                    </Link>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>

      <form className="hero-terminal-input-row" onSubmit={handleSubmit}>
        <span className="hero-terminal-prompt" aria-hidden="true">$</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="type a command or click below..."
          aria-label="Interactive hero terminal command input"
          spellCheck={false}
          autoComplete="off"
        />
      </form>

      <div className="hero-terminal-chips" aria-label="Quick terminal commands">
        {QUICK_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            className="hero-terminal-chip"
            onClick={() => {
              setInput("");
              runCommand(cmd);
            }}
          >
            {cmd}
          </button>
        ))}
      </div>
    </motion.div>
  );
}
