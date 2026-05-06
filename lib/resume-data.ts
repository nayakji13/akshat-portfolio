export const resume = {
  name: "Akshat Nayak",
  handle: "akshat.nayak",
  title: "Java Developer",
  tagline:
    "Full-stack web developer specializing in the MERN stack — responsive, high-performance apps with React, Node.js, and MongoDB.",
  location: "Bengaluru, India",
  email: "akshatnayak13@gmail.com",
  bio: `Hi, I'm Akshat Nayak, a Computer Science student at VIT Bhopal and a Full-Stack Web Developer. I specialize in the MERN stack, with a strong focus on building responsive, high-performance applications using React, Node.js, and MongoDB.`,
  socials: {
    github: "https://github.com/akshatnayak13",
    gfg: "https://auth.geeksforgeeks.org/user/akshatnayak13",
    linkedin: "https://linkedin.com/in/akshat-nayak",
    email: "mailto:akshatnayak13@gmail.com",
  },
  experience: [
    {
      company: "ToolPill Technologies",
      role: "Front-end Developer Intern",
      location: "Bangalore, IN",
      period: "Feb 2024 — Apr 2024",
      highlights: [
        "Developed and maintained a responsive web application with HTML, CSS and JavaScript, improving mobile usability across device widths.",
        "Resolved 50+ bugs and QA-reported issues in production React applications — consistently closing tickets ahead of deadline.",
        "Optimised website performance by implementing route-level code-splitting, measurably reducing initial page load time.",
      ],
      stack: ["React", "JavaScript", "HTML", "CSS"],
    },
    {
      company: "Devfrend Web Solutions",
      role: "Web Development Intern",
      location: "Delhi, IN",
      period: "May 2025 — Jun 2025",
      highlights: [
        "Designed and delivered client-facing UI tasks using React, JavaScript and modern CSS.",
        "Collaborated with a cross-functional team to ship features on schedule and within budget.",
      ],
      stack: ["React", "JavaScript", "CSS"],
    },
  ],
  projects: [
    {
      name: "Trip — Group Expense Splitter",
      tag: "MERN · Auth · UX",
      description:
        "A web app for managing and splitting group-trip expenses with personal tracking. Built Google email verification with OTP for secure authentication and a responsive, intuitive UI that makes reconciling who-owes-whom actually enjoyable.",
      bullets: [
        "Secure Google email + OTP verification flow",
        "Per-user and per-trip expense analytics",
        "Mobile-first responsive UI with optimistic updates",
      ],
      stack: ["React", "Node.js", "Express", "MongoDB"],
      href: "https://github.com/akshatnayak13",
    },
    {
      name: "Car Rental — Booking System",
      tag: "MERN · REST API",
      description:
        "A full-stack car rental platform with dynamic filtering, an interactive booking flow and a RESTful API engineered for low server response time. Clean separation between the React front-end and the Node/Express back-end.",
      bullets: [
        "Dynamic filters, date-range booking, interactive cards",
        "RESTful API with Node.js + Express.js",
        "MongoDB persistence with optimized queries",
      ],
      stack: ["React", "Node.js", "Express", "MongoDB"],
      href: "https://github.com/akshatnayak13",
    },
  ],
  skills: {
    languages: ["Java", "JavaScript", "HTML", "CSS"],
    frameworks: ["React.js", "Node.js", "Express.js"],
    databases: ["MongoDB", "MySQL"],
    concepts: ["DSA", "OOPS", "REST APIs", "Code-splitting"],
    tools: ["Git & GitHub", "VS Code", "IntelliJ IDEA"],
  },
  education: [
    {
      school: "Vellore Institute of Technology, Bhopal",
      degree: "B.Tech, Computer Science",
      score: "CGPA 7.76",
      period: "Aug 2021 — Jul 2025",
    },
    {
      school: "Macro Vision Academy, Burhanpur",
      degree: "Class XII",
      score: "82.2%",
      period: "2020 — 2021",
    },
    {
      school: "Macro Vision Academy, Burhanpur",
      degree: "Class X",
      score: "84.6%",
      period: "2018 — 2019",
    },
  ],
  certifications: [
    { name: "Java Programming", by: "Shreyians Coding School", year: "2023" },
    { name: "DBMS for Career", by: "Shreyians Coding School", year: "2023" },
    { name: "Cloud Computing — Elite Silver", by: "NPTEL", year: "—" },
  ],
};

export type Resume = typeof resume;
