# Hero Section — AI Art Gallery

## Background Layer

Full-screen background image with 30% dark overlay:

```tsx
// Background image
<div className="absolute inset-0">
  <img src="/hero-bg.png" alt="" className="w-full h-full object-cover scale-105" />
</div>

// 30% dark overlay
<div className="absolute inset-0" style={{
  background: 'linear-gradient(180deg, rgba(4,2,18,0.25) 0%, rgba(4,2,18,0.15) 40%, rgba(4,2,18,0.30) 100%)'
}} />

// Vignette
<div className="absolute inset-0" style={{
  background: 'radial-gradient(ellipse at center, transparent 40%, rgba(4,2,18,0.30) 100%)'
}} />
```

## Floating Light Orbs

4 blurred orbs with float animation:

```tsx
const orbs = [
  { className: 'left-[5%] top-[10%] w-[400px] h-[400px]', color: 'rgba(99,102,241,0.25)', delay: '0s' },
  { className: 'right-[8%] top-[25%] w-[300px] h-[300px]', color: 'rgba(168,85,247,0.2)', delay: '-2s' },
  { className: 'left-[35%] bottom-[15%] w-[250px] h-[250px]', color: 'rgba(236,72,153,0.18)', delay: '-4s' },
  { className: 'right-[25%] bottom-[25%] w-[350px] h-[350px]', color: 'rgba(56,189,248,0.12)', delay: '-6s' },
];
```

CSS animation:
```css
.hero-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0;
  animation: hero-orb-float 8s ease-in-out infinite;
}
@keyframes hero-orb-float {
  0%, 100% { opacity: 0.6; transform: translateY(0) scale(1); }
  50% { opacity: 0.8; transform: translateY(-40px) scale(1.08); }
}
```

## Floating Particles

24 small particles with drift animation:
```css
.hero-particle {
  position: absolute;
  width: 2px; height: 2px;
  background: white;
  border-radius: 50%;
  opacity: 0.3;
  animation: hero-particle-drift var(--duration) ease-in-out infinite;
  animation-delay: var(--delay);
}
@keyframes hero-particle-drift {
  0%, 100% { transform: translate(0, 0); opacity: 0.3; }
  50% { transform: translate(var(--dx), var(--dy)); opacity: 0.6; }
}
```

## Hero Content

### Badge
```tsx
<div className="gallery-glass-highlight inline-flex items-center gap-2 px-4 py-1.5 rounded-full">
  <Sparkles className="w-4 h-4" />
  <span className="font-heading text-xs tracking-[0.25em] uppercase">AI-Powered Art Platform</span>
</div>
```

### Two-Line Title

```tsx
<h1 className="flex flex-col items-center gap-2">
  <span className="font-display font-light italic tracking-[-0.02em] text-6xl md:text-8xl lg:text-9xl hero-title-shimmer">
    DreamyBot
  </span>
  <span className="font-heading font-light tracking-[0.35em] text-2xl md:text-4xl lg:text-5xl text-white/80 mt-2">
    STUDIO
  </span>
</h1>
```

### Subtitle (NO glass card wrapper)
```tsx
<p className="font-display italic font-light tracking-[0.08em] text-white/75 leading-relaxed">
  Where imagination becomes reality
</p>
```

### Shimmer Animation

```css
.hero-title-shimmer {
  background: linear-gradient(90deg, #818cf8 0%, #c4b5fd 20%, #fff 40%, #c4b5fd 60%, #818cf8 80%, #a78bfa 100%);
  background-size: 300% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: hero-shimmer 6s ease-in-out infinite;
}
@keyframes hero-shimmer {
  0%, 100% { background-position: 100% center; }
  50% { background-position: 0% center; }
}
```

### CTA Buttons

Two GlassButtons:
1. "Explore Gallery" — primary with bouncing ChevronDown icon
2. "Start Creating" — ghost variant, scrolls to Floor 5

### Stats Grid

4 glass cards in responsive grid:
- 10M+ AI Artworks
- 200K+ Creators
- 50+ Art Styles
- 4.9s Avg. Gen

### Scroll Hint

Bottom center, "SCROLL TO EXPLORE" in font-heading + animated scroll-dot
