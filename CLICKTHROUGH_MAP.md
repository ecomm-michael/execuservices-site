# ExecuServices — Clickthrough Map

> **Purpose:** Ensure every clickable teaser has a valid destination. Identify gaps and propose additions.
> **Generated:** 2026-02-28
> **Router:** React Router v6 (SPA, client-side routing)

---

## Site Graph

```mermaid
graph TD
    HOME[/ — Home]
    SERVICES[/services — Services]
    SOLUTIONS[/solutions — Solutions Hub]
    SD1[/solutions/executive-inbox-zero]
    SD2[/solutions/decision-ready-reporting]
    SD3[/solutions/ai-executive-assistant]
    SD4[/solutions/ops-runbook-automation]
    SD5[/solutions/client-communication-engine]
    SD6[/solutions/hiring-and-onboarding-system]
    SD7[/solutions/vendor-and-contract-command]
    CASESTUDIES[/case-studies — Logs & Telemetry]
    ABOUT[/about — Architecture/About]
    CONTACT[/contact — Initiate Deployment]

    HOME -->|"Hero CTA: Calculate Your Lost Hours"| CONTACT
    HOME -->|"Core Services cards x3"| SERVICES
    HOME -->|"View The Full Hub"| SOLUTIONS
    HOME -->|"Solution teasers x6"| SD1
    HOME -->|""| SD2
    HOME -->|""| SD3
    HOME -->|""| SD4
    HOME -->|""| SD5
    HOME -->|""| SD6
    HOME -->|"Telemetry: Read Telemetry"| CASESTUDIES
    HOME -->|"Final CTA: Map Your Opportunity"| CONTACT

    NAV[Nav — sticky global]
    NAV -->|"// Solutions"| SOLUTIONS
    NAV -->|"// Services"| SERVICES
    NAV -->|"// Logs"| CASESTUDIES
    NAV -->|"// Architecture"| ABOUT
    NAV -->|"Deploy button"| CONTACT

    FOOTER[Footer — global]
    FOOTER -->|"Logo"| HOME
    FOOTER -->|"Services"| SERVICES
    FOOTER -->|"Telemetry_Logs"| CASESTUDIES
    FOOTER -->|"Architecture"| ABOUT
    FOOTER -->|"Contact_Init"| CONTACT
    FOOTER -->|"Open Channel"| CONTACT

    SOLUTIONS -->|"Solution cards (all 7)"| SD1
    SOLUTIONS -->|""| SD2
    SOLUTIONS -->|""| SD3
    SOLUTIONS -->|""| SD4
    SOLUTIONS -->|""| SD5
    SOLUTIONS -->|""| SD6
    SOLUTIONS -->|""| SD7

    CASESTUDIES -->|"View related solution (per study)"| SD1
    CASESTUDIES -->|""| SD2
    CASESTUDIES -->|""| SD5
    CASESTUDIES -->|""| SD4
    CASESTUDIES -->|""| SD7
    CASESTUDIES -->|"Placeholder CTA: Initiate Build"| CONTACT

    SERVICES -->|"CTA: Initiate Deployment"| CONTACT

    ABOUT -->|"CTA: Initiate Contact"| CONTACT

    SD1 -->|"CTA: Book an Inbox Audit"| CONTACT
    SD2 -->|"CTA: Map My Data Landscape"| CONTACT
    SD3 -->|"CTA: Get a Free Hour Back Today"| CONTACT
    SD4 -->|"CTA: Audit My Top Processes"| CONTACT
    SD5 -->|"CTA: Assess My Client Retention Risk"| CONTACT
    SD6 -->|"CTA: Fix My Hiring Process"| CONTACT
    SD7 -->|"CTA: Audit My Vendor Spend"| CONTACT
```

---

## Registered Routes

| Route | Component | Exists? |
|-------|-----------|---------|
| `/` | `Home` | ✅ |
| `/services` | `Services` | ✅ |
| `/solutions` | `SolutionsHub` | ✅ |
| `/solutions/:slug` | `SolutionDetail` | ✅ |
| `/case-studies` | `CaseStudies` | ✅ |
| `/about` | `About` | ✅ |
| `/contact` | `Contact` | ✅ |
| `*` | `Navigate to /` | ✅ (catch-all redirect) |

---

## Solution Slugs — Content vs Routes

All slugs come from `content/solutions.json` → consumed by `src/content/solutions.ts`.

| Slug | JSON Entry | SolutionDetail resolves? |
|------|-----------|--------------------------|
| `executive-inbox-zero` | ✅ | ✅ |
| `decision-ready-reporting` | ✅ | ✅ |
| `ai-executive-assistant` | ✅ | ✅ |
| `ops-runbook-automation` | ✅ | ✅ |
| `client-communication-engine` | ✅ | ✅ |
| `hiring-and-onboarding-system` | ✅ | ✅ |
| `vendor-and-contract-command` | ✅ | ✅ |

> `SolutionDetail` calls `getSolutionBySlug(slug)` and redirects to `/solutions` if not found — safe fallback in place.

---

## Case Study → Solution Cross-Links

