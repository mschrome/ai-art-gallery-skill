# ai-art-gallery-skill

An [EdgeOne Pages Skill](https://github.com/TencentEdgeOne/edgeone-pages-skills) that builds an **immersive multi-floor AI art gallery** — walkable themed exhibition rooms with scroll-snap navigation, mouse-following galleries, perspective-tilt artwork cards, and full-stack EdgeOne Pages capabilities.

## What It Builds

DreamyBot Studio — a single-page immersive gallery where visitors stroll through 5 themed floors:

| Floor | Theme | Visual Identity |
|-------|-------|-----------------|
| Hero | Indigo | Full-screen bg image + shimmer serif title + floating orbs |
| Cyberpunk | Neon Cyan | Grid lines + neon glows + CRT aesthetic |
| Anime | Sakura Pink | Soft lights + rounded cards + dreamy atmosphere |
| Ink | Vermillion Red | Xuan paper + mountain silhouettes + seal stamps |
| Pixel | Neon Green | Scanlines + pixel grid + 8-bit aesthetic |
| Studio | DreamyBot Purple | Split panel with generation controls |

## Key Features

- **Scroll-snap vertical navigation** between gallery floors
- **Mouse-following horizontal gallery** with lerp interpolation
- **Perspective-tilt artwork cards** on hover
- **Cormorant Garamond × Orbitron** serif/geometric typographic contrast
- **Glass morphism** design language across all floors
- **Edge Functions** (V8) + **Cloud Functions** (Node.js) + **KV Storage** + **Middleware**
- **Real image support** with gradient placeholder fallback

## Tech Stack

React 19 + Vite 6 + TypeScript + Tailwind CSS v4 + framer-motion + EdgeOne Pages

## Installation

This skill is designed for AI coding agents (like CodeBuddy, Cursor, etc.) that support the Anthropic Skills specification.

1. Install the `edgeone-pages-dev` and `edgeone-pages-deploy` skills from [edgeone-pages-skills](https://github.com/TencentEdgeOne/edgeone-pages-skills)
2. Install this skill into your project's `.codebuddy/skills/` directory
3. Trigger by asking the AI to "build an immersive AI art gallery" or "create a DreamyBot Studio gallery"

## Trigger Phrases

- "build an art gallery"
- "create an immersive gallery"
- "make a digital exhibition"
- "build a DreamyBot Studio"
- "AI art gallery website"

## Skill Structure

```
ai-art-gallery-skill/
├── SKILL.md                          # Skill entry (frontmatter + main flow)
├── README.md                         # This file
└── references/
    ├── project-setup.md              # Project initialization, dependencies, Tailwind v4
    ├── hero-section.md               # Hero implementation (bg, shimmer, orbs, particles)
    ├── floor-implementation.md       # Gallery floors, cards, modal, FloorNav
    ├── studio-panel.md               # Creative Studio panel (Floor 5)
    └── edgeone-integration.md        # Edge Functions, Cloud Functions, KV, Middleware
```

## Related Skills

- [`edgeone-pages-dev`](https://github.com/TencentEdgeOne/edgeone-pages-skills/tree/main/skills/edgeone-pages-dev) — Development guide for EdgeOne Pages
- [`edgeone-pages-deploy`](https://github.com/TencentEdgeOne/edgeone-pages-skills/tree/main/skills/edgeone-pages-deploy) — Deployment guide for EdgeOne Pages

## License

MIT
