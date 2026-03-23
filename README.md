# Founder OS — Suyash Agrawal

A premium personal portfolio website built with the concept of a founder-engineer's operating system. Dark, polished, cinematic, and built for static deployment on GitHub Pages.

**Stack:** Next.js 14, TypeScript, Tailwind CSS, Framer Motion

## Local Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build & Export

```bash
# Build and export static site
npm run build
```

This generates a static export in the `out/` directory, ready for deployment.

## Deploy to GitHub Pages

### Option 1: Automatic deployment with GitHub Actions (recommended)

The included workflow (`.github/workflows/deploy.yml`) automatically builds and deploys the site when you push to the `main` branch.

**Steps:**

1. Create a new GitHub repository
2. Push this project to the `main` branch
3. Go to your repository **Settings → Pages**
4. Under **Source**, select **GitHub Actions**
5. Push a commit to `main` — the workflow will build and deploy automatically

### Option 2: Manual deployment

```bash
npm run build
```

Upload the contents of the `out/` directory to any static hosting provider.

## Configuring for a Repository Sub-Path

If your site will be hosted at `https://<username>.github.io/<repo-name>/` (i.e., not a root user site), you need to set the `basePath` and `assetPrefix` in `next.config.mjs`:

```js
// next.config.mjs
const REPO_NAME = "your-repo-name"; // ← change this
```

**If hosting at the root** (`https://<username>.github.io/`), leave `REPO_NAME` as an empty string — which is the default.

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with fonts and metadata
│   ├── page.tsx            # Main page composing all sections
│   └── globals.css         # Global styles, OS theme, utilities
├── components/
│   ├── Hero.tsx            # Hero section with animated intro
│   ├── CredibilityStrip.tsx # Stats/credibility cards
│   ├── MissionControl.tsx  # About section as dashboard panels
│   ├── CareerTimeline.tsx  # Interactive career timeline
│   ├── FeaturedBuilds.tsx  # Case study cards with detail modals
│   ├── SystemsIThinkIn.tsx # Mental models / frameworks section
│   ├── NowRunning.tsx      # Live status terminal-style panel
│   ├── WorkWithMe.tsx      # Services and engagement CTA
│   ├── Footer.tsx          # Closing CTA and social links
│   ├── Navbar.tsx          # Sticky navigation with mobile menu
│   ├── CommandPalette.tsx  # Cmd+K navigation palette
│   └── SectionWrapper.tsx  # Reusable section with scroll animation
├── data/
│   └── portfolio.ts        # All site content and configuration
├── lib/
│   └── utils.ts            # Utility functions
├── .github/
│   └── workflows/
│       └── deploy.yml      # GitHub Pages deployment workflow
├── next.config.mjs         # Next.js config (static export, basePath)
├── tailwind.config.ts      # Tailwind theme customization
└── package.json
```

## Editing Content

All site content lives in `data/portfolio.ts`. Update this file to change:

- Personal information and social links
- Stats and credibility numbers
- Mission control / about text
- Career timeline entries
- Featured builds / case studies
- Mental models and approaches
- Current status
- Services offered

## Features

- **Command Palette** — Press `Cmd/Ctrl + K` to navigate between sections
- **Scroll Animations** — Smooth reveal animations powered by Framer Motion
- **Responsive Design** — Optimized for desktop, tablet, and mobile
- **Dark OS Theme** — Premium dark UI with emerald accent system
- **Interactive Timeline** — Expandable career journey nodes
- **Case Study Modals** — Detailed build stories with full context
- **Terminal Status Panel** — Live-status style current focus section
- **Static Export** — Fully compatible with GitHub Pages

## Static Export Notes

This site uses `output: "export"` in `next.config.mjs` for full static generation. This means:

- No server-side rendering at runtime
- No API routes
- No server actions
- All pages are pre-rendered at build time
- Images use `unoptimized: true` (no server-side optimization)

These are all compatible with GitHub Pages and any static hosting provider.

## Customization

- **Colors**: Edit `tailwind.config.ts` → `theme.extend.colors.os`
- **Fonts**: Edit `app/layout.tsx` (uses Inter + JetBrains Mono via next/font)
- **Animations**: Edit `tailwind.config.ts` or component-level Framer Motion props
- **Social Links**: Edit `data/portfolio.ts` → `siteConfig`
