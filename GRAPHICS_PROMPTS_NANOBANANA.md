# GRAPHICS_PROMPTS_NANOBANANA.md
# ExecuServices Command Center — Nano Banana Pro Image Generation Prompts

---

## 🎨 GLOBAL STYLE HEADER

Apply these parameters to EVERY prompt unless explicitly overridden.

### Color Palette
- **Primary Background:** Deep navy / near-black `#0A0D1A`
- **Surface / Card:** Rich dark slate `#111827` / `#1A2235`
- **Accent 1 — Electric Blue:** `#2563EB` → `#3B82F6` (primary CTAs, glows)
- **Accent 2 — Cyan-Teal:** `#06B6D4` (highlights, diagrams, data flows)
- **Accent 3 — Violet-Indigo:** `#7C3AED` → `#8B5CF6` (premium, AI, depth)
- **Accent 4 — Amber/Gold:** `#F59E0B` (metric callouts, emphasis sparingly)
- **Neutral Mids:** `#1E2D4A`, `#253352`, `#2E4070`
- **Text-tone (for shapes):** `#94A3B8` light slate, `#CBD5E1` near-white

### Lighting
- Rim lighting from top-right at 30° — cool blue/cyan
- Ambient fill from bottom-left — deep violet, soft
- Light bloom / volumetric glow on accent elements
- Subtle lens flare on focal points (optional, tasteful)
- High-contrast shadows, no flat lighting

### Geometry & Composition
- Clean, angular, geometric — sharp edges with occasional chamfer
- Isometric or 3/4-perspective for diagrams and dashboards
- Grid underlays and circuit-trace lines (subtle, low-opacity)
- Layered depth: foreground object → midground glow → background grid/grid dots
- Golden ratio or rule-of-thirds composition preferred
- Minimal negative space with intentional breathing room

### Texture & Noise
- Micro-grain noise overlay at 5–8% opacity for tactile realism
- Subtle halftone dot patterns in backgrounds (very low opacity)
- Circuit-board micro-traces in dark areas
- Glass/frosted panel effects on surface cards
- No harsh gradients — use multi-stop smooth transitions

### ❌ DO NOT (Global Rules)
- **NO text, labels, letters, numbers, or words in any image**
- No photorealistic human faces
- No stock-photo clichés (handshakes, laptops on desks)
- No white backgrounds unless explicitly specified
- No flat/cartoon icon styles (unless icon set prompts specify)
- No lens distortion or fisheye effects
- No watermarks or artifacts

### Output Formats
- **Hero images:** WebP + PNG fallback
- **Solution cards:** WebP + PNG fallback
- **Icons:** SVG (if supported) or PNG with transparent background
- **Textures:** WebP, tileable when noted
- **Case study cards:** WebP + PNG fallback

---

## 📁 PROMPT GROUPS

---

## GROUP 1: HERO — Homepage / Above the Fold

### PROMPT 01 — Main Hero Background
**File:** `hero-main-bg.webp`
**Size:** `1600×900px`
**Background:** Solid `#0A0D1A`

> Cinematic wide-angle scene: a vast dark command center interior viewed from slightly above, rows of sleek dark panels with electric-blue and cyan bioluminescent circuit traces running along the floors and walls. A central hub radiates soft blue light outward like a data nexus. Deep violet atmospheric haze. Grid of faint dots stretching to vanishing point. Volumetric light beams from ceiling panels. Foreground has angular geometric platform fragments. Hyper-detailed, photorealistic dark sci-fi aesthetic, dramatic depth of field. No text, no people.

---

### PROMPT 02 — Hero Floating UI Element (Dashboard Preview Mockup Shape)
**File:** `hero-dashboard-shape.png`
**Size:** `1200×700px`
**Background:** Transparent

> Floating dark glass panel at 15° tilt, isometric perspective. Glowing electric-blue data grids and chart lines on the panel surface — abstracted, no labels. Cyan accent borders with corner-clip geometric style. Subtle frosted-glass sheen. Inner glow from data activity. Outer drop shadow in deep violet. Micro-grain texture. Isolated on transparent background. No text.

---

### PROMPT 03 — Hero Particle / Network Overlay
**File:** `hero-particle-network.png`
**Size:** `1600×900px`
**Background:** Transparent (overlay layer)

