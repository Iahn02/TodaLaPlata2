# Technology Stack

**Analysis Date:** 2026-04-05

## Languages

**Primary:**
- JavaScript (JSX) - React components and application logic
- CSS - Styling with Tailwind CSS utility-first framework

## Runtime

**Environment:**
- Node.js (version unspecified in `.nvmrc` or configuration)

**Package Manager:**
- npm (Node Package Manager)
- Lockfile: `package-lock.json` (present)

## Frameworks

**Core:**
- React 18.3.1 - UI library and component framework
- React Router DOM 6.30.3 - Client-side routing and navigation
- Vite 5.4.10 - Build tool and development server

**UI & Styling:**
- Tailwind CSS 3.4.19 - Utility-first CSS framework
- PostCSS 8.5.8 - CSS transformation with autoprefixer plugin
- Autoprefixer 10.4.27 - Vendor prefix automation
- Class Variance Authority 0.7.1 - Component variant management
- Tailwind Merge 3.5.0 - Merging Tailwind CSS classes
- clsx 2.1.1 - Conditional CSS class utilities

**Icons:**
- Lucide React 1.7.0 - SVG icon library

**Data Visualization:**
- Recharts 2.15.4 - React charting library for financial analytics

**Testing:**
- None detected

**Build/Dev:**
- @vitejs/plugin-react 4.3.3 - React Fast Refresh support for Vite
- Vite Plugin PWA 0.20.5 - Progressive Web App support
- ESLint 9.13.0 - JavaScript linting
- @eslint/js 9.13.0 - ESLint JS config
- eslint-plugin-react 7.37.2 - React linting rules
- eslint-plugin-react-hooks 5.0.0 - React hooks linting
- eslint-plugin-react-refresh 0.4.14 - Fast Refresh linting
- globals 15.11.0 - Global variables for different environments

## Key Dependencies

**Critical:**
- @supabase/supabase-js 2.101.1 - Supabase SDK for database and API access. Core data persistence.

**Infrastructure:**
- Zustand 4.5.7 - Lightweight state management library for application state

## Configuration

**Environment:**
- Vite environment variables via `import.meta.env`
- Required variables configured in `.env` (not committed)
- Example configuration in `.env.example`:
  - `VITE_SUPABASE_URL` - Supabase project URL
  - `VITE_SUPABASE_ANON_KEY` - Supabase public anonymous key

**Build:**
- `vite.config.js` - Vite bundler configuration with React plugin, PWA plugin, and path alias (`@` → `./src`)
- `tailwind.config.js` - Tailwind CSS theme customization with CSS variables for colors
- `postcss.config.js` - PostCSS plugin configuration (Tailwind + Autoprefixer)
- `eslint.config.js` - ESLint configuration for JS/JSX files with React and hooks rules
- `jsconfig.json` - JavaScript path alias configuration

## Platform Requirements

**Development:**
- Node.js with npm
- Modern browser with ES2020+ support
- Git for version control

**Production:**
- Static hosting (SPA - Single Page Application)
- Suitable for platforms: Vercel, Netlify, GitHub Pages, AWS S3 + CloudFront, or any static web host
- PWA support for offline capability and installability
- HTTPS required for Supabase connectivity

## Package Scripts

```bash
npm run dev      # Start Vite development server (http://localhost:5173)
npm run build    # Build for production to dist/ directory
npm run lint     # Run ESLint on all files
npm run preview  # Preview production build locally
```

---

*Stack analysis: 2026-04-05*
