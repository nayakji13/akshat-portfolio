"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ThemeToggle from "./ThemeToggle";
import { resume } from "@/lib/resume-data";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#arcade", label: "Arcade" },
  { href: "#terminal", label: "Terminal" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      data-testid="navbar"
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all ${
        scrolled ? "py-3 backdrop-blur-xl" : "py-6"
      }`}
      style={{
        background: scrolled ? "rgb(var(--bg) / 0.7)" : "transparent",
        borderBottom: scrolled ? "1px solid rgb(var(--border) / 0.15)" : "none",
      }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
        <a href="#" data-testid="logo" className="flex items-center gap-2 font-mono text-sm font-bold">
          <span className="text-accent">{"{"}</span>
          <span>{resume.handle}</span>
          <span className="text-accent">{"}"}</span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-testid={`nav-${l.label.toLowerCase()}`}
              className="rounded-full px-3 py-1.5 font-mono text-xs uppercase tracking-wider text-muted transition-colors hover:text-fg"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <button
            data-testid="mobile-menu-btn"
            className="md:hidden rounded-full border border-border/30 p-2"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden"
          >
            <div className="mx-6 mt-3 flex flex-col gap-1 rounded-2xl glass-card p-3">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2 font-mono text-xs uppercase tracking-wider hover:bg-accent/10"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
