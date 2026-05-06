"use client";
import { resume } from "@/lib/resume-data";
import { Github, Mail, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer data-testid="footer" className="relative border-t border-border/20 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 md:flex-row">
        <div className="font-mono text-xs text-muted">
          © {new Date().getFullYear()} {resume.name}. Designed & coded from scratch.
        </div>
        <div className="flex items-center gap-5 text-muted">
          <a href={resume.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-accent">
            <Github size={16} />
          </a>
          <a href={resume.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-accent">
            <Linkedin size={16} />
          </a>
          <a href={resume.socials.email} aria-label="Email" className="hover:text-accent">
            <Mail size={16} />
          </a>
        </div>
        <div className="font-mono text-[11px] uppercase tracking-widest text-muted">
          Built with Next.js · Tailwind · Framer Motion
        </div>
      </div>
    </footer>
  );
}
