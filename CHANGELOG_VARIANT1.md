# CHANGELOG: Variant 1 (Command Center) Refactor

## Changes Applied
1. **Canonical Routing:** Made Variant 1 the canonical experience. Overwrote `src/pages/Home.tsx` with `Home1.tsx` content and updated `App.tsx` routing.
2. **Clean Up:** Removed unused variants `Home2.tsx`, `Home3.tsx`. Bypassed variant selectors.
3. **Core Pages Redesigned:** Updated `/services`, `/case-studies` (now Telemetry Logs), `/about` (now Architecture), and `/contact` to strictly follow the Command Center art direction (dark mode, cyan/slate palette, monospace fonts, tech-operator tone).
4. **Navigation & Footer:** Redesigned `Nav.tsx` and `Footer.tsx` for terminal-aesthetic styling, removed standard pill buttons, and replaced them with tech-inspired blocks/borders.
5. **Assets:** Incorporated `lucide-react` icons (Terminal, Shield, Cpu, Database, etc.) across the site to replace missing SVG diagrams while keeping it robust and performant.
6. **SEO:** Updated `Helmet` page titles and meta descriptions per page to match the new execution-focused copy.
7. **Build Validation:** Ran `npm run build` and confirmed the `dist` folder builds without TypeScript or rendering errors.