Each case study carries a `solution_slug` field that links to a detail page.

| Case Study Slug | solution_slug | Destination Exists? |
|----------------|---------------|---------------------|
| `professional-services-inbox` | `executive-inbox-zero` | ✅ |
| `retail-ops-reporting` | `decision-ready-reporting` | ✅ |
| `services-firm-client-retention` | `client-communication-engine` | ✅ |
| `franchise-ops-runbooks` | `ops-runbook-automation` | ✅ |
| `software-vendor-audit` | `vendor-and-contract-command` | ✅ |

---

## Page-by-Page Outbound Link Audit

### `/` — Home

| Link Text / CTA | Destination | Exists? | Notes |
|----------------|-------------|---------|-------|
| Logo click | `/` | ✅ | Via Nav |
| "Calculate Your Lost Hours" (Hero CTA) | `/contact` | ✅ | |
| "Explore Capability" × 3 (Core Services cards) | `/services` | ✅ | All 3 point to `/services` |
| "View The Full Hub" | `/solutions` | ✅ | |
| Solution teaser: Executive Inbox Zero | `/solutions/executive-inbox-zero` | ✅ | |
| Solution teaser: Decision-Ready Reporting | `/solutions/decision-ready-reporting` | ✅ | |
| Solution teaser: AI Executive Assistant | `/solutions/ai-executive-assistant` | ✅ | |
| Solution teaser: Ops Runbook Automation | `/solutions/ops-runbook-automation` | ✅ | |
| Solution teaser: Client Communication Engine | `/solutions/client-communication-engine` | ✅ | |
| Solution teaser: Hiring & Onboarding System | `/solutions/hiring-and-onboarding-system` | ✅ | |
| "Read Telemetry" (Proof section) | `/case-studies` | ✅ | |
| "Map Your Opportunity" (Final CTA) | `/contact` | ✅ | |

**Home gap:** The Home solutions teaser grid shows only 6 of 7 solutions. `vendor-and-contract-command` is **not linked** from the home page preview section.

---

### `/services` — Services

| Link Text / CTA | Destination | Exists? | Notes |
|----------------|-------------|---------|-------|
| "Initiate Deployment" (footer CTA) | `/contact` | ✅ | |

**No service card links to individual solution pages.** Each service (Custom Automation, Generative AI Workflows, etc.) is informational only — no outbound links to `/solutions/:slug`. This is a missed conversion path.

---

### `/solutions` — Solutions Hub

| Link Text / CTA | Destination | Exists? | Notes |
|----------------|-------------|---------|-------|
| Solution card × 7 | `/solutions/:slug` × 7 | ✅ | All 7 solution slugs valid |

**No link back to `/services`** for users who want higher-level capability context.

---

### `/solutions/:slug` — Solution Detail

| Link Text / CTA | Destination | Exists? | Notes |
|----------------|-------------|---------|-------|
| Primary CTA button (sidebar) | `/contact` (implicit via `action: "schedule"`) | ⚠️ | Button uses `<button>` not `<Link>`. `primary_cta.action` is `"schedule"` — **no routing implemented**. Currently a dead button. |
| Invalid slug | `/solutions` redirect | ✅ | Safe fallback |

**Critical gap:** The sidebar "Ready to Deploy?" CTA is a `<button>` with no `onClick` handler. It renders visually but does nothing. Needs to route to `/contact` or open a booking modal.

---

### `/case-studies` — Logs & Telemetry

| Link Text / CTA | Destination | Exists? | Notes |
|----------------|-------------|---------|-------|
| "View related solution" × 5 | `/solutions/:slug` (from `solution_slug`) | ✅ | All 5 slugs valid |
| "Initiate Build" (placeholder card) | `/contact` | ✅ | |

**No case study has its own detail page.** All studies are cards on the listing page. The case studies data includes `slug` fields but there is no `/case-studies/:slug` route or `CaseStudyDetail` component.

---

### `/about` — Architecture

| Link Text / CTA | Destination | Exists? | Notes |
|----------------|-------------|---------|-------|
| "Initiate Contact >>" (manifesto CTA) | `/contact` | ✅ | |

No other outbound links. Page is informational.

---

### `/contact` — Initiate Deployment

| Link Text / CTA | Destination | Exists? | Notes |
|----------------|-------------|---------|-------|
| "Initialize Booking" | `#` (anchor) | ⚠️ | **Placeholder `href="#"` — no booking integration.** Dead link. |
| `hello@execuservices.com` | `mailto:hello@execuservices.com` | ✅ | External, valid format |

---

### Nav (global)

| Link | Destination | Exists? |
|------|-------------|---------|
| Logo | `/` | ✅ |
| `// Solutions` | `/solutions` | ✅ |
| `// Services` | `/services` | ✅ |
| `// Logs` | `/case-studies` | ✅ |
| `// Architecture` | `/about` | ✅ |
| `Deploy` button | `/contact` | ✅ |

---

### Footer (global)

| Link | Destination | Exists? |
|------|-------------|---------|
| Logo | `/` | ✅ |
| Services | `/services` | ✅ |
| Telemetry_Logs | `/case-studies` | ✅ |
| Architecture | `/about` | ✅ |
| Contact_Init | `/contact` | ✅ |
| "Open Channel" | `/contact` | ✅ |