> Abstract particle network: hundreds of glowing nodes connected by thin electric-blue and cyan lines forming an organic mesh. Nodes pulse with soft bloom. Color gradient across the mesh: deep violet on left, electric blue center, cyan-teal on right. Depth variation — some nodes near, others far, with opacity falloff. Isolated on transparent background. No text.

---

### PROMPT 04 — Hero Accent Orb / Glow Element
**File:** `hero-glow-orb.png`
**Size:** `800×800px`
**Background:** Transparent

> A luminous sphere of compressed data energy — layered glowing rings in electric blue and violet orbiting a bright cyan core. Plasma tendrils extending outward. Deep space dark background blending to transparent at edges. High contrast, ultra-detailed surface texture showing grid lines and circuit maps. No text.

---

## GROUP 2: SOLUTION THUMBNAILS — Service Cards Grid

> These cards appear in a 3-column grid on the Solutions page. Each represents a service category.

### PROMPT 05 — Solution Card: Automation
**File:** `solution-automation.webp`
**Size:** `1200×1200px`
**Background:** Solid `#111827`

> Abstract mechanical automation concept: interconnected angular cogs and gears made of dark metal with glowing cyan edge-lighting. Conveyor-style flow lines in electric blue moving through the composition from left to right. Geometric circuit elements in corners. Strong rim lighting. Depth of field blur on background gears. No text, no faces.

---

### PROMPT 06 — Solution Card: AI Strategy
**File:** `solution-ai-strategy.webp`
**Size:** `1200×1200px`
**Background:** Solid `#111827`

> Abstract AI neural network rendered in deep violet and electric blue: large geometric brain silhouette formed by thousands of connected nodes and glowing synaptic pathways. Branching tree-of-thought structures visible within. Central node pulsing amber-gold. Dark background with faint grid. No text, no faces.

---

### PROMPT 07 — Solution Card: Business Intelligence / Analytics
**File:** `solution-analytics.webp`
**Size:** `1200×1200px`
**Background:** Solid `#111827`

> Abstract data visualization composition: 3D bar charts, rising line graphs, radial data wheels — all glowing in cyan and electric blue, floating in dark space. Isometric perspective. Data streams flowing between chart elements. Amber accent dots mark peak data points. No labels, no text, no numbers.

---

### PROMPT 08 — Solution Card: Operations / Workflows
**File:** `solution-operations.webp`
**Size:** `1200×1200px`
**Background:** Solid `#111827`

> Abstract workflow pipeline: series of hexagonal process nodes connected by glowing conduit lines. Flow direction left to right. Each node pulses with inner cyan light. Branching paths and merge points visible. Dark industrial aesthetic with metal surface texture. Blue-violet gradient atmosphere. No text.

---

### PROMPT 09 — Solution Card: Client Experience / CRM
**File:** `solution-crm.webp`
**Size:** `1200×1200px`
**Background:** Solid `#111827`

> Abstract relationship network: central hexagonal hub with radiating connection lines to surrounding nodes of varying sizes. Warm electric-blue glow from hub, cyan from nodes. Thin orbit rings around central hub. Background features subtle concentric circle grid. Elegant, minimal. No text, no faces.

---

### PROMPT 10 — Solution Card: Executive Reporting
**File:** `solution-reporting.webp`
**Size:** `1200×1200px`
**Background:** Solid `#111827`

> Abstract document/report aesthetic reimagined as a dark glowing artifact: layered floating rectangular panels at slight angles, each with abstract blue-line data tracings visible through glass. Amber corner highlights. Depth-of-field layering. Circuit traces along edges. No text, no readable content.

---

### PROMPT 11 — Solution Card: Integrations / Connections
**File:** `solution-integrations.webp`
**Size:** `1200×1200px`
**Background:** Solid `#111827`

> Abstract API/integration concept: multiple distinct geometric cubes and polyhedra connected by glowing data cables/conduits of varying colors (blue, cyan, violet). Central routing hub visible. Digital energy pulses traveling along cables. Dark background with faint dot grid. No text, no logos.

---

### PROMPT 12 — Solution Card: Security / Compliance
**File:** `solution-security.webp`
**Size:** `1200×1200px`
**Background:** Solid `#111827`

> Abstract shield/vault concept: angular geometric shield form with layered hexagonal armor plating, glowing electric-blue edge lines, violet inner light. Surrounding the shield: orbiting lock mechanisms and data encryption spirals in cyan. Dramatic top-down rim lighting. Dark background. No text, no symbols.

