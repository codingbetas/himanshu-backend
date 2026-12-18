"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Server,
  Database,
  Network,
  Brain,
  Cloud,
  Terminal,
} from "lucide-react";

const skillGroups = [
  {
    title: "Programming Languages",
    description: "Languages used to build application logic and services.",
    icon: <Code2 className="w-5 h-5 text-emerald-500" />,
    skills: ["Python", "JavaScript", "TypeScript", "SQL"],
  },
  {
    title: "Backend Engineering",
    description: "API development, authentication and service architecture.",
    icon: <Server className="w-5 h-5 text-blue-500" />,
    skills: ["FastAPI", "REST APIs", "JWT", "SQLAlchemy", "Microservices"],
  },
  {
    title: "Databases & Caching",
    description: "Relational data management and caching systems.",
    icon: <Database className="w-5 h-5 text-amber-500" />,
    skills: ["PostgreSQL", "Redis", "pgvector", "Database Migrations"],
  },
  {
    title: "Distributed Systems",
    description: "Messaging, networking and asynchronous processing.",
    icon: <Network className="w-5 h-5 text-purple-500" />,
    skills: [
      "Apache Kafka",
      "RabbitMQ",
      "TCP Sockets",
      "Event-Driven Architecture",
      "Distributed Locking",
    ],
  },
  {
    title: "AI & Machine Learning",
    description:
      "Applied ML in backend systems — retrieval, scoring, and LLM integration.",
    icon: <Brain className="w-5 h-5 text-rose-500" />,
    skills: [
      "RAG",
      "LLM Integration",
      "pgvector",
      "scikit-learn",
      "Gemini API",
      "Groq API",
      "Isolation Forest",
      "Random Forest",
    ],
  },
  {
    title: "DevOps & Deployment",
    description:
      "Containerization, CI/CD, and deployment on managed platforms.",
    icon: <Cloud className="w-5 h-5 text-cyan-500" />,
    skills: [
      "Docker",
      "Git",
      "GitHub Actions",
      "Render",
      "Vercel",
      "Supabase",
      "Upstash",
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-16 z-10">
      <div className="mb-10">
        <div className="flex items-center gap-2 mb-3">
          <Terminal className="w-4 h-4 text-emerald-500" />

          <span className="font-mono text-xs text-emerald-500 uppercase tracking-widest">
            Technical Arsenal
          </span>
        </div>

        <h2 className="text-2xl md:text-3xl font-bold theme-heading tracking-tight">
          Technologies & Engineering Skills
        </h2>

        <p className="theme-body text-sm mt-2 max-w-2xl leading-relaxed">
          Technologies and engineering concepts applied while building backend
          systems, distributed applications, and AI-powered products.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {skillGroups.map((group, index) => (
          <motion.article
            key={group.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.4,
              delay: Math.min(index * 0.07, 0.35),
            }}
            viewport={{ once: true, amount: 0.2 }}
            className="group p-5 theme-card rounded-xl hover:border-emerald-500/50 transition-colors duration-300"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2.5 rounded-lg theme-panel">{group.icon}</div>

              <h3 className="text-sm font-semibold theme-heading">
                {group.title}
              </h3>
            </div>

            <p className="text-xs theme-body leading-relaxed mb-4">
              {group.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="text-xs font-mono px-2.5 py-1.5 rounded-md theme-chip hover:border-emerald-500/50 hover:text-emerald-600 transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
