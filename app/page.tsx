"use client";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Mail,
  Moon,
  Sun,
  Monitor,
  Sparkles,
  Terminal,
} from "lucide-react";

const GithubIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
    <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.05c-3.1.67-3.75-1.32-3.75-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.62 1.21 3.26.93.1-.72.39-1.21.71-1.49-2.47-.28-5.07-1.24-5.07-5.5 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.12-1.44 3.05-1.15 3.05-1.15.61 1.54.23 2.68.12 2.96.71.78 1.14 1.78 1.14 3 0 4.27-2.6 5.21-5.08 5.49.4.35.76 1.03.76 2.08V22c0 .29.2.63.77.52A11.1 11.1 0 0 0 12 .9Z" />
  </svg>
);

const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
    <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.7H4.96V9.15h2.97v9.55ZM6.44 7.84a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44ZM19.04 18.7h-2.97v-4.65c0-1.11-.02-2.54-1.55-2.54-1.55 0-1.79 1.21-1.79 2.46v4.73H9.76V9.15h2.85v1.3h.04c.4-.75 1.37-1.54 2.82-1.54 3.01 0 3.57 1.98 3.57 4.55v5.24Z" />
  </svg>
);

import About from "./About";
import Skills from "./Skills";
import Projects from "./Projects";
import Contact from "./Contact";

type Theme = "dark" | "light" | "system";

const themeIcons = {
  dark: Moon,
  light: Sun,
  system: Monitor,
};

