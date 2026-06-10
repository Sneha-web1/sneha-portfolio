import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sneha Sahu | Full Stack Developer & Tech Lead",
  description: "Full Stack Developer with 2+ years of experience in Next.js, React, Laravel & REST APIs. Currently Tech Lead at Neural Info Solutions.",
  keywords: ["Full Stack Developer", "Next.js", "React", "Laravel", "Tech Lead", "Kanpur"],
  authors: [{ name: "Sneha Sahu" }],
  openGraph: {
    title: "Sneha Sahu | Full Stack Developer & Tech Lead",
    description: "Full Stack Developer — Next.js, React, Laravel, MySQL, REST APIs.",
    type: "website",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.png", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png" },
    ],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}