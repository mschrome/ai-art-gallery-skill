# Project Setup — AI Art Gallery

## Initialize Project

```bash
npm create vite@latest dreamybot-studio -- --template react-ts
cd dreamybot-studio
```

## Dependencies

```bash
npm install framer-motion lucide-react @tanstack/react-query
npm install -D tailwindcss @tailwindcss/vite
```

## Vite Config

```typescript
// vite.config.ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```

## Tailwind CSS v4 Setup

Use `@theme` block in `src/index.css` (NOT `tailwind.config.js`):

```css
@import "tailwindcss";

@theme {
  --font-heading: "Orbitron", "Space Grotesk", sans-serif;
  --font-body: "Noto Sans SC", "Inter", sans-serif;
  --font-pixel: "Press Start 2P", monospace;
  --font-display: "Cormorant Garamond", "Georgia", serif;
  --color-background: hsl(245 25% 6%);
  --color-foreground: hsl(240 10% 96%);
  --color-primary: hsl(239 84% 67%);
  --color-primary-foreground: hsl(245 25% 6%);
  --color-secondary: hsl(261 52% 78%);
  --color-muted: hsl(245 20% 13%);
  --color-muted-foreground: hsl(240 5% 55%);
  --color-accent: hsl(38 92% 50%);
  --color-accent-foreground: hsl(245 25% 6%);
  --color-card: hsl(245 20% 10%);
  --color-card-foreground: hsl(240 10% 96%);
  --color-border: hsl(240 5% 20% / 0.5);
  --color-surface: hsl(250 23% 12%);
  --radius: 0.75rem;
}
```

## Google Fonts

Add to `index.html` `<head>`:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400;1,600&family=Orbitron:wght@400;700;900&family=Space+Grotesk:wght@500;600;700&family=Noto+Sans+SC:wght@300;400;500;700&family=Press+Start+2P&display=swap" rel="stylesheet">
```

## Gallery Glass CSS Components

Define in `src/index.css` within `@layer components`:

### .gallery-glass

```css
.gallery-glass {
  background: rgba(255, 255, 255, 0.04);
  backdrop-filter: blur(12px) saturate(140%);
  border: 1px solid rgba(255, 255, 255, 0.06);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06), 0 8px 32px rgba(0, 0, 0, 0.3);
  position: relative;
  overflow: hidden;
}
.gallery-glass::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  padding: 1px;
  background: linear-gradient(135deg, rgba(99, 102, 241, 0.3), rgba(196, 181, 253, 0.1));
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: exclude;
  pointer-events: none;
}
```

### .gallery-glass-highlight

Same structure but with stronger values:
- `background: rgba(255, 255, 255, 0.06)`
- `backdrop-filter: blur(16px) saturate(140%)`
- `box-shadow: ..., 0 0 24px rgba(99, 102, 241, 0.15)`
- Gradient border opacity: 0.5 / 0.2

### .gradient-text

```css
.gradient-text {
  background: linear-gradient(135deg, var(--color-primary), var(--color-secondary));
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}
```

## Project Structure

```
dreamybot-studio/
├── index.html
├── package.json
├── vite.config.ts
├── edgeone.json
├── middleware.js
├── public/
│   ├── hero-bg.png
│   ├── cyber-1.png ~ cyber-4.png
│   ├── anime-1.png ~ anime-4.png
│   ├── ink-1.png ~ ink-4.png
│   └── pixel-1.png ~ pixel-4.png
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── index.css
│   ├── types/index.ts
│   ├── lib/utils.ts
│   ├── lib/api.ts
│   ├── data/artworks.ts
│   └── components/
│       ├── Navbar.tsx
│       ├── FloorNav.tsx
│       ├── HeroSection.tsx
│       ├── GalleryFloor.tsx
│       ├── StudioPanel.tsx
│       └── shared/
│           ├── GradientPlaceholder.tsx
│           ├── LetterAvatar.tsx
│           ├── GlassButton.tsx
│           ├── ArtworkCard.tsx
│           └── ArtworkDetail.tsx
├── edge-functions/api/
│   ├── health.js
│   ├── artworks.js
│   ├── credits.js
│   └── site-content.js
└── cloud-functions/api/
    ├── generate/image.js
    └── payment/checkout.js
```

## TypeScript Types

```typescript
// src/types/index.ts
export interface Artwork {
  id: string;
  title: string;
  creator: string;
  tool: 'Image Gen' | 'Style Transfer' | 'Enhance';
  credits: number;
  floor: 'cyberpunk' | 'anime' | 'ink' | 'pixel';
  seed: number;
  heightRatio: number;
  image?: string;
  description: string;
}

export type FloorTheme = 'hero' | 'cyberpunk' | 'anime' | 'ink' | 'pixel' | 'studio';

export interface FloorConfig {
  theme: FloorTheme;
  badge: string;
  title: string;
  subtitle: string;
}
```