---

## GROUP 3: PROCESS / DIAGRAM ILLUSTRATIONS

### PROMPT 13 — How It Works: 3-Step Process Flow
**File:** `diagram-process-flow.webp`
**Size:** `1600×600px`
**Background:** Transparent

> Three large glowing geometric nodes (left to right) connected by flowing energy conduits — each node is a distinct shape: octagon, hexagon, diamond. Node 1 pulses blue, Node 2 pulses cyan-teal, Node 3 pulses violet. Conduits show particle flow from left to right. Isometric 3/4 view. Floating in space. No text, no numbers.

---

### PROMPT 14 — Data Flow Architecture Diagram
**File:** `diagram-data-flow.webp`
**Size:** `1600×900px`
**Background:** Solid `#0A0D1A`

> Top-down isometric map of a data architecture: modular rectangular blocks arranged in rows, connected by glowing pipelines of cyan and blue. Data packets visualized as bright moving dots. Central processing block emits the strongest glow. Outer blocks are darker, fading to the edge. Grid floor visible below. No text, no labels.

---

### PROMPT 15 — ROI / Growth Trajectory Visual
**File:** `diagram-growth.webp`
**Size:** `1200×800px`
**Background:** Transparent

> Abstract upward trajectory composition: bold geometric arrow form ascending from lower-left to upper-right, made of stacked angular layers in dark slate with glowing electric-blue edge lines. Behind it, abstract bar elements rise in progression. Amber glow at the peak/apex. Subtle particle trail following the trajectory. No text.

---

### PROMPT 16 — Command Center Dashboard Mockup (Abstract)
**File:** `diagram-command-center.webp`
**Size:** `1600×900px`
**Background:** Solid `#111827`

> Dark command center dashboard in isometric perspective: three large monitor-style panels side-by-side showing abstract glowing data visualizations (no readable content). Central panel is largest with a radial data hub. Side panels show vertical bar charts and line graphs in blue and cyan. Desk surface in dark metal. Ambient violet atmosphere. No text, no labels.

---

## GROUP 4: ICON SET — Service & Feature Icons

> All icons: transparent background, isolated, centered in frame.

### PROMPT 17 — Icon: Automation (Gear/Flow)
**File:** `icon-automation.png`
**Size:** `256×256px`
**Background:** Transparent

> Minimalist 3D icon: single bold gear/cog in dark metal with electric-blue glowing trim. Smooth, clean geometry. Centered. Small flow arrow integrated. Isometric angle. No text.

---

### PROMPT 18 — Icon: AI Brain
**File:** `icon-ai.png`
**Size:** `256×256px`
**Background:** Transparent

> Minimalist 3D icon: stylized neural network sphere — smooth dark surface with glowing cyan node points and connecting lines across its surface. Floating slight shadow. Centered. No text.

---

### PROMPT 19 — Icon: Analytics / Chart
**File:** `icon-analytics.png`
**Size:** `256×256px`
**Background:** Transparent

> Minimalist 3D icon: ascending bar chart in dark slate material with glowing blue fill levels. Isometric angle. Amber accent on tallest bar peak. Centered. No text.

---

### PROMPT 20 — Icon: Security / Shield
**File:** `icon-security.png`
**Size:** `256×256px`
**Background:** Transparent

> Minimalist 3D icon: angular geometric shield, dark metal with glowing cyan edge-light trim. Inner surface has subtle hex-pattern texture. Centered. No text.

---

### PROMPT 21 — Icon: Integrations / Nodes
**File:** `icon-integrations.png`
**Size:** `256×256px`
**Background:** Transparent

> Minimalist 3D icon: three interconnected spheres/nodes forming a triangle arrangement, connected by glowing conduit lines in blue. Each node has a subtle unique inner color. Centered. No text.

---

### PROMPT 22 — Icon: Reporting / Document
**File:** `icon-reporting.png`
**Size:** `256×256px`
**Background:** Transparent

> Minimalist 3D icon: floating layered rectangular panels at slight stagger, dark glass material with electric-blue edge glow. Angular corner clips. Centered. No text.

---

### PROMPT 23 — Icon: Speed / Performance
**File:** `icon-performance.png`
**Size:** `256×256px`
**Background:** Transparent

