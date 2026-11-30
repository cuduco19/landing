# EvanCru Studio Landing

A fast, interactive, and accessible SaaS product landing page for **EvanCru Studio**, built with semantic HTML5, modular CSS, vanilla ES6 JavaScript, and an `esbuild` asset pipeline.

**Live Demo:** [evancru-studio-landing.netlify.app](https://evancru-studio-landing.netlify.app)

## Features

- **Interactive Starter Workflows (`#learn`):** Accessible ARIA tab switcher (`Static Landing Kit`, `Full-Stack SaaS`, `Portfolio Engine`) with dynamic architecture highlights and one-click CLI scaffold command copy (`navigator.clipboard`).
- **Dynamic Pricing Toggle (`#pricing`):** Monthly / Annual (`Save 20%`) billing switcher with `aria-pressed` states and one-click plan pre-selection into the early-access form.
- **Early-Access Waitlist Signup (`#signup`):** Client-side email validation, duplicate submission protection, `localStorage` persistence, and live `aria-live` status announcements.
- **Accessible FAQ & Responsive Layout:** Native `<details>` / `<summary>` FAQ disclosures, WCAG AA color contrast (`#0369a1`), high-visibility `:focus-visible` keyboard outlines, and mobile-first CSS Grid/Flexbox breakpoints (`785px+` and `1100px+`).
- **Performance & Automated CI:** CSS and ES6 JS bundled/minified via `esbuild`, WebP hero graphic (`800x436`) with `fetchpriority="high"`, Jest + `jsdom` unit tests, and GitHub Actions CI checks.

## Project Structure

```text
landing/
├── .github/
│   └── workflows/
│       └── ci.yml              # GitHub Actions CI (Jest tests + esbuild production build)
├── assets/
│   ├── icons/
│   │   └── favicon.svg
│   └── images/
│       └── gospel-with-legs.webp
├── scripts/
│   └── main.js                 # ES6 interactive tabs, CLI copy, pricing toggle, & waitlist form
├── styles/
│   └── main.css                # Mobile-first CSS tokens, layout, and interactive component styles
├── tests/
│   └── landing.test.js         # Jest + jsdom unit tests
├── _headers                    # Netlify security & caching headers
├── index.html                  # Semantic HTML5 markup + OpenGraph metadata
├── netlify.toml                # Netlify build & publish configuration
├── package.json                # esbuild & Jest scripts
└── README.md
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v20 or higher recommended)

### Installation, Testing & Build

1. Clone the repository:
   ```bash
   git clone https://github.com/<your-username>/landing.git
   cd landing
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the Jest unit test suite:
   ```bash
   npm test
   ```

4. Build minified CSS and JS bundles (`dist/`):
   ```bash
   npm run build
   ```

5. Open `index.html` with a local development server (such as VS Code Live Server or `npx serve .`) to preview the site.

## Deployment

This project is deployed on **Netlify** via GitHub integration (`netlify.toml`):

- **Branch:** `main`
- **Build command:** `npm run build`
- **Publish directory:** `.`

## Author & License

**Eliot Cuduco (EvanCru)** — [cuduco_19@hotmail.com](mailto:cuduco_19@hotmail.com)  
&copy; 2026 EvanCru Studio. All rights reserved.