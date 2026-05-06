"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { resume } from "@/lib/resume-data";

type Line = { type: "in" | "out" | "sys"; text: string };

const WELCOME: Line[] = [
  { type: "sys", text: "akshat@portfolio:~$ Welcome." },
  { type: "sys", text: "Type 'help' to see available commands." },
];

export default function Terminal() {
  const [lines, setLines] = useState<Line[]>(WELCOME);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [hIdx, setHIdx] = useState(-1);
  const boxRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    boxRef.current?.scrollTo({ top: boxRef.current.scrollHeight, behavior: "smooth" });
  }, [lines]);

  const print = (text: string, type: Line["type"] = "out") =>
    setLines((l) => [...l, { type, text }]);
  const printMany = (arr: string[]) =>
    setLines((l) => [...l, ...arr.map((t) => ({ type: "out" as const, text: t }))]);

  const run = (raw: string) => {
    const cmd = raw.trim();
    setLines((l) => [...l, { type: "in", text: `$ ${raw}` }]);
    if (!cmd) return;
    setHistory((h) => [...h, cmd]);
    setHIdx(-1);

    const [base, ...args] = cmd.split(/\s+/);
    switch (base.toLowerCase()) {
      case "help":
        printMany([
          "Available commands:",
          "  whoami           → short bio",
          "  ls / ls projects → list projects",
          "  cat <project>    → read a project (e.g. cat trip)",
          "  skills           → show tech stack",
          "  experience       → work history",
          "  education        → degrees & scores",
          "  contact          → how to reach me",
          "  social           → online profiles",
          "  theme <name>     → light | dark | glass",
          "  date             → current date/time",
          "  echo <text>      → repeat text",
          "  clear            → clear the screen",
          "  sudo hire-me     → 😉",
        ]);
        break;
      case "whoami":
        printMany([
          `${resume.name} — ${resume.title}`,
          `Location: ${resume.location}`,
          "",
          resume.bio,
        ]);
        break;
      case "ls":
        if (args[0] === "projects" || args.length === 0) {
          printMany([
            "drwxr-xr-x  trip/        (MERN · OTP auth · expense splitter)",
            "drwxr-xr-x  car-rental/  (MERN · REST API · booking system)",
          ]);
        } else {
          print(`ls: cannot access '${args[0]}': No such directory`);
        }
        break;
      case "cat": {
        const key = (args[0] || "").toLowerCase();
        const p = resume.projects.find((x) => x.name.toLowerCase().includes(key));
        if (!p) { print(`cat: ${args[0] || ""}: No such file. Try 'cat trip' or 'cat car'.`); break; }
        printMany([`── ${p.name} ──`, p.description, "", "Stack: " + p.stack.join(", ")]);
        break;
      }
      case "skills":
        printMany([
          "Languages:   " + resume.skills.languages.join(", "),
          "Frameworks:  " + resume.skills.frameworks.join(", "),
          "Databases:   " + resume.skills.databases.join(", "),
          "Concepts:    " + resume.skills.concepts.join(", "),
          "Tools:       " + resume.skills.tools.join(", "),
        ]);
        break;
      case "experience":
        resume.experience.forEach((j) => {
          printMany([`• ${j.role} @ ${j.company} — ${j.period}`, `  ${j.highlights[0]}`]);
        });
        break;
      case "education":
        resume.education.forEach((e) => print(`• ${e.degree} — ${e.school} (${e.score}, ${e.period})`));
        break;
      case "contact":
        printMany([
          `email:    ${resume.email}`,
          `github:   ${resume.socials.github}`,
          `linkedin: ${resume.socials.linkedin}`,
        ]);
        break;
      case "social":
        printMany([
          `github:   ${resume.socials.github}`,
          `gfg:      ${resume.socials.gfg}`,
          `linkedin: ${resume.socials.linkedin}`,
        ]);
        break;
      case "theme":
        if (["light", "dark", "glass"].includes(args[0])) {
          document.documentElement.className = args[0];
          localStorage.setItem("akshat-theme", args[0]);
          print(`theme set to ${args[0]}`);
        } else {
          print("usage: theme <light|dark|glass>");
        }
        break;
      case "date":
        print(new Date().toString());
        break;
      case "echo":
        print(args.join(" "));
        break;
      case "clear":
        setLines([]); break;
      case "sudo":
        if (args.join(" ") === "hire-me") {
          printMany([
            "[sudo] password for recruiter: ••••••",
            "Access granted ✓",
            `Please reach out → ${resume.email}`,
          ]);
        } else print(`sudo: ${args.join(" ")}: command not found`);
        break;
      default:
        print(`command not found: ${base}. Try 'help'.`);
    }
  };

  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") { run(input); setInput(""); }
    else if (e.key === "ArrowUp") {
      if (!history.length) return;
      const ni = hIdx === -1 ? history.length - 1 : Math.max(0, hIdx - 1);
      setHIdx(ni); setInput(history[ni]);
      e.preventDefault();
    } else if (e.key === "ArrowDown") {
      if (hIdx === -1) return;
      const ni = hIdx + 1;
      if (ni >= history.length) { setHIdx(-1); setInput(""); }
      else { setHIdx(ni); setInput(history[ni]); }
      e.preventDefault();
    } else if (e.key === "l" && e.ctrlKey) { setLines([]); e.preventDefault(); }
  };

  return (
    <section id="terminal" data-testid="terminal-section" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <p className="section-label mb-3">
            <span className="bracket">06 / TERMINAL</span>
          </p>
          <h2 className="font-display text-5xl font-black leading-none md:text-7xl">
            Or just <span className="italic text-accent">ask me.</span>
          </h2>
          <p className="mt-4 max-w-xl text-fg/70">
            A real mini-shell. Type <code className="rounded bg-accent/10 px-1.5 py-0.5 font-mono text-accent">help</code>{" "}
            to see what it understands. History works with ↑ / ↓.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          onClick={() => inputRef.current?.focus()}
          className="relative overflow-hidden rounded-2xl border border-accent/40 bg-black/80 font-mono text-sm shadow-2xl cursor-text"
          data-testid="terminal-box"
          style={{ boxShadow: "0 0 0 1px rgb(var(--accent) / 0.4), 0 30px 80px -30px rgb(var(--accent) / 0.4)" }}
        >
          {/* Title bar */}
          <div className="flex items-center gap-2 border-b border-white/10 bg-white/5 px-4 py-2">
            <span className="h-3 w-3 rounded-full bg-red-500" />
            <span className="h-3 w-3 rounded-full bg-yellow-500" />
            <span className="h-3 w-3 rounded-full bg-green-500" />
            <span className="ml-3 text-xs text-white/60">akshat@portfolio — zsh</span>
          </div>

          <div ref={boxRef} className="h-[360px] overflow-y-auto p-5 text-green-300">
            {lines.map((l, i) => (
              <div
                key={i}
                className={
                  l.type === "in" ? "text-white" :
                  l.type === "sys" ? "text-white/60" : "text-green-300 whitespace-pre-wrap"
                }
              >
                {l.text}
              </div>
            ))}

            <div className="mt-1 flex items-center gap-2 text-white">
              <span className="text-green-400">akshat@portfolio</span>
              <span className="text-white/60">:~$</span>
              <input
                ref={inputRef}
                data-testid="terminal-input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onKey}
                autoComplete="off"
                spellCheck={false}
                className="terminal-input-bare flex-1 text-white"
              />
              <span className="inline-block h-4 w-2 animate-blink bg-green-300" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
