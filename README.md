# Bhargav Sawant B — Portfolio

Personal portfolio website built for **Bhargav Sawant B**, a Full-Stack Software Engineer working across production web interfaces (React, Next.js, TypeScript) and applied AI/ML systems (Python, FastAPI, PyTorch, Transformers).

Designed around an architectural, high-contrast **Frosted Aura** aesthetic with hardware-accelerated Framer Motion interactions and a centralized data layer for effortless updates.

---

## Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/) (`strict: true`)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) + CSS Custom Properties
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Typography:** `Plus Jakarta Sans` (UI & headings) and `JetBrains Mono` (metrics & labels) via `next/font/google`

---

## Design System — Frosted Aura

The UI pairs a calm, frosted-glass light palette with accessible slate ink tones for crisp readability.

| Role | Token | Hex | Usage |
| :--- | :--- | :--- | :--- |
| **Primary Background** | `--bg-primary` | `#FFFFFF` | Main page canvas |
| **Frosted Surface** | `--bg-surface` | `#D4DDE2` | Translucent cards & navbar (`30–45%` opacity + `backdrop-blur-md`) |
| **Primary Accent** | `--accent-primary` | `#5C7E8F` | Primary CTAs, active nav indicator, metric highlights |
| **Accent Hover** | `--accent-hover` | `#466371` | Interactive button & link hover states |
| **Subtle Border** | `--border-subtle` | `#A2A2A2` | `1px` structural dividers (`25–35%` opacity) |
| **Primary Text** | `--text-primary` | `#11181C` | Headings and primary copy (WCAG AAA contrast) |
| **Secondary Text** | `--text-secondary` | `#4A5A63` | Descriptions, body text, and timelines |

---

## Motion & Performance Architecture

All animations are centralized in `lib/motion.ts` and engineered to stay locked at 60fps:

- **GPU-Composited Only:** Animates strictly `transform`, `opacity`, and `clip-path` to avoid layout thrashing.
- **Zero Re-Render Pointer Tracking:** Project card hover spotlights use Framer Motion's `useMotionValue` and `useMotionTemplate` instead of React state.
- **Scroll-Linked Timeline:** The Experience section draws its vertical steel-blue rail dynamically using `useScroll` and `scaleY`.
- **Accessibility First:** Wrapped in `<MotionConfig reducedMotion="user">` to honor system-level reduced motion settings automatically.

---

## Project Structure

```text
├── app/
│   ├── layout.tsx          # Root layout, fonts, and MotionConfig
│   ├── page.tsx            # Main portfolio composition
│   └── globals.css         # Tailwind imports & Frosted Aura CSS variables
├── components/
│   ├── Navbar.tsx          # Sticky frosted nav with layoutId active indicator
│   ├── Hero.tsx            # Masked line reveal & primary links
│   ├── Experience.tsx      # Scroll-drawn vertical timeline
│   ├── Projects.tsx        # Frosted spotlight cards & case study drawer
│   ├── TechStack.tsx       # 3-layer architectural stack grid
│   ├── Research.tsx        # IEEE publication, education & certifications
│   └── Footer.tsx          # Contact CTA & copy-email micro-interaction
├── data/
│   └── portfolio.ts        # Single source of truth for all portfolio content
├── lib/
│   └── motion.ts           # Shared spring presets & animation variants
└── public/
    └── Bhargav-Sawant-B-2026.pdf
```

---

## Getting Started

### Prerequisites
- Node.js `18.18+`
- npm, pnpm, or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/BhargavSawant/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Customization Checklist

Before deploying, update these items:

- [ ] **Resume PDF:** Place `Bhargav-Sawant-B-2026.pdf` inside the `/public` directory so the navbar **Resume** button serves it directly.
- [ ] **Current Role:** Open `data/portfolio.ts` and fill in your current company name, start date, and frontend engineering highlights.
- [ ] **Project Links:** Replace the `[Placeholder Link]` entries in `data/portfolio.ts` with your GitHub repository and live demo URLs.
- [ ] **3rd Case Study:** Add details and metrics for your featured production frontend project in `data/portfolio.ts`.

---

## Deployment

The easiest way to deploy this portfolio is with [Vercel](https://vercel.com/):

1. Push your repository to GitHub.
2. Import the project in Vercel—Next.js build settings are detected automatically.
3. Run a local production check anytime with:
   ```bash
   npm run build && npm start
   ```

---

## Contact

- **Email:** [bhargavsawantb@gmail.com](mailto:bhargavsawantb@gmail.com)
- **GitHub:** [github.com/BhargavSawant](https://github.com/BhargavSawant)
- **LinkedIn:** [linkedin.com/in/bhargav-sawant-357375317](https://linkedin.com/in/bhargav-sawant-357375317)
- **LeetCode:** [leetcode.com/u/bhargavswntb](https://leetcode.com/u/bhargavswntb/)
