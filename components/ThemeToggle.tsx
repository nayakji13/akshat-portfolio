"use client";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Sun, TerminalSquare, Droplets } from "lucide-react";
import { motion } from "framer-motion";

const options = [
  { key: "light", label: "Light", Icon: Sun },
  { key: "dark", label: "Terminal", Icon: TerminalSquare },
  { key: "glass", label: "Glass", Icon: Droplets },
] as const;

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return <div className="h-10 w-[220px]" />;

  return (
    <div
      data-testid="theme-toggle"
      className="relative flex items-center gap-1 rounded-full border border-border/40 p-1 glass-card"
    >
      {options.map(({ key, label, Icon }) => {
        const active = theme === key;
        return (
          <button
            key={key}
            data-testid={`theme-${key}-btn`}
            onClick={() => setTheme(key)}
            className="relative z-10 flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-mono uppercase tracking-wider transition-colors"
            style={{ color: active ? "rgb(var(--bg))" : "rgb(var(--fg))" }}
            aria-pressed={active}
          >
            {active && (
              <motion.span
                layoutId="theme-pill"
                className="absolute inset-0 -z-10 rounded-full"
                style={{ background: "rgb(var(--accent))" }}
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            <Icon size={14} />
            <span className="hidden sm:inline">{label}</span>
          </button>
        );
      })}
    </div>
  );
}
