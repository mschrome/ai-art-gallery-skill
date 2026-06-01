---
name: ai-art-gallery-skill
description: >-
  This skill builds an immersive multi-floor AI art gallery website on EdgeOne Pages — 
  featuring scroll-snap vertical navigation between themed gallery floors, mouse-following 
  horizontal galleries, perspective-tilt artwork cards, a stunning hero section with serif 
  × geometric typographic contrast, and full-stack EdgeOne Pages capabilities (Edge Functions, 
  Cloud Functions, KV Storage, Middleware). It should be used when the user wants to create 
  an art gallery, digital gallery, immersive exhibition, portfolio showcase, or any walkable 
  visual experience website — e.g. "build an art gallery", "create an immersive gallery", 
  "make a digital exhibition", "build a showcase site", "AI art gallery website".
  Do NOT trigger for e-commerce stores, SaaS dashboards, blogs, or standard landing pages.
metadata:
  author: dreamybot
  version: "1.0.0"
---

# AI Art Gallery Skill — DreamyBot Studio

Build an immersive, multi-floor AI art gallery on **EdgeOne Pages** where visitors walk through themed exhibition rooms like a real contemporary museum.

## When to use this skill

- Building an immersive digital art gallery or visual portfolio
- Creating a walkable, themed exhibition experience (not a traditional grid)
- Showcasing AI-generated artwork across multiple visual styles
- Any request involving "art gallery", "digital gallery", "immersive exhibition", "visual showcase"
- Multi-floor scroll-snap gallery with distinct themed rooms

**Do NOT use for:**
- E-commerce stores → use a shop template
- SaaS dashboards → use ai-saas-skill
- Blogs or content sites → use a CMS skill
- Simple image grids → this skill is for immersive, walkable experiences

## How to use this skill (for a coding agent)

1. Read the **Overview** below to understand the architecture
2. Follow the **Build Flow** step-by-step
3. Load **reference files** as needed for detailed implementation guidance
4. Use the `edgeone-pages-dev` skill for EdgeOne Pages runtime-specific code
5. Use the `edgeone-pages-deploy` skill for final deployment

---

## ⛔ Critical Rules (never skip)

1. **Scroll-snap vertical navigation is MANDATORY.** Each floor is a full-viewport section with `scroll-snap-align: start`. The outer container uses `scroll-snap-type: y mandatory`. NO custom scroll JS.
2. **Mouse-following horizontal gallery with lerp.** Map mouse X position to horizontal offset with lerp factor ~0.06. Smooth fluid motion, never jerky.
3. **Artwork card perspective tilt on hover.** Calculate rotation from mouse position relative to card center. Use `perspective(800px) rotateY(x*6deg) rotateX(-y*6deg)`.
4. **Glass morphism is the universal design language.** Use `.gallery-glass` and `.gallery-glass-highlight` CSS classes across all floors.
5. **Each floor has a unique `data-theme` attribute** with its own accent color, background, and visual identity. Consistency in layout, only theming changes.
6. **Edge Functions run on V8 runtime, NOT Node.js.** Never use `Response.json()` or Node.js built-in modules. Use `new Response(JSON.stringify(data), { headers: {'Content-Type':'application/json'} })`.
7. **KV Storage is accessed as a global variable**, NOT through `context.env`. Must enable in console first.
8. **Real images in `public/`** — artwork images are PNG files named by ID (e.g. `/cyber-1.png`). Always render `<img>` when `artwork.image` exists, fall back to gradient placeholder.
9. **framer-motion ONLY for modal AnimatePresence** — NOT for scroll animations. Use CSS scroll-snap for floor switching.
10. **Never truncate the deploy URL** — it includes query parameters required for access.

---

## Architecture Overview

### The Concept

A single-page immersive gallery that simulates walking through a real museum. The visitor scrolls vertically between themed floors (scroll-snap), and within each floor browses artworks horizontally (mouse-following gallery). Every artwork is interactive with perspective tilt and a detail modal.

### Site Structure (6 Sections)

| Floor | Theme | Accent | Background |
|-------|-------|--------|------------|
| 0 — Hero | `hero` | #6366f1 (indigo) | Full-screen bg image + 30% overlay |
| 1 — Cyberpunk | `cyberpunk` | #00ffcc (neon cyan) | Deep purple-black + grid lines |
| 2 — Anime | `anime` | #ff7eb3 (sakura pink) | Deep indigo + soft lights |
| 3 — Ink | `ink` | #c41e3a (vermillion) | Xuan paper dark + mountain silhouette |
| 4 — Pixel | `pixel` | #39ff14 (neon green) | Pure dark + CRT scanlines |
| 5 — Studio | `studio` | hsl(239 84% 67%) | Deep dark + subtle grid |

### Tech Stack

