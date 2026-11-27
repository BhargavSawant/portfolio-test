export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
  kind: "github" | "linkedin" | "leetcode" | "email";
}

export interface MetricItem {
  /** Raw display fallback (or used directly when `numeric` is omitted). */
  display: string;
  /** Structured counter configuration for animated monospace counters. */
  numeric?: {
    target: number;
    decimals?: number;
    prefix?: string;
    suffix?: string;
    format?: "comma" | "plain";
  };
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  tech: string[];
  metrics?: MetricItem[];
  bullets: string[];
  isPlaceholder?: boolean;
}

export interface ProjectLink {
  label: string;
  href: string;
  kind: "github" | "live";
  isPlaceholder?: boolean;
}

export interface ProjectItem {
  slug: string;
  category: string;
  title: string;
  tagline: string;
  stack: string[];
  metrics: MetricItem[];
  summary: string;
  links: ProjectLink[];
  featured?: boolean;
  isPlaceholder?: boolean;
  caseStudy: {
    problem: string;
    architecture: string;
    outcome: string;
    layers: {
      label: string;
      detail: string;
    }[];
  };
}

export interface StackLayer {
  index: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface CredentialItem {
  id: string;
  kind: "publication" | "education" | "certification";
  badge: string;
  title: string;
  detail: string;
  meta?: string;
}

export const PORTFOLIO_DATA = {
  brand: "bhargav.dev",
  resumeUrl: "/Bhargav-Sawant-B-2026.pdf",
  email: "bhargavsawantb@gmail.com",
  navItems: [
    { id: "experience", label: "Experience", href: "#experience" },
    { id: "projects", label: "Projects", href: "#projects" },
    { id: "stack", label: "Stack", href: "#stack" },
    { id: "research", label: "Research", href: "#research" },
    { id: "contact", label: "Contact", href: "#contact" },
  ] satisfies NavItem[],
  hero: {
    statusPill: "Bengaluru, India • Full-Stack & Applied AI",
    name: "Bhargav Sawant B",
    subHeadline:
      "Full-Stack Software Engineer building production web interfaces and applied AI systems.",
    bio: "I engineer type-safe React & Next.js frontends backed by scalable APIs, databases, and machine learning pipelines—taking AI systems from model inference to production UI.",
    primaryCta: {
      label: "View Selected Work",
      href: "#projects",
    },
    secondaryCta: {
      label: "Get in Touch",
      href: "#contact",
    },
  },
  socialLinks: [
    {
      label: "GitHub",
      href: "https://github.com/BhargavSawant",
      handle: "BhargavSawant",
      kind: "github",
    },
    {
      label: "LinkedIn",
      href: "https://linkedin.com/in/bhargav-sawant-357375317",
      handle: "bhargav-sawant",
      kind: "linkedin",
    },
    {
      label: "LeetCode",
      href: "https://leetcode.com/u/bhargavswntb/",
      handle: "bhargavswntb",
      kind: "leetcode",
    },
    {
      label: "Email",
      href: "mailto:bhargavsawantb@gmail.com",
      handle: "bhargavsawantb@gmail.com",
      kind: "email",
    },
  ] satisfies SocialLink[],
  experience: [
    {
      id: "frontend-web-developer",
      role: "Frontend Web Developer",
      company: "[Current Company Name]",
      period: "[Start Date] – Present",
      tech: ["React", "Next.js", "TypeScript", "REST / API Formats"],
      bullets: [
        "Architecting and shipping production frontend features using React, Next.js, and TypeScript.",
        "Designing type-safe API integrations and structured data contracts between client interfaces and backend services.",
        "[Placeholder: Add 1 concrete performance, UI architecture, or product metric from your current role]",
      ],
      isPlaceholder: true,
    },
    {
      id: "infosys-springboard-ai-ml-intern",
      role: "AI-ML Intern (Project-Based)",
      company: "Infosys Springboard",
      period: "Oct 2025 – Dec 2025",
      tech: ["Next.js", "NextAuth", "OAuth2.0", "JWT", "MongoDB", "Python"],
      metrics: [
        {
          display: "<300ms Inference",
          numeric: { target: 300, prefix: "<", suffix: "ms Inference" },
        },
        {
          display: "~40% Faster Queries",
          numeric: { target: 40, prefix: "~", suffix: "% Faster Queries" },
        },
        {
          display: "10,000+ Records",
          numeric: { target: 10000, suffix: "+ Records", format: "comma" },
        },
      ],
      bullets: [
        "Deployed a Next.js frontend integrated with NextAuth and OAuth2.0 for secure JWT-based user session management.",
        "Reduced model inference latency to <300 ms per request by implementing asynchronous batch processing for API payloads.",
        "Managed a MongoDB database storing 10,000+ review histories, utilizing BSON document indexing to decrease query execution time by ~40%.",
      ],
    },
  ] satisfies ExperienceItem[],
  projects: [
    {
      slug: "aspect-based-sentiment-analysis-platform",
      category: "Flagship Full-Stack AI",
      title: "Aspect-Based Sentiment Analysis Platform",
      tagline:
        "End-to-end NLP platform for fine-grained multi-class sentiment and semantic aspect extraction.",
      stack: ["Python", "React", "FastAPI", "RoBERTa", "KeyBERT", "MongoDB"],
      metrics: [
        {
          display: "178K Samples",
          numeric: { target: 178, suffix: "K Samples" },
        },
        {
          display: "0.91 F1-Score",
          numeric: { target: 0.91, decimals: 2, suffix: " F1-Score" },
        },
        {
          display: "20+ Aspects/Doc",
          numeric: { target: 20, suffix: "+ Aspects/Doc" },
        },
      ],
      summary:
        "Fine-tuned a baseline RoBERTa transformer on 178K distinct samples for multi-class sentiment classification. Implemented KeyBERT with Maximal Marginal Relevance (MMR) to compute vector embeddings and extract 20+ distinct semantic aspects per document, served via FastAPI and persisted in MongoDB.",
      links: [
        {
          label: "GitHub Repo",
          href: "#",
          kind: "github",
          isPlaceholder: true,
        },
        {
          label: "Live Demo",
          href: "#",
          kind: "live",
          isPlaceholder: true,
        },
      ],
      featured: true,
      caseStudy: {
        problem:
          "Document-level polarity labels hide granular product feedback—determining whether a review praises build quality while criticizing latency requires isolating distinct semantic aspects alongside accurate multi-class sentiment.",
        architecture:
          "A React interface submits text payloads to a FastAPI service running a fine-tuned RoBERTa transformer for multi-class classification paired with KeyBERT (MMR) embedding extraction, storing structured aspect-sentiment records in MongoDB.",
        outcome:
          "Reached a 0.91 F1-Score across 178K distinct training/evaluation samples while surfacing 20+ non-redundant semantic aspects per document in a unified review UI.",
        layers: [
          {
            label: "NLP & Classification",
            detail:
              "Fine-tuned baseline RoBERTa transformer trained across 178K distinct samples for multi-class sentiment scoring.",
          },
          {
            label: "Aspect Extraction",
            detail:
              "KeyBERT vector embeddings combined with Maximal Marginal Relevance (MMR) to extract 20+ distinct semantic aspects per document.",
          },
          {
            label: "Serving & Persistence",
            detail:
              "FastAPI inference API consumed by a React frontend with structured results persisted in MongoDB.",
          },
        ],
      },
    },
    {
      slug: "ai-eye-tracking-reading-assistant",
      category: "Real-Time Computer Vision & Accessibility",
      title: "AI-Powered Eye-Tracking Reading Assistant",
      tagline:
        "Real-time facial landmark tracking paired with multilingual LLM translation and speech synthesis.",
      stack: ["Python", "OpenCV", "MediaPipe", "Gemini API", "SQLite", "gTTS"],
      metrics: [
        {
          display: "468 Landmarks",
          numeric: { target: 468, suffix: " Landmarks" },
        },
        {
          display: "~74% Fixation Accuracy",
          numeric: { target: 74, prefix: "~", suffix: "% Fixation Accuracy" },
        },
        {
          display: "+40% Accessibility",
          numeric: { target: 40, prefix: "+", suffix: "% Accessibility" },
        },
      ],
      summary:
        "Built a computer-vision reading assistant tracking 468 facial landmarks in real time (avg. 3.2s per scan). Integrated Google Translate, Gemini API, and gTTS for multilingual translation and text-to-speech, improving on-screen reading accessibility by 40% during user testing.",
      links: [
        {
          label: "GitHub Repo",
          href: "#",
          kind: "github",
          isPlaceholder: true,
        },
      ],
      caseStudy: {
        problem:
          "Readers encountering unfamiliar terms or dense multilingual passages lose reading momentum when forced to interrupt focus for manual selection, translation, and audio lookup.",
        architecture:
          "OpenCV and MediaPipe process real-time webcam frames to track 468 facial landmarks (avg. 3.2s per scan), triggering contextual text processing across Google Translate, Gemini API, and gTTS speech synthesis with SQLite persistence.",
        outcome:
          "Achieved ~74% gaze fixation accuracy across 468 tracked landmarks and demonstrated a 40% improvement in on-screen reading accessibility during user testing.",
        layers: [
          {
            label: "Vision & Gaze Pipeline",
            detail:
              "OpenCV capture paired with MediaPipe 468-point facial mesh tracking averaging 3.2s per scan.",
          },
          {
            label: "Language & Speech",
            detail:
              "Integrated Google Translate, Gemini API contextual processing, and gTTS audio output.",
          },
          {
            label: "Local Storage",
            detail:
              "Lightweight SQLite state storage for reading history and session preferences.",
          },
        ],
      },
    },
    {
      slug: "production-frontend-case-study",
      category: "Featured Slot — Editable Placeholder",
      title: "Production Frontend Case Study",
      tagline:
        "[Placeholder: Title of a key frontend feature, dashboard, or API-driven web app you built]",
      stack: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "API Integration",
      ],
      metrics: [
        { display: "[Add Metric 1]" },
        { display: "[Add Metric 2]" },
      ],
      summary:
        "[Placeholder: 2 sentences explaining the UI architecture, API contract handling, and user impact.]",
      links: [
        {
          label: "GitHub Repo",
          href: "#",
          kind: "github",
          isPlaceholder: true,
        },
        {
          label: "Live Demo",
          href: "#",
          kind: "live",
          isPlaceholder: true,
        },
      ],
      isPlaceholder: true,
      caseStudy: {
        problem:
          "[Placeholder: Describe the core UI performance, state management, or API integration challenge you addressed.]",
        architecture:
          "[Placeholder: Outline your Next.js App Router structure, TypeScript data contracts, component boundaries, and rendering strategy.]",
        outcome:
          "[Placeholder: Replace with measurable production metrics such as LCP reduction, error-rate drop, or workflow speedup.]",
        layers: [
          {
            label: "UI & State Architecture",
            detail:
              "[Placeholder: Component hierarchy, optimistic updates, or keyboard-accessible interaction design.]",
          },
          {
            label: "API Contract Layer",
            detail:
              "[Placeholder: Type-safe request/response schemas, validation, and error boundaries.]",
          },
          {
            label: "Measurable Impact",
            detail:
              "[Placeholder: Add user adoption, rendering latency, or bundle size improvements.]",
          },
        ],
      },
    },
  ] satisfies ProjectItem[],
  stackLayers: [
    {
      index: "01",
      title: "Frontend & Interface",
      subtitle: "Type-safe, accessible web UI systems",
      items: [
        "React",
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "NextAuth",
        "OAuth2.0 / JWT",
      ],
    },
    {
      index: "02",
      title: "Backend & Data Systems",
      subtitle: "Low-latency APIs & indexed persistence",
      items: [
        "Python",
        "FastAPI",
        "REST APIs",
        "MongoDB (BSON Indexing)",
        "MySQL",
        "SQL",
        "SQLite",
        "Data Pipelines",
      ],
    },
    {
      index: "03",
      title: "Applied AI & ML",
      subtitle: "Model inference, NLP & computer vision",
      items: [
        "PyTorch",
        "Hugging Face Transformers (RoBERTa)",
        "KeyBERT",
        "OpenCV",
        "MediaPipe",
        "Gemini API",
        "Scikit-learn",
        "Pandas",
        "NumPy",
      ],
    },
  ] satisfies StackLayer[],
  researchAndCredentials: [
    {
      id: "ieee-canteeno",
      kind: "publication",
      badge: "IEEE Publication • ICKECS-2025",
      title:
        "Canteeno — Food Ordering Application with AI, Gamification, and Multi-Language Support",
      detail:
        "Published at the 3rd IEEE International Conference on Knowledge Engineering and Communication Systems (ICKECS-2025).",
      meta: "Peer-Reviewed Conference Paper",
    },
    {
      id: "education-ait",
      kind: "education",
      badge: "Education • 2022 – Present",
      title: "B.E. in Computer Science",
      detail: "Atria Institute of Technology",
      meta: "Bengaluru, India",
    },
    {
      id: "certifications",
      kind: "certification",
      badge: "Certifications",
      title: "NPTEL — Privacy and Security in Online Social Media",
      detail: "Infosys Springboard AI Stack",
      meta: "Verified Coursework & Applied AI Stack",
    },
  ] satisfies CredentialItem[],
  footer: {
    ctaHeadline:
      "Open to Full-Stack, Applied AI, and Forward Deployed Engineering roles.",
    ctaSubcopy:
      "Available for building production web interfaces, scalable backend APIs, and end-to-end applied AI systems.",
  },
} as const;
