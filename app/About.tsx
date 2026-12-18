"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Network,
  Cloud,
  Cpu,
  Brain,
  GraduationCap,
  MapPin,
  Quote,
  Sparkles,
} from "lucide-react";

interface QuoteType {
  text: string;
  author: string;
  profession: string;
}

const highlights = [
  {
    icon: <Network className="w-5 h-5 text-amber-400" />,
    title: "Distributed Systems & Backend Architecture",
    description:
      "Building scalable backend services using microservices, event-driven communication, distributed caching, database transactions, and fault-tolerant design patterns.",
  },
  {
    icon: <Cloud className="w-5 h-5 text-emerald-400" />,
    title: "Production Engineering & Reliability",
    description:
      "Implementing reliable payment workflows, idempotent APIs, webhook verification, Redis rate limiting, asynchronous workers, and automated CI/CD pipelines.",
  },
  {
    icon: <Brain className="w-5 h-5 text-purple-400" />,
    title: "AI Engineering & LLM Integration",
    description:
      "Developing RAG applications, semantic search systems, LLM integrations, and AI-powered engineering tools using modern AI frameworks and APIs.",
  },
  {
    icon: <Cpu className="w-5 h-5 text-blue-400" />,
    title: "End-to-End Product Engineering",
    description:
      "Taking applications from system design and backend implementation to frontend development, database integration, deployment, and verification.",
  },
];

export default function About() {
  const [quote, setQuote] = useState<QuoteType>({
    text: "Architecting the unseen digital core where scale, distribution, and resilience intersect.",
    author: "Himanshu Rathod",
    profession: "SYSTEM ARCHITECT",
  });

  const seenQuotesRef = useRef<Set<string>>(new Set());
  const requestingRef = useRef(false);

  useEffect(() => {
    let mounted = true;

    const fetchLiveQuote = async () => {
      if (requestingRef.current) return;

      requestingRef.current = true;

      try {
        for (let attempt = 0; attempt < 10; attempt++) {
          const response = await fetch("/api/quote", {
            cache: "no-store",
          });

          if (!response.ok) {
            throw new Error(`Quote API returned ${response.status}`);
          }

          const data: QuoteType = await response.json();

          if (!data?.text) continue;

          const normalizedKey = data.text
            .replace(/\s+/g, " ")
            .trim()
            .toLowerCase();

          if (seenQuotesRef.current.has(normalizedKey)) continue;

          seenQuotesRef.current.add(normalizedKey);

          if (mounted) setQuote(data);

          return;
        }
      } catch (error) {
        console.error("Failed to fetch live quote:", error);
      } finally {
        requestingRef.current = false;
      }
    };

    fetchLiveQuote();

    const interval = setInterval(fetchLiveQuote, 10000);

    return () => {
      mounted = false;
      clearInterval(interval);
    };
  }, []);

  return (
    <section id="about" className="py-16 z-10 border-t theme-divider">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="lg:col-span-7 space-y-5"
        >
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-emerald-500" />
            <span className="font-mono text-xs text-emerald-500 uppercase tracking-widest">
              Engineering Narrative & Vision
            </span>
          </div>

          <h2 className="text-2xl md:text-3xl font-bold theme-heading tracking-tight leading-snug">
            Building reliable backend systems and intelligent applications
            designed for scale.
          </h2>

          <div className="theme-body text-sm leading-relaxed space-y-4">
            <p>
              My journey into software development started with a simple
              question:{" "}
              <em className="theme-heading font-medium">
                What happens behind the API response when thousands of requests
                hit a server simultaneously?
              </em>{" "}
              That curiosity evolved into a deep dedication to backend systems,
              concurrency, and scalable design — the parts of software that keep
              working when thousands of requests arrive at once.
            </p>

            <p>
              I believe great software&apos;s true measure isn&apos;t just about
              making code run; it&apos;s about building fault-tolerant
              ecosystems. Whether it&apos;s decoupling services so they scale
              independently or engineering asynchronous pipelines that handle
              massive data loads without choking, my goal is to construct
              infrastructure businesses can completely rely on.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap gap-3 text-xs font-mono">
            <div className="flex items-center gap-1.5 theme-panel px-3 py-1.5 rounded">
              <MapPin className="w-3.5 h-3.5 text-emerald-500" />
              <span className="theme-heading">Mumbai, India</span>
            </div>

            <div className="flex items-center gap-1.5 theme-panel px-3 py-1.5 rounded">
              <GraduationCap className="w-3.5 h-3.5 text-blue-500" />
              <span className="theme-heading">
                B.Tech CSE · 2024 · 8.13 CGPA
              </span>
            </div>
          </div>
        </motion.div>

        <div className="lg:col-span-5 space-y-6">
          <div className="p-5 theme-card rounded-xl relative overflow-hidden">
            <Quote className="w-8 h-8 absolute -bottom-1 -right-1 rotate-12 pointer-events-none text-emerald-500/15" />

            <div className="flex items-center justify-between mb-2">
              <span className="font-mono text-[10px] uppercase text-emerald-500 tracking-widest">
                • Engineering Quote Stream
              </span>

              <span
                className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"
                title="Auto-fetching live quote stream"
              />
            </div>

            <div className="min-h-[80px] flex flex-col justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={quote.text}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="text-xs theme-body italic leading-relaxed">
                    &quot;{quote.text}&quot;
                  </p>

                  <div className="flex justify-between items-center mt-2 pt-2 border-t theme-divider">
                    <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
                      {quote.profession}
                    </span>

                    <p className="text-[11px] font-mono theme-heading">
                      — {quote.author}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="space-y-4">
            {highlights.map((item, idx) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.1,
                }}
                viewport={{ once: true }}
                className="p-4 theme-card rounded-xl hover:border-emerald-500/50 transition-colors"
              >
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg theme-panel mt-0.5 shrink-0">
                    {item.icon}
                  </div>

                  <div>
                    <h3 className="text-xs font-semibold theme-heading mb-1.5">
                      {item.title}
                    </h3>

                    <p className="text-[11px] theme-body leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
