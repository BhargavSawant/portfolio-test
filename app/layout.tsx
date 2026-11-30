import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import MotionProvider from "@/components/MotionProvider";
import ThemeProvider, { themeScript } from "@/components/ThemeProvider";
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
  title: "Bhargav Sawant B — Full-Stack & Applied AI Engineer",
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
  metadataBase: new URL("https://bhargav.dev"),
  openGraph: {
    title: "Bhargav Sawant B — Full-Stack & Applied AI Engineer",
    description:
      "Building production React & Next.js interfaces backed by scalable APIs, databases, and applied ML pipelines.",
    type: "website",
    url: "https://bhargav.dev",
    siteName: "Bhargav Sawant B",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bhargav Sawant B — Full-Stack & Applied AI Engineer",
    description:
      "Building production React & Next.js interfaces backed by scalable APIs, databases, and applied ML pipelines.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  alternates: {
    canonical: "https://bhargav.dev",
  },
  manifest: "/manifest.json",
};

interface LayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: LayoutProps) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        {/* Anti-flash theme script — runs synchronously before paint */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <meta name="theme-color" content="#11181C" media="(prefers-color-scheme: dark)" />
        <meta name="theme-color" content="#FFFFFF" media="(prefers-color-scheme: light)" />
      </head>
      <body className="min-h-full bg-[var(--bg-primary,#FFFFFF)] text-[var(--text-primary,#11181C)]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[#5C7E8F] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <ThemeProvider>
          <MotionProvider>{children}</MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
