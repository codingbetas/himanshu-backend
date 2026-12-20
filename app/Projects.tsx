"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ExternalLink,
  Code2,
  Cpu,
  Workflow,
  Bot,
  Database,
  ShieldCheck,
  Brain,
  ArrowUpRight,
  MessageSquare,
  GitBranch,
} from "lucide-react";

interface Project {
  title: string;
  category: string;
  description: string;
  metric: string;
  tech: string[];
  liveUrl?: string;
  docsUrl?: string;
  githubUrl?: string;
  featured: boolean;
  icon: React.ReactNode;
}

const projects: Project[] = [
  {
    title: "SaaS Subscription System",
    category: "SaaS • Payments • Distributed Systems",
    description:
      "Production-style SaaS billing backend. Razorpay webhooks with HMAC-SHA256 signature verification, transactional outbox pattern, idempotency-key middleware with PostgreSQL row-level locking, Redis-backed distributed rate limiting, Argon2 password hashing, and an AI System Architect studio (OpenAI SDK, BYOK for Groq/Gemini/OpenRouter) that generates Mermaid architecture diagrams and API contracts.",
    metric: "Live Vercel Frontend + Render API • 17 commits in Dec 2026",
    tech: [
      "FastAPI",
      "SQLAlchemy 2.0",
      "PostgreSQL",
      "Redis",
      "Razorpay",
      "Next.js 16",
    ],
    liveUrl: "https://saas-subscription-system.vercel.app/",
    docsUrl: "https://saas-subscription-system.onrender.com/docs",
    githubUrl: "https://github.com/codingbetas/saas-subscription-system",
    featured: true,
    icon: <Workflow className="w-5 h-5 text-emerald-500" />,
  },
  {
    title: "Atoma — Booking Backend",
    category: "Backend Engineering • Concurrency",
    description:
      "Booking API with JWT auth and 3-role RBAC, a 5-state booking machine with strict transition validation, and Redis distributed locking to prevent concurrent double-booking — verified with a concurrency test. 23 pytest tests covering auth, RBAC, state machine, and locking.",
    metric: "Live Render API • 23 pytest tests",
    tech: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Redis",
      "SQLAlchemy",
      "Alembic",
      "Pytest",
    ],
    docsUrl: "https://beautician-booking.onrender.com/docs",
    githubUrl: "https://github.com/codingbetas/beautician-booking",
    featured: true,
    icon: <Database className="w-5 h-5 text-amber-500" />,
  },
  {
    title: "SnapURL — URL Shortener",
    category: "System Design • Concurrency",
    description:
      "URL shortener with custom alias reservation, TTL expiration, and click analytics. Fixed two race conditions — short-code collisions (unique constraint) and click-counter lost updates (atomic SQL UPDATE) — and verified both with a 20-thread concurrency test. 7 pytest tests.",
    metric: "Live Vercel Frontend + Render API • 7 pytest tests",
    tech: ["Python", "FastAPI", "PostgreSQL", "Alembic", "Redis", "Next.js"],
    liveUrl: "https://snapurl-url-shortener.vercel.app/",
    docsUrl: "https://snapurl-url-shortener-1.onrender.com/docs",
    githubUrl: "https://github.com/codingbetas/snapurl-url-shortener",
    featured: true,
    icon: <ExternalLink className="w-5 h-5 text-indigo-500" />,
  },
  {
    title: "FraudShield AI — Async Fraud Detection",
    category: "Async Pipelines • Applied ML",
    description:
      "Dual-model fraud detection backend: Random Forest (0.95 AUC-ROC) and Isolation Forest (0.816 recall) trained on 284K Kaggle credit-card transactions, with the top 8 features selected by RF importance. Async Celery + Redis pipeline returns a task ID immediately while the model runs in the background. 11 pytest tests.",
    metric: "Local / architecture demo • 11 pytest tests",
    tech: ["Python", "FastAPI", "Celery", "Redis", "scikit-learn"],
    githubUrl: "https://github.com/codingbetas/fraudshield-ai",
    featured: false,
    icon: <ShieldCheck className="w-5 h-5 text-rose-500" />,
  },
  {
    title: "Sentinella Enterprise",
    category: "AIOps • Real-Time • CI/CD",
    description:
      "Full-stack AIOps platform with real-time WebSocket telemetry, Isolation Forest anomaly detection, Gemini-powered root-cause analysis, JWT/RBAC, and an automated GitHub Actions CI/CD pipeline.",
    metric: "Real-Time Telemetry • ML Anomaly Detection",
    tech: ["FastAPI", "React", "Docker", "scikit-learn", "Gemini", "Celery"],
    githubUrl: "https://github.com/codingbetas/sentinella-enterprise",
    featured: false,
    icon: <Brain className="w-5 h-5 text-purple-500" />,
  },
  {
    title: "Chat Backend",
    category: "Real-Time • WebSockets • Auth",
    description:
      "Real-time chat backend with FastAPI, WebSockets, PostgreSQL, and JWT. Stateful connection management and persistent message history.",
    metric: "WebSockets • Stateful Connection Management",
    tech: [
      "Python",
      "FastAPI",
      "WebSockets",
      "PostgreSQL",
      "SQLAlchemy",
      "JWT",
    ],
    githubUrl: "https://github.com/codingbetas/chat-backend",
    featured: false,
    icon: <MessageSquare className="w-5 h-5 text-cyan-500" />,
  },
];

