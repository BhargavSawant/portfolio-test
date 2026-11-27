import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import MotionProvider from "@/components/MotionProvider";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bhargav Sawant B — Full-Stack Software Engineer (Web & Applied AI)",
  description:
    "Full-Stack Software Engineer in Bengaluru bridging ML and backend systems with production React, Next.js, and TypeScript frontends.",
  keywords: [
    "Bhargav Sawant B",
    "Full-Stack Software Engineer",
    "Applied AI",
    "Next.js",
    "React",
    "TypeScript",
    "FastAPI",
    "Machine Learning",
  ],
  openGraph: {
    title: "Bhargav Sawant B — Full-Stack Software Engineer (Web & Applied AI)",
    description:
      "Building production React & Next.js interfaces backed by scalable APIs, databases, and applied ML pipelines.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#FFFFFF] text-[#11181C]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[#5C7E8F] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
