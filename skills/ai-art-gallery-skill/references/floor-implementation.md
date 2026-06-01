# Floor Implementation — AI Art Gallery

## Layout System

### The Building (Outer Container)

The entire gallery is a single scroll-snap container:

```tsx
<div className="fixed inset-0 overflow-y-auto overflow-x-hidden"
     style={{ scrollSnapType: 'y mandatory', scrollBehavior: 'smooth' }}>
  {floors.map(floor => <Floor key={floor.theme} {...floor} />)}
</div>
```

CRITICAL: Only ONE vertical scroll container. Never nest scroll-snap containers.

### Each Floor

```tsx
<section data-theme={theme}
         className="min-h-screen w-full relative overflow-hidden scroll-snap-align-start">
  {/* Themed background layer (absolute inset-0) */}
  <div className="absolute inset-0" style={{ background: floorBg }} />
  
  {/* Content layer (relative z-10) */}
  <div className="relative z-10 h-full flex items-center">
    <GalleryTrack artworks={artworks} theme={theme} />
  </div>
</section>
```

## Mouse-Following Horizontal Gallery

### Core Algorithm

```tsx
const GalleryTrack: React.FC<{ artworks: Artwork[]; theme: string }> = ({ artworks, theme }) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const mouseX = useRef(0);
  const currentOffset = useRef(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.current = e.clientX;
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    let animId: number;
    const animate = () => {
      const viewportWidth = window.innerWidth;
      const targetX = (mouseX.current / viewportWidth - 0.5) * -offsetRange;
      currentOffset.current += (targetX - currentOffset.current) * 0.06; // lerp factor
      if (trackRef.current) {
        trackRef.current.style.transform = `translateX(${currentOffset.current}px)`;
      }
      animId = requestAnimationFrame(animate);
    };
    animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div className="flex items-center gap-8 px-[10vw]"
         style={{ scrollbarWidth: 'none' }}
         ref={trackRef}>
      {artworks.map(art => <ArtworkCard key={art.id} artwork={art} theme={theme} />)}
    </div>
  );
};
```

- Map mouse X (0→viewport width) to offset range
- Lerp factor ~0.06 for smooth fluid motion
- Hide scrollbar with CSS

## Artwork Card with Perspective Tilt

```tsx
const ArtworkCard: React.FC<{ artwork: Artwork; theme: string }> = ({ artwork, theme }) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(800px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateZ(8px)`;
  };

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = 'perspective(800px) rotateY(0) rotateX(0) translateZ(0)';
    }
  };

  return (
    <div ref={cardRef}
         className="flex-shrink-0 w-[260px] md:w-[280px] gallery-glass rounded-2xl overflow-hidden cursor-pointer transition-transform duration-300 will-change-transform"
         onMouseMove={handleMouseMove}
         onMouseLeave={handleMouseLeave}>
      {/* Image area */}
      <div className="relative" style={{ aspectRatio: `1/${artwork.heightRatio}` }}>
        {artwork.image ? (
          <img src={artwork.image} alt={artwork.title}
               className="w-full h-full object-cover" />
        ) : (
          <GradientPlaceholder seed={artwork.seed} />
        )}
        {/* Floor accent light overlay */}
        <div className="absolute inset-0" style={{
          background: `radial-gradient(circle at 30% 30%, rgba(var(--floor-accent-rgb), 0.1), transparent 70%)`
        }} />
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-black/50 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
          <span className="text-sm text-white/90">View Details</span>
        </div>
      </div>
      {/* Info area */}
      <div className="p-4">
        <h3 className="font-medium text-sm">{artwork.title}</h3>
        <p className="text-xs text-muted-foreground">{artwork.creator}</p>
      </div>
    </div>
  );
};
```

## Artwork Detail Modal

```tsx
// Full-screen overlay with AnimatePresence
<AnimatePresence>
  {selectedArtwork && (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-black/88 backdrop-blur-2xl"
      onClick={close}>
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="flex h-full max-w-6xl mx-auto p-8">
        {/* Left: Large image */}
        <div className="w-1/2 pr-8 flex items-center justify-center">
          {selectedArtwork.image ? (
            <img src={selectedArtwork.image} alt={selectedArtwork.title} className="max-h-[80vh] object-contain rounded-lg" />
          ) : (
            <GradientPlaceholder seed={selectedArtwork.seed} className="max-h-[80vh]" />
          )}
        </div>
        {/* Right: Info panel */}
        <div className="w-1/2 pl-8 flex flex-col justify-center">
          <span className="text-sm text-[var(--floor-accent)] mb-2">{floorBadge}</span>
          <h2 className="text-3xl font-bold mb-4">{selectedArtwork.title}</h2>
          <div className="flex items-center gap-2 mb-4">
            <LetterAvatar name={selectedArtwork.creator} />
            <span>{selectedArtwork.creator}</span>
          </div>
          <p className="text-muted-foreground leading-relaxed mb-6">{selectedArtwork.description}</p>
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div><span className="text-xs text-muted-foreground">Tool</span><p>{selectedArtwork.tool}</p></div>
            <div><span className="text-xs text-muted-foreground">Credits</span><p>{selectedArtwork.credits}</p></div>
            <div><span className="text-xs text-muted-foreground">Seed</span><p>#{selectedArtwork.seed}</p></div>
          </div>
          <div className="flex gap-3">
            <GlassButton>Generate Similar</GlassButton>
            <GlassButton variant="ghost">Download</GlassButton>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )}
