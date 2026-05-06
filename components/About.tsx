"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { resume } from "@/lib/resume-data";

export default function About() {
  return (
    <section id="about" data-testid="about-section" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 md:grid-cols-12 md:gap-x-10 lg:gap-x-14">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="flex flex-col md:col-span-4"
          >
            <p className="section-label mb-3">
              <span className="bracket">01 / ABOUT</span>
            </p>
            <h2 className="font-display text-5xl font-black leading-none md:text-6xl">
              The<br />human.
            </h2>

            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="relative mx-auto mt-10 aspect-[3/4] w-full max-w-[260px] shrink-0 overflow-hidden rounded-3xl border border-border/40 bg-surface/50 shadow-[0_24px_60px_-24px_rgb(var(--accent)/0.35)] md:mx-0 md:max-w-none md:self-start"
            >
              <Image
                src="/profile.png"
                alt={`${resume.name} — portrait`}
                fill
                className="object-cover object-[center_15%]"
                sizes="(max-width: 768px) 260px, (max-width: 1280px) 320px, 360px"
                priority
              />
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="md:col-span-7 md:col-start-6 md:flex md:flex-col md:justify-center"
          >
            <p className="text-xl leading-relaxed md:text-2xl">{resume.bio}</p>

            <div className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-3">
              {[
                { k: "Based in", v: resume.location },
                { k: "Graduation", v: "Jul 2025" },
                { k: "CGPA", v: "7.76 / 10" },
                { k: "Bugs fixed", v: "50+" },
                { k: "Stack", v: "MERN + Java" },
                { k: "Open to", v: "SDE · Java roles" },
              ].map((f) => (
                <div key={f.k} className="border-l border-border/30 pl-4">
                  <div className="font-mono text-[11px] uppercase tracking-widest text-muted">
                    {f.k}
                  </div>
                  <div className="mt-1 font-display text-lg font-semibold">{f.v}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
