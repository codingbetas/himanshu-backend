"use client";

import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Code2, Cpu, Lock, Workflow, BarChart3, Bot, ShieldCheck, Database } from "lucide-react";

const projects = [
  {
    title: "Sentinella Enterprise",
    category: "AIOps • Machine Learning • CI/CD",
    description:
      "Full-stack AIOps platform with real-time WebSocket telemetry, Isolation Forest anomaly detection, and Gemini LLM root-cause analysis. Includes automated GitHub Actions pipeline.",
    metric: "Live WebSockets, ML Pipelines & CI/CD",
    tech: ["FastAPI", "React", "Docker", "Scikit-Learn", "Gemini"],
    githubUrl: "https://github.com/codingbetas/sentinella-enterprise",
    colSpan: "col-span-1 md:col-span-2",
    icon: <Workflow className="w-5 h-5 text-emerald-400" />,
  },
  {
    title: "Distributed Cache",
    category: "Distributed Systems • Raw Sockets",
    description:
      "Fault-tolerant Redis clone built from scratch using raw Python TCP sockets, Consistent Hashing, and O(1) LRU eviction policy.",
    metric: "Custom Networking & Consistent Hashing",
    tech: ["Python", "TCP Sockets", "Multithreading"],
    githubUrl: "https://github.com/codingbetas/distributed-cache",
    colSpan: "col-span-1",
    icon: <Database className="w-5 h-5 text-amber-400" />,
  },
  {
    title: "Microservices E-Commerce",
    category: "Event-Driven Architecture",
    description:
      "Microservices backend using the Database-per-Service pattern. Implements synchronous REST for stock validation and asynchronous RabbitMQ messaging.",
    metric: "RabbitMQ & Database-per-Service",
    tech: ["FastAPI", "RabbitMQ", "PostgreSQL", "Docker"],
    githubUrl: "https://github.com/codingbetas/microservices-ecommerce",
    colSpan: "col-span-1",
    icon: <Cpu className="w-5 h-5 text-purple-400" />,
  },
  {
    title: "SnapURL Analytics",
    category: "System Design • Redis",
    description:
      "High-scale URL shortener with custom alias reservation, link expiration, and real-time click analytics. Features Redis caching and Rate Limiting.",
    metric: "Live Vercel App & Redis Caching",
    tech: ["Next.js", "FastAPI", "PostgreSQL", "Redis"],
    liveUrl: "https://snapurl-url-shortener.vercel.app/",
    githubUrl: "https://github.com/codingbetas/snapurl-url-shortener",
    colSpan: "col-span-1",
    icon: <ExternalLink className="w-5 h-5 text-indigo-400" />,
  },
  {
    title: "Real-Time Analytics",
    category: "Stream Processing • Kafka",
    description:
      "Kafka streaming pipeline that ingests high-throughput events, aggregates data in real-time, and visualizes live metrics on a Grafana dashboard.",
    metric: "Kafka + Grafana Live Streaming",
    tech: ["Python", "Kafka", "PostgreSQL", "Grafana"],
    githubUrl: "https://github.com/codingbetas/realtime-analytics-pipeline",
    colSpan: "col-span-1",
    icon: <BarChart3 className="w-5 h-5 text-cyan-400" />,
  },
  {
    title: "RAG Knowledge Base",
    category: "Applied AI • Vector DB",
    description:
      "Retrieval-Augmented Generation API. Upload PDFs and ask questions using local embeddings, pgvector semantic search, and Groq LLMs.",
    metric: "Semantic Search & LLM Generation",
    tech: ["FastAPI", "pgvector", "Sentence-Transformers", "Groq"],
    githubUrl: "https://github.com/codingbetas/rag-knowledge-base",
    colSpan: "col-span-1 md:col-span-2",
    icon: <Bot className="w-5 h-5 text-rose-400" />,
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-16 z-10">
      <div className="mb-10">
        <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
          Featured Architecture & Projects
        </h2>
        <p className="text-neutral-400 text-sm mt-1">
          Production-grade distributed systems, AI/ML pipelines, and cloud architecture.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {projects.map((project, idx) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -6, transition: { duration: 0.2 } }}
            transition={{ duration: 0.4, delay: idx * 0.08 }}
            viewport={{ once: true }}
            className={`group relative p-6 bg-neutral-900/60 border border-neutral-800 hover:border-emerald-500/50 rounded-xl transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-lg hover:shadow-emerald-950/20 ${project.colSpan}`}
          >
            <div className="absolute -inset-px rounded-xl bg-gradient-to-r from-emerald-500/10 via-transparent to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

            <div className="relative z-10">
              <div className="flex items-center justify-between mb-3">
                <div className="p-2.5 rounded-lg bg-neutral-800/80 border border-neutral-700/50 group-hover:border-emerald-500/40 transition-colors">
                  {project.icon}
                </div>
                <div className="flex gap-3 text-neutral-400">
                  {project.githubUrl && (
                    <a href={project.githubUrl} target="_blank" rel="noreferrer" className="hover:text-white transition-colors" title="View Repository">
                      <Code2 className="w-4.5 h-4.5" />
                    </a>
                  )}
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noreferrer" className="hover:text-white transition-colors" title="Live Demo">
                      <ExternalLink className="w-4.5 h-4.5" />
                    </a>
                  )}
                </div>
              </div>

              <span className="text-xs font-mono text-neutral-500 uppercase tracking-wider">
                {project.category}
              </span>
              <h3 className="text-lg font-semibold text-white mt-1 mb-2 group-hover:text-emerald-300 transition-colors">
                {project.title}
              </h3>
              <p className="text-sm text-neutral-400 leading-relaxed mb-4">
                {project.description}
              </p>
              
              <div className="inline-block mb-6 px-2.5 py-1 rounded bg-emerald-950/60 border border-emerald-800/40 text-[11px] font-mono text-emerald-400">
                ⚡ {project.metric}
              </div>
            </div>

            <div className="relative z-10 flex flex-wrap gap-2 pt-4 border-t border-neutral-800/60">
              {project.tech.map((t) => (
                <span key={t} className="text-xs font-mono px-2.5 py-1 rounded bg-neutral-800/80 text-neutral-300 border border-neutral-700/30">
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}