> Minimalist 3D icon: angular lightning bolt or speed chevron form, dark metallic with electric-blue glowing core. Particle trail behind it. Centered. No text.

---

### PROMPT 24 — Icon: Support / Operations
**File:** `icon-operations.png`
**Size:** `256×256px`
**Background:** Transparent

> Minimalist 3D icon: hexagonal hub with three radiating arm-nodes, all interconnected by glowing lines in cyan. Dark geometric surface. Centered. No text.

---

## GROUP 5: BACKGROUND TEXTURES

### PROMPT 25 — Section Background: Dark Grid Noise
**File:** `texture-grid-noise.webp`
**Size:** `1920×1080px` (tileable)
**Background:** Solid `#0A0D1A`

> Seamlessly tileable dark background texture: ultra-fine dot grid pattern in very dark navy, micro-grain noise overlay, faint diagonal circuit-trace lines barely visible. Extremely subtle — meant as a surface layer beneath content. Very dark, near-black. No text, no strong shapes.

---

### PROMPT 26 — Section Background: Glowing Circuit Surface
**File:** `texture-circuit-glow.webp`
**Size:** `1920×1080px`
**Background:** Solid `#111827`

> Stylized circuit board surface viewed top-down: thin glowing electric-blue traces forming orthogonal path patterns across a dark PCB-like surface. Small square node pads at intersections. Occasional faint cyan glow pools. Very atmospheric, low-saturation. Not busy — elegant. No text.

---

### PROMPT 27 — Section Divider / Gradient Stripe
**File:** `texture-divider-gradient.png`
**Size:** `1920×120px`
**Background:** Transparent

> Horizontal gradient stripe: on transparent background, a smooth horizontal band transitioning from deep violet on left, through electric blue in center, to cyan-teal on right. Slight luminous glow centered. Soft feathered edges top and bottom. No text.

---

### PROMPT 28 — Ambient Glow Texture (Hero Underlay)
**File:** `texture-ambient-glow.webp`
**Size:** `1600×900px`
**Background:** Transparent

> Radial ambient glow burst: centered soft light emanating outward from center — deep electric blue core bleeding into cyan mid-ring, fading to transparent at edges. Painted light, no hard edges. Intended as a hero overlay layer. No text, no shapes.

---

## GROUP 6: CASE STUDY / SOCIAL PROOF CARDS

### PROMPT 29 — Case Study Card Background: Healthcare
**File:** `case-healthcare.webp`
**Size:** `800×500px`
**Background:** Solid `#111827`

> Dark abstract medical-tech backdrop: flowing blue data streams over a dark surface, subtle EKG-pulse waveforms in cyan, hexagonal cell-like grid in background. Clean angular card composition. Violet atmospheric depth. No text, no faces, no medical symbols.

---

### PROMPT 30 — Case Study Card Background: Finance
**File:** `case-finance.webp`
**Size:** `800×500px`
**Background:** Solid `#111827`

> Dark abstract financial-tech backdrop: bold ascending line graph in electric blue on dark surface, subtle bar chart elements below, amber accent dots at data peaks, flowing data streams in cyan. Circuit trace borders. No text, no numbers, no currency symbols.

---

### PROMPT 31 — Case Study Card Background: Legal / Professional Services
**File:** `case-legal.webp`
**Size:** `800×500px`
**Background:** Solid `#111827`

> Dark abstract precision/structure backdrop: architectural grid of dark layered planes, geometric sharp edges, deep blue-violet gradient atmosphere. Subtle document-layer shapes in background (unreadable). Amber edge accents. Clean, authoritative. No text, no faces.

---

### PROMPT 32 — Case Study Card Background: Real Estate
**File:** `case-realestate.webp`
**Size:** `800×500px`
**Background:** Solid `#111827`

> Dark abstract architectural blueprint aesthetic: isometric wireframe building blocks on a dark surface, glowing electric-blue edge lines, cyan data overlay grid. Atmospheric violet haze behind structures. No text, no realistic imagery.

---

### PROMPT 33 — Testimonial / Social Proof Background Stripe
**File:** `case-testimonial-bg.webp`
**Size:** `1600×400px`
**Background:** Solid `#0D1526`

