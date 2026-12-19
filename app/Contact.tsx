"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Download,
  ArrowUpRight,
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

const contactLinks = [
  {
    label: "Email",
    value: "codewithhr@gmail.com",
    href: "mailto:codewithhr@gmail.com",
    icon: Mail,
  },
  {
    label: "Phone",
    value: "+91 78773 18832",
    href: "tel:+917877318832",
    icon: Phone,
  },
  {
    label: "GitHub",
    value: "github.com/codingbetas",
    href: "https://github.com/codingbetas",
    icon: GithubIcon,
  },
  {
    label: "LinkedIn",
    value: "Connect professionally",
    href: "https://linkedin.com/in/himanshu-rathod-5815991bb",
    icon: LinkedinIcon,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-16 z-10 border-t theme-divider">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="lg:col-span-5"
        >
          <div className="flex items-center gap-2 mb-4">
            <Terminal className="w-4 h-4 text-emerald-500" />

            <span className="font-mono text-xs text-emerald-500 uppercase tracking-widest">
              Establish Connection
            </span>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold theme-heading tracking-tight leading-tight mb-5">
            Let&apos;s Build Something
            <span className="text-emerald-500"> Reliable.</span>
          </h2>

          <p className="text-sm theme-body leading-relaxed mb-6">
            I&apos;m currently exploring Backend Engineer and Python Developer
            opportunities. I enjoy building asynchronous APIs, concurrency-safe
            systems, distributed applications, and AI-powered services.
          </p>

          <p className="text-sm theme-body leading-relaxed mb-8">
            Have an interesting engineering opportunity or technical challenge?
            I&apos;d love to connect.
          </p>

          <div className="flex items-center gap-2 text-xs font-mono theme-body">
            <MapPin className="w-4 h-4 text-emerald-500" />
            Mumbai, India · Open to relocation
          </div>
        </motion.div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {contactLinks.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.a
                key={item.label}
                href={item.href}
                target={
                  item.label === "GitHub" || item.label === "LinkedIn"
                    ? "_blank"
                    : undefined
                }
                rel={
                  item.label === "GitHub" || item.label === "LinkedIn"
                    ? "noopener noreferrer"
                    : undefined
                }
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4 }}
                transition={{
                  duration: 0.3,
                  delay: index * 0.08,
                }}
                viewport={{ once: true }}
                className="group p-5 theme-card rounded-xl hover:border-emerald-500/50 transition-colors"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="p-2.5 rounded-lg theme-panel text-emerald-500">
                    <Icon className="w-5 h-5" />
                  </div>

                  <ArrowUpRight className="w-4 h-4 theme-body group-hover:text-emerald-500 transition-colors" />
                </div>

                <h3 className="text-sm font-semibold theme-heading mb-1">
                  {item.label}
                </h3>

                <p className="text-xs theme-body break-words">{item.value}</p>
              </motion.a>
            );
          })}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.3 }}
            viewport={{ once: true }}
            className="sm:col-span-2 p-5 theme-card rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4"
          >
            <div>
              <h3 className="text-sm font-semibold theme-heading mb-1">
                Want to know more about my work?
              </h3>

              <p className="text-xs theme-body">
                Download my resume for experience, projects and technical
                skills.
              </p>
            </div>

            <a
              href="/Himanshu_Rathod-Resume.pdf"
              download="Himanshu_Rathod-Resume.pdf"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-semibold rounded-lg transition-colors whitespace-nowrap"
            >
              <Download className="w-4 h-4" />
              Download Resume
            </a>
          </motion.div>
        </div>
      </div>

      {/* ANIMATED DEVELOPER FOOTER */}

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mt-20 pt-8 border-t theme-divider"
      >
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          {/* DEVELOPER IDENTITY */}

          <div className="text-center lg:text-left">
            <div className="flex items-center justify-center lg:justify-start gap-2 mb-2">
              <Terminal className="w-4 h-4 text-emerald-500" />

              <span className="font-mono text-xs uppercase tracking-widest text-emerald-500">
                System Status: Operational
              </span>

              <motion.span
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="w-2 h-2 rounded-full bg-emerald-500"
              />
            </div>

            <h3 className="text-lg font-bold theme-heading">
              Engineered with curiosity.
              <span className="text-emerald-500"> Built with purpose.</span>
            </h3>

            <p className="text-xs theme-body mt-2">
              Turning complex engineering problems into reliable software.
            </p>
          </div>

          {/* ANIMATED CHARACTER */}

          <div className="flex items-center gap-4">
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative w-16 h-16 rounded-2xl theme-panel flex items-center justify-center"
            >
              <motion.span
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="text-3xl"
              >
                👨‍💻
              </motion.span>

              {/* Server activity indicator */}
              <motion.span
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="absolute -top-1 -right-1 text-sm"
              >
                ⚡
              </motion.span>

              {/* Database indicator */}
              <motion.span
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute -bottom-1 -left-1 text-sm"
              >
                🗄️
              </motion.span>
            </motion.div>

            <div>
              <p className="text-sm font-semibold theme-heading">
                Building systems that scale.
              </p>

              <p className="text-xs theme-body font-mono mt-1">
                while(alive) {"{ learn(); build(); scale(); }"}
              </p>
            </div>
          </div>
        </div>

        {/* COPYRIGHT */}

        <div className="mt-8 pt-5 border-t theme-divider flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-xs theme-body font-mono">
            © {new Date().getFullYear()} · Crafted with curiosity & code.
          </p>

          <motion.p
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="text-xs theme-body font-mono"
          >
            Designed to scale <span className="text-emerald-500">✦</span> Built
            to last.
          </motion.p>
        </div>
      </motion.div>
    </section>
  );
}
