import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tempo — Workforce Management Platform",
  description:
    "Track time, monitor activity, manage leave, payroll, and attendance — all in one platform built for distributed teams.",
  keywords: [
    "time tracking",
    "workforce management",
    "employee monitoring",
    "HR software",
    "payroll",
    "attendance",
  ],
  openGraph: {
    title: "Tempo — Workforce Management Platform",
    description:
      "Replace 6 tools with one. Time tracking, activity monitoring, screenshots, leave, payroll, and attendance.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`dark ${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