> Wide panoramic dark background for a testimonial section: subtle gradient from deep navy center to near-black edges. Faint horizontal scan lines. Micro-noise texture. Gentle electric-blue glow emanating from center-bottom. Clean, not busy. No text, no shapes.

---

## GROUP 7: CALL-TO-ACTION / FEATURE HIGHLIGHT VISUALS

### PROMPT 34 — CTA Section Background (Dark with Light Burst)
**File:** `cta-section-bg.webp`
**Size:** `1600×600px`
**Background:** Solid `#0A0D1A`

> Dramatic wide dark background: large radial burst of electric blue and cyan light from lower-center of frame, like a data explosion viewed from above. Angular geometric shards in the burst zone. Deep violet at edges. Volumetric ray effect. High contrast. No text.

---

### PROMPT 35 — Feature Highlight: Speed / Efficiency Visual
**File:** `feature-speed.webp`
**Size:** `800×600px`
**Background:** Transparent

> Abstract speed concept: multiple parallel horizontal streaks of electric blue and cyan light across frame, like high-velocity data streams. Motion blur on streaks. Centered bright focal point where streams originate. Fades to transparent at top and bottom edges. No text.

---

### PROMPT 36 — Feature Highlight: Scale / Growth Visual
**File:** `feature-scale.webp`
**Size:** `800×600px`
**Background:** Transparent

> Abstract scale concept: concentric expanding rings or waves emanating from a central glowing point in electric blue, growing larger toward edges with violet tint. Isometric grid visible through the rings. Each ring faintly more transparent. Centered. No text.

---

### PROMPT 37 — Feature Highlight: Precision / Control Visual
**File:** `feature-precision.webp`
**Size:** `800×600px`
**Background:** Transparent

> Abstract precision concept: single sharp crosshair/targeting reticle in cyan — geometric, angular, not rounded — overlaid on a grid of faint dots. Fine scan-lines sweeping across frame. Central focal point has amber glow. Very minimal, high impact. No text.

---

## 📋 PRODUCTION NOTES

### Naming Conventions
- All files use **kebab-case**: `hero-main-bg.webp`, `solution-automation.webp`
- Group by folder: `/assets/hero/`, `/assets/solutions/`, `/assets/icons/`, `/assets/textures/`, `/assets/cases/`, `/assets/features/`

### Suggested Folder Structure
```
/assets/
  hero/
    hero-main-bg.webp
    hero-dashboard-shape.png
    hero-particle-network.png
    hero-glow-orb.png
  solutions/
    solution-automation.webp
    solution-ai-strategy.webp
    solution-analytics.webp
    solution-operations.webp
    solution-crm.webp
    solution-reporting.webp
    solution-integrations.webp
    solution-security.webp
  diagrams/
    diagram-process-flow.webp
    diagram-data-flow.webp
    diagram-growth.webp
    diagram-command-center.webp
  icons/
    icon-automation.png
    icon-ai.png
    icon-analytics.png
    icon-security.png
    icon-integrations.png
    icon-reporting.png
    icon-performance.png
    icon-operations.png
  textures/
    texture-grid-noise.webp
    texture-circuit-glow.webp
    texture-divider-gradient.png
    texture-ambient-glow.webp
  cases/
    case-healthcare.webp
    case-finance.webp
    case-legal.webp
    case-realestate.webp
    case-testimonial-bg.webp
  features/
    cta-section-bg.webp
    feature-speed.webp
    feature-scale.webp
    feature-precision.webp
```

### Priority Order for Generation
1. **P0 (Launch blockers):** Prompts 01, 02, 05-12 (hero + all solution cards)
2. **P1 (High impact):** Prompts 13-16, 25-26 (diagrams + textures)
3. **P2 (Icons):** Prompts 17-24 (can use placeholder SVGs temporarily)
4. **P3 (Polish):** Prompts 03, 04, 29-37 (overlays, cases, CTAs)

### Quality Settings (Nano Banana Pro)
- **CFG Scale:** 7.5–9.0 (respect prompt, controlled creativity)
- **Steps:** 50+ for heroes, 35+ for cards, 30 for icons
- **Sampler:** DPM++ 2M Karras or similar high-quality sampler
- **Upscaling:** 2x upscale heroes post-generation for crisp export
- **Seed:** Log seeds for all approved outputs (for consistency in future variants)

---

*Generated for ExecuServices Command Center — v1.0 — 2026-02-28*