const navigation = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Home() {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === "undefined") return "system";
    const stored = localStorage.getItem("theme");
    if (stored === "dark" || stored === "light" || stored === "system") {
      return stored;
    }
    return "system";
  });

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: light)");

    const applyTheme = () => {
      const resolvedTheme =
        theme === "system" ? (media.matches ? "light" : "dark") : theme;

      document.documentElement.dataset.theme = resolvedTheme;
      localStorage.setItem("theme", theme);
    };

    applyTheme();

    media.addEventListener("change", applyTheme);

    return () => {
      media.removeEventListener("change", applyTheme);
    };
  }, [theme]);

  const cycleTheme = () => {
    setTheme((current) => {
      if (current === "system") return "dark";
      if (current === "dark") return "light";
      return "system";
    });
  };

  const ThemeIcon = themeIcons[theme];

  return (
    <main className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* NAVIGATION */}

      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-background/85 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-5 md:px-8 h-[76px] flex items-center justify-between">
          <a href="#home" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-[var(--primary)]/15 border border-[var(--primary)]/30 flex items-center justify-center">
              <Code2 className="w-5 h-5 text-[var(--primary)]" />
            </div>

            <div>
              <p className="font-semibold text-sm tracking-tight">
                Himanshu Rathod
              </p>
              <p className="text-[10px] text-[var(--muted)] font-mono tracking-wider">
                BACKEND ENGINEER
              </p>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-7">
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm text-[var(--muted)] hover:text-[var(--primary)] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={cycleTheme}
              aria-label={`Current theme: ${theme}. Click to change theme.`}
              title={`Theme: ${theme}`}
              className="w-10 h-10 rounded-xl border border-[var(--border)] flex items-center justify-center hover:bg-[var(--surface-hover)] transition-colors"
            >
              <ThemeIcon className="w-4 h-4 text-[var(--primary)]" />
            </button>

            <a
              href="mailto:codewithhr@gmail.com"
              className="hidden sm:flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--primary)] text-white text-xs font-semibold hover:opacity-90 transition-opacity"
            >
              Let&apos;s Talk
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </header>

      {/* HERO */}

      <section
        id="home"
        className="relative max-w-6xl mx-auto px-5 md:px-8 pt-20 md:pt-28 pb-24"
      >
        {/* Background decoration */}

        <div className="absolute top-10 right-0 w-80 h-80 rounded-full bg-[var(--primary)]/10 blur-[110px] pointer-events-none" />

        <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-[var(--secondary)]/10 blur-[100px] pointer-events-none" />

        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
          {/* INTRODUCTION */}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 px-3 py-2 rounded-full border border-[var(--highlight)]/25 bg-[var(--highlight)]/5 mb-8">
              <span className="w-2 h-2 rounded-full bg-[var(--highlight)]" />

              <span className="text-xs font-medium text-[var(--highlight)]">
                Open to Backend & Platform Engineering Roles
              </span>
            </div>

            <div className="flex items-center gap-2 text-[var(--primary)] mb-5">
              <Sparkles className="w-4 h-4" />

              <span className="font-mono text-xs uppercase tracking-[0.2em]">
                Hello, I&apos;m
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.12] mb-6">
              Himanshu
              <span className="block text-[var(--primary)] mt-2">Rathod.</span>
            </h1>

            <h2 className="text-xl md:text-2xl font-semibold mb-5">
              Backend Developer building
              <span className="text-[var(--secondary)]">
                {" "}
                reliable digital experiences.
              </span>
            </h2>

            <p className="text-sm md:text-base text-[var(--muted)] leading-8 max-w-xl mb-9">
              I build concurrency-safe backend systems with Python, FastAPI,
              PostgreSQL, and Redis — distributed locking, idempotent payments,
              async pipelines, and state machines. 6 featured backend projects
              (plus 8 additional GitHub repositories), 41 pytest tests across my
              three most-tested projects, and two live deployments.
            </p>

            {/* ACTIONS */}

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[var(--primary)] text-white text-sm font-semibold hover:opacity-90 hover:-translate-y-0.5 transition-all shadow-lg shadow-violet-900/20"
              >
                Explore My Work
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="/Himanshu_Rathod-Resume.pdf"
                download="Himanshu_Rathod-Resume.pdf"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-[var(--border)] hover:bg-[var(--surface-hover)] text-sm font-semibold transition-colors"
              >
                Download Resume
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            {/* SOCIAL LINKS */}

            <div className="flex items-center gap-5 mt-10">
              <a
                href="https://github.com/codingbetas"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-[var(--muted)] hover:text-[var(--primary)] transition-colors"
              >
                <GithubIcon />
              </a>

              <a
                href="https://linkedin.com/in/himanshu-rathod-5815991bb"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-[var(--muted)] hover:text-[var(--secondary)] transition-colors"
              >
                <LinkedinIcon />
              </a>

              <a
                href="mailto:codewithhr@gmail.com"
                aria-label="Email"
                className="text-[var(--muted)] hover:text-[var(--highlight)] transition-colors"
              >
                <Mail className="w-5 h-5" />
              </a>

              <span className="text-xs text-[var(--muted)]">
                Let&apos;s connect and build something meaningful.
              </span>
            </div>
          </motion.div>

          {/* DEVELOPER VISUAL */}

          <motion.div
            initial={{ opacity: 0, scale: 0.94, x: 15 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.75, delay: 0.15 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative max-w-md mx-auto">
              {/* Decorative glow */}

              <div className="absolute inset-8 bg-[var(--primary)]/15 blur-[70px] rounded-full" />

              <div className="relative rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-7 md:p-9 shadow-2xl">
                <div className="flex items-center justify-between mb-9">
                  <div className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-[var(--primary)]" />
                    <span className="text-xs font-mono text-[var(--muted)]">
                      developer.profile
                    </span>
                  </div>

                  <span className="text-[10px] font-mono text-[var(--highlight)]">
                    ● AVAILABLE
                  </span>
                </div>

                {/* Avatar-style visual */}

                <div className="flex justify-center mb-8">
                  <div className="relative w-40 h-40 rounded-full bg-gradient-to-br from-violet-500/30 via-indigo-500/20 to-cyan-400/30 border border-[var(--primary)]/30 flex items-center justify-center">
                    <div className="absolute inset-3 rounded-full border border-dashed border-[var(--primary)]/40 animate-[spin_25s_linear_infinite]" />

                    <div className="w-28 h-28 rounded-full bg-[var(--surface-hover)] flex items-center justify-center border border-[var(--border)] shadow-xl">
                      <span className="text-4xl font-bold tracking-tighter text-[var(--primary)]">
                        HR
                      </span>
                    </div>

                    <div className="absolute -right-1 top-7 w-10 h-10 rounded-xl bg-[var(--surface-hover)] border border-[var(--border)] flex items-center justify-center">
                      <Code2 className="w-5 h-5 text-[var(--secondary)]" />
                    </div>

                    <div className="absolute -left-2 bottom-7 w-10 h-10 rounded-xl bg-[var(--surface-hover)] border border-[var(--border)] flex items-center justify-center">
                      <Sparkles className="w-5 h-5 text-[var(--highlight)]" />
                    </div>
                  </div>
                </div>

                <div className="text-center mb-8">
                  <h3 className="text-xl font-bold mb-2">
                    Learning. Building. Growing.
                  </h3>

                  <p className="text-xs text-[var(--muted)]">
                    Passionate about backend engineering and practical problem
                    solving.
                  </p>
                </div>

                <div className="border-t border-[var(--border)] pt-6">
                  <p className="text-[10px] font-mono uppercase tracking-widest text-[var(--muted)] mb-4">
                    Current Technology Stack
                  </p>

                  <div className="flex flex-wrap justify-center gap-2">
                    {[
                      "Python",
                      "FastAPI",
                      "PostgreSQL",
                      "Redis",
                      "Kafka",
                      "Docker",
                      "Celery",
                    ].map((skill) => (
                      <span
                        key={skill}
                        className="text-[11px] px-3 py-2 rounded-lg border border-[var(--border)] bg-[var(--surface-hover)] text-[var(--foreground)]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating decoration */}

              <div className="absolute -top-5 -right-4 px-4 py-3 rounded-xl bg-[var(--surface)] border border-[var(--border)] shadow-xl hidden sm:block">
                <p className="text-[10px] text-[var(--muted)]">Focus</p>
                <p className="text-xs font-semibold text-[var(--secondary)]">
                  Backend Engineering
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* MAIN PORTFOLIO SECTIONS */}

      <div className="relative max-w-6xl mx-auto px-5 md:px-8">
        <About />

        <Skills />

        <Projects />

        <Contact />
      </div>
    </main>
  );
}
