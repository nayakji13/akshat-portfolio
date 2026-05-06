"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { resume } from "@/lib/resume-data";
import { Send, Loader2, CheckCircle2, XCircle, Copy, Github, Linkedin } from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "err">("idle");
  const [msg, setMsg] = useState("");
  const [copied, setCopied] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setStatus("err"); setMsg("Please fill every field."); return;
    }
    setStatus("sending"); setMsg("");
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await r.json();
      if (!r.ok) throw new Error(data.error || "Failed to send.");
      setStatus("ok"); setMsg(data.message || "Message sent. I'll get back soon.");
      setForm({ name: "", email: "", message: "" });
    } catch (err: any) {
      setStatus("err"); setMsg(err.message || "Something went wrong.");
    }
  };

  const copyEmail = async () => {
    await navigator.clipboard.writeText(resume.email);
    setCopied(true); setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section id="contact" data-testid="contact-section" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 md:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="md:col-span-5"
          >
            <p className="section-label mb-3">
              <span className="bracket">07 / CONTACT</span>
            </p>
            <h2 className="font-display text-5xl font-black leading-[0.95] md:text-7xl">
              Let's build<br /><span className="italic text-accent">something.</span>
            </h2>

            <div className="mt-10 space-y-4">
              <button
                onClick={copyEmail}
                data-testid="copy-email-btn"
                className="group flex w-full items-center justify-between rounded-2xl glass-card p-4 text-left transition-all hover:border-accent"
              >
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-widest text-muted">Email</div>
                  <div className="mt-1 font-display text-lg">{resume.email}</div>
                </div>
                <div className="flex items-center gap-2 font-mono text-xs text-accent">
                  {copied ? <><CheckCircle2 size={14} /> Copied</> : <><Copy size={14} /> Copy</>}
                </div>
              </button>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={resume.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-2xl glass-card p-4 transition-colors hover:border-accent"
                  data-testid="contact-github"
                >
                  <span className="font-mono text-xs uppercase tracking-widest">GitHub</span>
                  <Github size={18} className="text-accent" />
                </a>
                <a
                  href={resume.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-2xl glass-card p-4 transition-colors hover:border-accent"
                  data-testid="contact-linkedin"
                >
                  <span className="font-mono text-xs uppercase tracking-widest">LinkedIn</span>
                  <Linkedin size={18} className="text-accent" />
                </a>
              </div>
            </div>
          </motion.div>

          <motion.form
            onSubmit={submit}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="md:col-span-6 md:col-start-7"
            data-testid="contact-form"
          >
            <div className="space-y-4 rounded-3xl glass-card p-8">
              <div>
                <label className="mb-2 block font-mono text-[11px] uppercase tracking-widest text-muted">
                  Your name
                </label>
                <input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Jane Recruiter"
                  data-testid="contact-name-input"
                />
              </div>
              <div>
                <label className="mb-2 block font-mono text-[11px] uppercase tracking-widest text-muted">
                  Email
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="jane@company.com"
                  data-testid="contact-email-input"
                />
              </div>
              <div>
                <label className="mb-2 block font-mono text-[11px] uppercase tracking-widest text-muted">
                  Message
                </label>
                <textarea
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about the role, product, or idea…"
                  data-testid="contact-message-input"
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="btn disabled:opacity-60"
                  data-testid="contact-submit-btn"
                >
                  {status === "sending" ? (
                    <><Loader2 size={14} className="animate-spin" /> Sending</>
                  ) : (
                    <>Send message <Send size={14} /></>
                  )}
                </button>

                {status === "ok" && (
                  <div className="flex items-center gap-2 font-mono text-xs text-accent" data-testid="contact-success">
                    <CheckCircle2 size={14} /> {msg}
                  </div>
                )}
                {status === "err" && (
                  <div className="flex items-center gap-2 font-mono text-xs text-red-400" data-testid="contact-error">
                    <XCircle size={14} /> {msg}
                  </div>
                )}
              </div>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