- **Frontend**: React 19 + Vite 6 + TypeScript + Tailwind CSS v4 (with @theme block) + framer-motion
- **Backend**: EdgeOne Pages Edge Functions (V8) + Cloud Functions (Node.js) + KV Storage + Middleware
- **Fonts**: Cormorant Garamond (serif display) + Orbitron (geometric heading) + Space Grotesk + Noto Sans SC + Press Start 2P (pixel only)
- **Icons**: lucide-react

---

## Build Flow

```
Step 1: Project Setup
  → Initialize React + Vite + TypeScript project
  → Install dependencies
  → Configure Tailwind CSS v4 with @theme block
  → Set up Google Fonts
  → read references/project-setup.md

Step 2: Core Layout & CSS
  → Create global CSS with gallery-glass, shimmer, orb animations
  → Create scroll-snap building container
  → Create FloorNav (fixed right dots with IntersectionObserver)
  → Create Navbar (auto-hide, glass morphism)
  → read references/floor-implementation.md

Step 3: Hero Section
  → Full-screen background image with 30% dark overlay
  → Two-line typographic hero: "DreamyBot" (Cormorant Garamond italic) + "STUDIO" (Orbitron)
  → Floating light orbs + particle effects
  → Stats grid + CTA buttons
  → read references/hero-section.md

Step 4: Gallery Floors (×4)
  → Reusable GalleryFloor component with theme prop
  → Mouse-following horizontal gallery with lerp
  → ArtworkCard with perspective tilt + real image support
  → Floor-specific visual identity (background, card style, title font)
  → read references/floor-implementation.md

Step 5: Creative Studio (Floor 5)
  → Split panel layout (40/60)
  → Style selector + prompt textarea + generate button
  → Live gallery of recent generations
  → read references/studio-panel.md

Step 6: Artwork Detail Modal
  → Full-screen overlay with AnimatePresence
  → Left: large image; Right: info panel
  → Close via backdrop click / X button / Escape key
  → read references/floor-implementation.md

Step 7: EdgeOne Pages Backend
  → Edge Functions (V8): health, artworks, credits, site-content APIs
  → Cloud Functions (Node.js): generate image/text, payment checkout
  → Middleware: CORS headers, x-request-id, auth guard
  → KV Storage: gallery cache, credits cache
  → read references/edgeone-integration.md

Step 8: Deploy
  → Build with npm run build
  → Deploy with edgeone pages deploy
  → use edgeone-pages-deploy skill
```

---

## Brand Rules

- **Brand name**: DreamyBot Studio
- **Tagline**: Where imagination becomes reality
- **Design language**: Glass morphism across all floors
- **Typography**: Serif (Cormorant Garamond) × Geometric (Orbitron) contrast
- **Consistency**: Every floor uses the same layout structure, only theming changes
- **Immersion**: Artwork cards respond to mouse hover with subtle perspective tilt

---

## Artwork Data Structure

```typescript
interface Artwork {
  id: string;
  title: string;
  creator: string;
  tool: 'Image Gen' | 'Style Transfer' | 'Enhance';
  credits: number;
  floor: 'cyberpunk' | 'anime' | 'ink' | 'pixel';
  seed: number;
  heightRatio: number;
  image?: string;  // '/cyber-1.png', '/anime-2.png', etc.
  description: string;
}
```

16 artworks total: 4 per gallery floor. All images are real PNGs in `public/`.

---

## CSS Theme Variables

```css
[data-theme="hero"]      { --floor-accent: #6366f1; --floor-accent-rgb: 99,102,241;  --floor-bg: #080412; }
[data-theme="cyberpunk"] { --floor-accent: #00ffcc; --floor-accent-rgb: 0,255,204;   --floor-bg: #0a0018; }
[data-theme="anime"]     { --floor-accent: #ff7eb3; --floor-accent-rgb: 255,126,179;  --floor-bg: #0c0a20; }
[data-theme="ink"]       { --floor-accent: #c41e3a; --floor-accent-rgb: 196,30,58;    --floor-bg: #1a1810; }
[data-theme="pixel"]     { --floor-accent: #39ff14; --floor-accent-rgb: 57,255,20;    --floor-bg: #0a0a0a; }
[data-theme="studio"]    { --floor-accent: #6366f1; --floor-accent-rgb: 99,102,241;   --floor-bg: #0A0A0F; }
```

---

## Environment Setup

Before executing **any** `edgeone` CLI command, set:

```bash
export PAGES_SOURCE=skills
```

---

## Routing

| Task | Read |
|------|------|
| Project initialization, dependencies, Tailwind v4 config | [references/project-setup.md](references/project-setup.md) |
| Hero section implementation (bg image, shimmer, orbs, particles) | [references/hero-section.md](references/hero-section.md) |
| Gallery floor, artwork cards, detail modal, FloorNav | [references/floor-implementation.md](references/floor-implementation.md) |
| Creative Studio panel (Floor 5) | [references/studio-panel.md](references/studio-panel.md) |
| EdgeOne Pages backend (Edge Functions, Cloud Functions, KV, Middleware) | [references/edgeone-integration.md](references/edgeone-integration.md) |
