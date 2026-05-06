import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

export const metadata: Metadata = {
  title: "Akshat Nayak — Java Developer",
  description:
    "Portfolio of Akshat Nayak — Java & full-stack developer (MERN). VIT Bhopal. React, Node.js, MongoDB.",
  keywords: ["Akshat Nayak", "Java Developer", "Full-Stack", "MERN", "React", "Portfolio"],
  authors: [{ name: "Akshat Nayak" }],
  openGraph: {
    title: "Akshat Nayak — Java Developer",
    description:
      "Computer Science student at VIT Bhopal. Full-stack web developer specializing in the MERN stack.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,700;9..144,900&family=JetBrains+Mono:wght@400;500;700&family=Geist:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