const additionalProjects = [
  {
    name: "cloud-file-storage",
    note: "S3-style MinIO + presigned URLs + Kafka",
    url: "https://github.com/codingbetas/cloud-file-storage",
  },
  {
    name: "ml-pipeline-mlops",
    note: "MLflow tracking + FastAPI inference + model registry",
    url: "https://github.com/codingbetas/ml-pipeline-mlops",
  },
  {
    name: "distributed-cache",
    note: "Redis clone — raw TCP sockets, consistent hashing, LRU",
    url: "https://github.com/codingbetas/distributed-cache",
  },
  {
    name: "distributed-task-system",
    note: "Celery + RabbitMQ + Redis, Docker orchestration",
    url: "https://github.com/codingbetas/distributed-task-system",
  },
  {
    name: "microservices-ecommerce",
    note: "Database-per-service + RabbitMQ + REST",
    url: "https://github.com/codingbetas/microservices-ecommerce",
  },
  {
    name: "realtime-analytics-pipeline",
    note: "Kafka + PostgreSQL + Grafana",
    url: "https://github.com/codingbetas/realtime-analytics-pipeline",
  },
  {
    name: "rag-knowledge-base",
    note: "pgvector + sentence-transformers + Groq",
    url: "https://github.com/codingbetas/rag-knowledge-base",
  },
  {
    name: "customs-ai-extractor",
    note: "Gemini document extraction with confidence scoring",
    url: "https://github.com/codingbetas/customs-ai-extractor",
  },
];

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[number];
  index: number;
}) {
  const links = [
    {
      url: project.liveUrl,
      label: "Live Demo",
      icon: <ExternalLink className="w-4 h-4" />,
    },
    {
      url: project.docsUrl,
      label: "API Docs",
      icon: <ShieldCheck className="w-4 h-4" />,
    },
    {
      url: project.githubUrl,
      label: "Source Code",
      icon: <Code2 className="w-4 h-4" />,
    },
  ].filter((link) => Boolean(link.url));

  return (
    <motion.article
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{
        y: -5,
        transition: { duration: 0.2 },
      }}
      transition={{
        duration: 0.4,
        delay: Math.min(index * 0.06, 0.3),
      }}
      viewport={{ once: true, amount: 0.15 }}
      className={`group relative p-6 theme-card hover:border-emerald-500/50 rounded-xl transition-colors duration-300 flex flex-col justify-between overflow-hidden shadow-lg ${
        project.featured ? "md:col-span-3" : "md:col-span-1"
      }`}
    >
      <div className="absolute -inset-px rounded-xl bg-gradient-to-r from-emerald-500/10 via-transparent to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="p-2.5 rounded-lg theme-panel group-hover:border-emerald-500/40 transition-colors">
            {project.icon}
          </div>

          {project.featured && (
            <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 rounded">
              Featured Project
            </span>
          )}
        </div>

        <span className="text-xs font-mono theme-body uppercase tracking-wider">
          {project.category}
        </span>

        <h3 className="text-lg font-semibold theme-heading mt-2 mb-3 group-hover:text-emerald-600 transition-colors">
          {project.title}
        </h3>

        <p className="text-sm theme-body leading-relaxed mb-5">
          {project.description}
        </p>

        <div className="inline-block mb-5 px-2.5 py-1 rounded theme-chip text-[11px] font-mono">
          <span className="text-emerald-600">⚡</span> {project.metric}
        </div>

        <div className="flex flex-wrap gap-3 mb-5">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${link.label}: ${project.title}`}
              className="inline-flex items-center gap-1.5 text-xs font-medium theme-heading hover:text-emerald-600 transition-colors"
            >
              {link.icon}
              {link.label}
              <ArrowUpRight className="w-3 h-3" />
            </a>
          ))}
        </div>
      </div>

      <div className="relative z-10 flex flex-wrap gap-2 pt-4 border-t theme-divider">
        {project.tech.map((technology) => (
          <span
            key={technology}
            className="text-xs font-mono px-2.5 py-1 rounded theme-chip"
          >
            {technology}
          </span>
        ))}
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-16 z-10">
      <div className="mb-10">
        <div className="flex items-center gap-2 mb-3">
          <Brain className="w-4 h-4 text-emerald-500" />

          <span className="font-mono text-xs text-emerald-500 uppercase tracking-widest">
            Engineering Portfolio
          </span>
        </div>

        <h2 className="text-2xl md:text-3xl font-bold theme-heading tracking-tight">
          Backend Systems & Distributed Architecture
        </h2>

        <p className="theme-body text-sm mt-2 max-w-2xl leading-relaxed">
          6 featured backend projects (plus 8 additional GitHub repositories) —
          concurrency-safe payments, distributed locking, idempotent APIs, async
          pipelines, and state machines. 41 pytest tests across the three
          most-tested projects, with two live deployments across Vercel and
          Render.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {projects.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} />
        ))}
      </div>

      <div className="mt-10">
        <div className="flex items-center gap-2 mb-4">
          <GitBranch className="w-4 h-4 text-emerald-500" />

          <span className="font-mono text-xs text-emerald-500 uppercase tracking-widest">
            More Systems Projects on GitHub
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {additionalProjects.map((repo) => (
            <a
              key={repo.name}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-3 py-2 rounded-lg theme-chip hover:border-emerald-500/50 transition-colors"
              title={repo.note}
            >
              <Cpu className="w-3.5 h-3.5 text-[var(--muted)] group-hover:text-emerald-500 transition-colors" />
              <span className="font-mono text-[11px] theme-heading">
                {repo.name}
              </span>
              <span className="font-mono text-[10px] theme-body hidden sm:inline">
                — {repo.note}
              </span>
              <ArrowUpRight className="w-3 h-3 text-[var(--muted)] group-hover:text-emerald-500 transition-colors" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
