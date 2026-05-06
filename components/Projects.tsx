"use client";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { resume } from "@/lib/resume-data";
import { ArrowUpRight, Github } from "lucide-react";
import type { MouseEvent } from "react";

function TiltCard({ children, index }: { children: React.ReactNode; index: number }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotX = useTransform(y, [-60, 60], [6, -6]);
  const rotY = useTransform(x, [-60, 60], [-6, 6]);

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - r.left - r.width / 2);
    y.set(e.clientY - r.top - r.height / 2);
  };
  const onLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX: rotX, rotateY: rotY, transformPerspective: 1000 }}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: index * 0.15 }}
      data-testid={`project-card-${index}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl glass-card p-8 transition-shadow hover:shadow-[0_20px_60px_-20px_rgb(var(--accent)/0.4)]"
    >
      {children}
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" data-testid="projects-section" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="section-label mb-3">
            <span className="bracket">03 / SELECTED WORK</span>
          </p>
          <h2 className="font-display text-5xl font-black leading-none md:text-7xl">
            Things I've <span className="italic text-accent">built.</span>
          </h2>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">
          {resume.projects.map((p, i) => (
            <TiltCard key={p.name} index={i}>
              <div className="flex items-start justify-between">
                <div className="font-mono text-[11px] uppercase tracking-widest text-accent">
                  {p.tag}
                </div>
                <div className="font-mono text-[11px] uppercase tracking-widest text-muted">
                  / 0{i + 1}
                </div>
              </div>

              <h3 className="mt-6 font-display text-3xl font-bold leading-tight md:text-4xl">
                {p.name}
              </h3>

              <p className="mt-4 text-fg/80 leading-relaxed">{p.description}</p>

              <ul className="mt-6 space-y-2">
                {p.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-sm">
                    <span className="mt-1.5 inline-block h-1 w-3 shrink-0 bg-accent" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-border/30 px-3 py-1 font-mono text-[11px] uppercase tracking-widest"
                  >
                    {s}
                  </span>
                ))}
              </div>

              <div className="mt-auto pt-8 flex items-center justify-between">
                <a
                  href={p.href}
                  target="_blank"
                  rel="noreferrer"
                  data-testid={`project-link-${i}`}
                  className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest transition-colors hover:text-accent"
                >
                  <Github size={14} /> View source
                </a>
                <ArrowUpRight
                  size={28}
                  className="text-muted transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
                />
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
