import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aryan Sahu — Full Stack Developer",
  description: "Full Stack Developer with 2+ years of experience building scalable web applications using NestJS, Node.js, React, and Next.js.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
