"use client";
import { motion } from "framer-motion";
import { resume } from "@/lib/resume-data";
import { MapPin } from "lucide-react";

export default function Experience() {
  return (
    <section id="experience" data-testid="experience-section" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 flex items-end justify-between"
        >
          <div>
            <p className="section-label mb-3">
              <span className="bracket">02 / EXPERIENCE</span>
            </p>
            <h2 className="font-display text-5xl font-black leading-none md:text-6xl">
              Where I've <span className="italic text-accent">shipped.</span>
            </h2>
          </div>
          <div className="hidden font-mono text-xs uppercase tracking-widest text-muted md:block">
            2024 — Present
          </div>
        </motion.div>

        <div className="space-y-6">
          {resume.experience.map((job, i) => (
            <motion.div
              key={job.company}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              data-testid={`exp-card-${i}`}
              className="group relative grid gap-6 rounded-2xl glass-card p-8 transition-all hover:border-accent/60 md:grid-cols-12"
            >
              <div className="md:col-span-4">
                <div className="font-mono text-xs uppercase tracking-widest text-muted">
                  {job.period}
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold">{job.company}</h3>
                <div className="mt-1 flex items-center gap-1 text-sm text-muted">
                  <MapPin size={13} />
                  {job.location}
                </div>
                <div className="mt-3 inline-block rounded-full border border-accent/60 px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-accent">
                  {job.role}
                </div>
              </div>

              <div className="md:col-span-8">
                <ul className="space-y-3">
                  {job.highlights.map((h, idx) => (
                    <li key={idx} className="flex gap-3 text-fg/85">
                      <span className="mt-2 inline-block h-1.5 w-1.5 shrink-0 bg-accent" />
                      <span className="leading-relaxed">{h}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-2">
                  {job.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-border/40 bg-accent/5 px-3 py-1 font-mono text-[11px] uppercase tracking-widest"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pointer-events-none absolute right-6 top-6 font-mono text-[10px] uppercase tracking-widest text-muted opacity-40">
                0{i + 1}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
