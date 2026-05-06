# Akshat Nayak — Portfolio

A high-end personal portfolio built with **Next.js 14**, **Tailwind CSS**, and **Framer Motion**.

## Features
- 3 distinct themes (Minimalist Light · Cyberpunk Terminal Dark · Glassmorphism Blue) with persistent theme via `next-themes`
- Playable **Brick Breaker** on HTML5 Canvas with theme-aware colors
- Interactive **Terminal** with 13 commands (`help`, `whoami`, `ls`, `cat <project>`, `sudo hire-me`, …)
- Staggered Framer Motion animations, 3D tilt project cards, bento-grid skills
- Fully responsive, accessible, SEO-ready
- Working contact form with Resend-based email delivery

## Quick Start

```bash
# 1. Install
yarn install        # or: npm install

# 2. Dev server
yarn dev            # → http://localhost:3000
```

## Environment (optional — only for contact form email)
Create `.env.local`:
```
RESEND_API_KEY=re_xxxxxxxxx
CONTACT_TO_EMAIL=akshatnayak13@gmail.com
CONTACT_FROM_EMAIL="Portfolio <onboarding@resend.dev>"
```
Get a free Resend key at https://resend.com/api-keys

## Deploy to Vercel
1. Push this folder to GitHub.
2. Go to https://vercel.com/new → Import your repo.
3. Add the env vars above in **Project Settings → Environment Variables**.
4. Click **Deploy**. That's it.

## Project Structure
```
app/
├── api/contact/route.ts   # Resend email endpoint
├── globals.css            # Theme tokens + design system
├── layout.tsx             # Root layout + fonts
└── page.tsx               # Composes all sections
components/                # All UI components
lib/resume-data.ts         # Single source of truth for resume
```

## Editing Content
All text/resume data lives in **`lib/resume-data.ts`**. Edit that one file to update your name, bio, projects, experience, skills, education, and social links.

## Tech Stack
Next.js 14 · TypeScript · Tailwind CSS · Framer Motion · next-themes · Lucide icons · Resend
