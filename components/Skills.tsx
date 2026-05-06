"use client";
import { motion } from "framer-motion";
import { resume } from "@/lib/resume-data";
import { Code2, Database, Wrench, Brain, Layers, Award } from "lucide-react";

type Cell = {
  title: string;
  items: string[];
  Icon: any;
  span: string;
  accent?: boolean;
};

export default function Skills() {
  const cells: Cell[] = [
    {
      title: "Languages",
      items: resume.skills.languages,
      Icon: Code2,
      span: "md:col-span-4 md:row-span-2",
      accent: true,
    },
    {
      title: "Frameworks & Runtimes",
      items: resume.skills.frameworks,
      Icon: Layers,
      span: "md:col-span-4 md:row-span-1",
    },
    {
      title: "Databases",
      items: resume.skills.databases,
      Icon: Database,
      span: "md:col-span-4 md:row-span-1",
    },
    {
      title: "CS Concepts",
      items: resume.skills.concepts,
      Icon: Brain,
      span: "md:col-span-4 md:row-span-1",
    },
    {
      title: "Tools",
      items: resume.skills.tools,
      Icon: Wrench,
      span: "md:col-span-4 md:row-span-1",
    },
    {
      title: "Certifications",
      items: resume.certifications.map((c) => `${c.name} — ${c.by}`),
      Icon: Award,
      span: "md:col-span-4 md:row-span-2",
    },
  ];

  return (
    <section id="skills" data-testid="skills-section" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="section-label mb-3">
            <span className="bracket">04 / TOOLKIT</span>
          </p>
          <h2 className="font-display text-5xl font-black leading-none md:text-7xl">
            Stack &amp; <span className="italic text-accent">skills.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 md:auto-rows-[160px] md:grid-cols-12">
          {cells.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              whileHover={{ y: -4 }}
              data-testid={`skill-cell-${i}`}
              className={`relative overflow-hidden rounded-2xl glass-card p-6 ${c.span} ${
                c.accent ? "!border-accent" : ""
              }`}
              style={c.accent ? { background: "rgb(var(--accent) / 0.08)" } : undefined}
            >
              <div className="flex items-center justify-between">
                <div className="font-mono text-[11px] uppercase tracking-widest text-muted">
                  {c.title}
                </div>
                <c.Icon
                  size={18}
                  className={c.accent ? "text-accent" : "text-muted"}
                />
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {c.items.map((t) => (
                  <motion.span
                    key={t}
                    whileHover={{ scale: 1.06 }}
                    className="rounded-full border border-border/40 bg-surface/40 px-3 py-1.5 font-mono text-xs backdrop-blur-sm transition-colors hover:border-accent hover:text-accent"
                  >
                    {t}
                  </motion.span>
                ))}
              </div>

              {c.accent && (
                <div className="mt-6 font-display text-4xl font-black leading-none md:text-5xl">
                  {c.items.length}+ <span className="text-muted">langs</span>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Education strip */}
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {resume.education.map((e, idx) => (
            <div
              key={`${e.school}-${idx}`}
              className="rounded-2xl border border-border/30 p-5"
              data-testid="education-item"
            >
              <div className="font-mono text-[11px] uppercase tracking-widest text-muted">
                {e.period}
              </div>
              <div className="mt-1 font-display text-lg font-bold">{e.school}</div>
              <div className="mt-1 text-sm text-fg/70">{e.degree}</div>
              <div className="mt-2 inline-block rounded-full bg-accent/10 px-2 py-0.5 font-mono text-[11px] text-accent">
                {e.score}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