**Footer gap:** No link to `/solutions` in the Explore Directory list. The Solutions Hub is a primary nav item but absent from the footer directory.

---

## Gap Summary

### 🔴 Critical — Broken Interactions

| # | Gap | Location | Impact |
|---|-----|----------|--------|
| 1 | **SolutionDetail primary CTA is a dead `<button>`** — no `onClick`, no routing | `/solutions/:slug` → sidebar | High conversion loss; main purchase intent CTA does nothing |
| 2 | **Contact booking link is `href="#"`** — placeholder, non-functional | `/contact` → "Initialize Booking" | Users can't book; main lead capture path broken |

### 🟡 Missing Pages / Routes

| # | Gap | Proposed Addition |
|---|-----|--------------------|
| 3 | **No `/case-studies/:slug` route** — case studies have slugs but no detail pages | Add `CaseStudyDetail` component + route. Each study has rich data (`what_changed`, `outcome`, `key_lesson`, `disclaimer`) sufficient for a full page |
| 4 | **No `/solutions` → `/services` cross-link** | Add a footer note or sidebar link on SolutionDetail pointing to `/services` for capability overview |
| 5 | **No `/case-studies/:slug` detail links on case study cards** | Once detail pages exist, convert case study cards to `<Link>` components |

### 🟠 Incomplete Coverage

| # | Gap | Location | Proposed Fix |
|---|-----|----------|--------------|
| 6 | **`vendor-and-contract-command` not shown on Home** | Home → Solutions Preview (shows 6/7) | Add 7th teaser card or replace one |
| 7 | **Services page has no solution cross-links** | `/services` | Each service card could link to the most relevant solution (e.g., "Generative AI Workflows" → `/solutions/ai-executive-assistant`) |
| 8 | **Footer missing `/solutions` link** | Footer "Explore Directory" | Add `Solutions_Hub` link |
| 9 | **SolutionDetail `secondary_cta` not rendered** | `/solutions/:slug` | Each solution has `secondary_cta` (e.g., "View Sample Dashboard", "See a Sample Runbook") — not implemented in UI |

---

## Proposed Additions

### A. `CaseStudyDetail` page — `/case-studies/:slug`

**Route:** `/case-studies/:slug`
**Component:** `src/pages/CaseStudies/CaseStudyDetail.tsx`
**Data source:** `src/content/caseStudies.ts` → `getCaseStudyBySlug(slug)`
**Required fields (all present in JSON):**
- `title`, `industry`, `size`, `challenge`
- `what_changed[]`, `outcome`, `timeline`, `key_lesson`
- `solution_slug` → links to `/solutions/:slug`
- `composite` flag + `disclaimer`

**Cross-links:**
- CaseStudy → Solution: `Link to={/solutions/${cs.solution_slug}}`
- CaseStudy listing cards → CaseStudy detail: `Link to={/case-studies/${cs.slug}}`

---

### B. SolutionDetail CTA Fix

Replace the dead `<button>` in `SolutionDetail.tsx` sidebar with:
```tsx
import { Link } from 'react-router-dom'

// Replace:
<button className="...">
  {solution.primary_cta.label} <ArrowRight />
</button>

// With:
<Link to="/contact" className="...">
  {solution.primary_cta.label} <ArrowRight />
</Link>
```

---

### C. Contact Booking Integration

Replace `href="#"` in `Contact.tsx` with a real booking URL or a modal trigger:
```tsx
// Option 1: External Calendly/Cal.com link
<a href="https://cal.com/execuservices/discovery" target="_blank" rel="noopener noreferrer">
  Initialize Booking
</a>

// Option 2: Route to /contact with a `?booking=true` param that auto-scrolls
<Link to="/contact?action=book">Initialize Booking</Link>
```

---

### D. Footer + Services Cross-Links

**Footer:** Add to "Explore Directory":
```tsx
<li>
  <Link to="/solutions">Solutions_Hub</Link>
</li>
```

**Services page:** Map services to solutions:
| Service | Suggested Solution Link |
|---------|------------------------|
| Custom Automation | `/solutions/ops-runbook-automation` |
| Generative AI Workflows | `/solutions/ai-executive-assistant` |
| Process Optimization | `/solutions/decision-ready-reporting` |
| Secure Operations | `/solutions/vendor-and-contract-command` |

---

## Validated Route Coverage (Final State)

```
✅ /                          → Home (all links valid)
✅ /services                  → Services (links valid; cross-links missing)
✅ /solutions                 → SolutionsHub (all 7 slugs valid)
✅ /solutions/:slug           → SolutionDetail (CTA button broken — fix needed)
✅ /case-studies              → CaseStudies (cards valid; no detail pages yet)
❌ /case-studies/:slug        → MISSING — propose CaseStudyDetail
✅ /about                     → About (links valid)
⚠️  /contact                  → Contact (email valid; booking href="#" is dead)
✅ *                          → Navigate to / (catch-all in place)
```
