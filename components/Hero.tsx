"use client";
import { motion } from "framer-motion";
import { resume } from "@/lib/resume-data";
import { ArrowDown, Github, Mail } from "lucide-react";

const word = { hidden: { y: "110%" }, show: { y: 0 } };
const container = { hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.2 } } };

export default function Hero() {
  const title = ["Java", "Developer", "&", "MERN", "Engineer"];
  return (
    <section
      data-testid="hero-section"
      className="relative grain overflow-hidden pt-36 pb-24 md:pt-44 md:pb-32"
    >
      <div className="mx-auto max-w-7xl px-6">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="section-label mb-6"
        >
          <span className="bracket">PORTFOLIO / {resume.location.toUpperCase()}</span>
        </motion.p>

        <motion.h1
          variants={container}
          initial="hidden"
          animate="show"
          className="font-display text-[clamp(3rem,11vw,9.5rem)] font-black leading-[0.92] tracking-tight"
        >
          {title.map((w, i) => (
            <span key={i} className="inline-block overflow-hidden pr-[0.25em] align-top">
              <motion.span
                variants={word}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block"
              >
                {i === 4 ? <span className="italic text-accent">{w}</span> : w}
              </motion.span>
            </span>
          ))}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.7 }}
          className="mt-10 grid gap-8 md:grid-cols-12"
        >
          <div className="md:col-span-5">
            <div className="mb-3 h-px w-16 bg-accent" />
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
              {resume.name} — {resume.title}
            </p>
            <p className="mt-4 text-lg leading-relaxed text-fg/80">{resume.tagline}</p>
          </div>

          <div className="md:col-span-4 md:col-start-8 flex flex-col justify-end">
            <div className="flex flex-wrap items-center gap-3">
              <a href="#projects" className="btn" data-testid="hero-projects-btn">
                View Work <ArrowDown size={14} />
              </a>
              <a href="#contact" className="btn btn-ghost" data-testid="hero-contact-btn">
                Get in touch
              </a>
            </div>
            <div className="mt-6 flex items-center gap-4 text-muted">
              <a
                href={resume.socials.github}
                target="_blank"
                rel="noreferrer"
                data-testid="hero-github-link"
                className="hover:text-accent transition-colors"
                aria-label="GitHub"
              >
                <Github size={18} />
              </a>
              <a
                href={resume.socials.email}
                data-testid="hero-email-link"
                className="hover:text-accent transition-colors"
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
              <span className="font-mono text-xs">VIT Bhopal · CGPA 7.76</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
          className="mt-16 flex items-center gap-4 border-t border-border/20 pt-6 font-mono text-[11px] uppercase tracking-widest text-muted"
        >
          <span className="inline-flex h-2 w-2 animate-pulse rounded-full bg-accent" />
          <span>Currently open for full-time SDE / Java &amp; full-stack roles</span>
        </motion.div>
      </div>
    </section>
  );
}
