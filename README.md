# ExecuServices marketing site (React + Tailwind + Vite)

Modern, dark-mode, tech-forward scaffold aligned with `/execuservices/KEEP.md`.

## Stack
- React + TypeScript
- Vite
- Tailwind CSS
- React Router
- `react-helmet-async` for basic per-page SEO tags

## Local dev

```bash
cd /home/michael/.openclaw/workspace/execuservices/app
npm install
npm run dev
```

## Build

```bash
npm run build
```

Build output goes to `dist/`.

## Deploy (static hosting on Apache / Plesk)

### Option A — Domain root (recommended)
1. Run `npm run build`
2. Upload the **contents** of `dist/` to your hosting document root (often `httpdocs/` in Plesk).
3. Ensure the generated build contains `.htaccess` for SPA routing:
   - This project includes `public/.htaccess`, which Vite copies into `dist/.htaccess` automatically.
4. If you use HTTPS (you should), enable it in Plesk.

### Option B — Subdirectory (e.g. `/execuservices/`)
If deploying to a subfolder, set Vite base path before building:
- In `vite.config.ts`, set `base: '/execuservices/'`
- Rebuild and deploy.

## Editing content
- Home: `src/pages/Home.tsx`
- Services: `src/pages/Services.tsx`
- Case Studies (placeholder): `src/pages/CaseStudies.tsx`
- About: `src/pages/About.tsx`
- Contact: `src/pages/Contact.tsx`

## Design tokens
- CSS variables: `src/styles/tokens.css`
- JS token map (optional usage): `src/theme/tokens.ts`

## Notes / next upgrades
- Add real case studies with measured outcomes (2–5)
- Wire a calendar link on Contact
- Add a light theme toggle (tokens are already structured)
- Add the “AI Reveal” interactive section (teaser exists on Home)