</AnimatePresence>
```

Close: click backdrop / X button / Escape key.

## FloorNav (Fixed Right Dots)

```tsx
const FloorNav: React.FC = () => {
  const [activeFloor, setActiveFloor] = useState(0);
  const floors = ['hero', 'cyberpunk', 'anime', 'ink', 'pixel', 'studio'];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const index = floors.indexOf(entry.target.getAttribute('data-theme')!);
            if (index !== -1) setActiveFloor(index);
          }
        });
      },
      { threshold: 0.5 }
    );

    document.querySelectorAll('[data-theme]').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="fixed right-6 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-3">
      {floors.map((floor, i) => (
        <button key={floor}
                onClick={() => document.querySelector(`[data-theme="${floor}"]`)?.scrollIntoView({ behavior: 'smooth' })}
                className="group flex items-center gap-2">
          <span className="text-xs opacity-0 group-hover:opacity-100 transition-opacity">
            {floorLabels[i]}
          </span>
          <span className={`w-2.5 h-2.5 rounded-full transition-all ${
            i === activeFloor ? 'bg-[var(--floor-accent)] scale-125' : 'bg-white/30'
          }`} />
        </button>
      ))}
    </nav>
  );
};
```

## Floor-Specific Styling

### Cyberpunk Floor
- Card: gallery-glass + neon border glow on hover (box-shadow with --floor-accent)
- Title: font-mono + neon underline on hover
- Background: Deep purple-black + CSS grid lines + blurred neon blobs

### Anime Floor
- Card: gallery-glass + rounded-3xl + soft pink glow on hover
- Title: rounded font + pink tag badge
- Background: Deep indigo + gradient soft lights + floating circles

### Ink Floor
- Card: gallery-glass + reduced blur + gold line border on hover
- Title: serif font + seal/stamp style badge
- Background: Xuan paper dark + mountain silhouette + ink wash effects

### Pixel Floor
- Card: gallery-glass + NO border-radius (rounded-none) + pixel border on hover
- Title: font-pixel (Press Start 2P) + green tag
- Special: `image-rendering: pixelated` on artwork images
- Background: Pure dark + CSS pixel grid + scanline overlay + CRT vignette

## GradientPlaceholder Component

Seed-based deterministic gradient fallback for artworks without real images:

```tsx
const GradientPlaceholder: React.FC<{ seed: number; className?: string }> = ({ seed, className }) => {
  const palettes = [
    ['#6366f1', '#8b5cf6', '#a78bfa'],
    ['#ec4899', '#f43f5e', '#fb923c'],
    ['#06b6d4', '#3b82f6', '#8b5cf6'],
    ['#10b981', '#34d399', '#6ee7b7'],
    ['#f59e0b', '#ef4444', '#ec4899'],
    ['#8b5cf6', '#6366f1', '#3b82f6'],
    ['#f43f5e', '#ec4899', '#a855f7'],
    ['#14b8a6', '#06b6d4', '#3b82f6'],
  ];
  const palette = palettes[seed % palettes.length];
  
  return (
    <div className={className}
         style={{
           background: `linear-gradient(${135 + (seed % 4) * 45}deg, ${palette.join(', ')})`
         }} />
  );
};
```

## Navbar

- Fixed top, z-40
- Transparent at top, glass morphism on scroll
- Auto-hide on scroll down (translateY(-100%)), show on scroll up
- Left: Sparkles icon + "DreamyBot Studio" in font-heading
- Right: Credits badge + "Start Creating" button
