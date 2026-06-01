# Creative Studio Panel — AI Art Gallery

## Layout

Floor 5 (Creative Studio) uses a **split panel** layout instead of the horizontal gallery:

```
┌──────────────────────────────────────────────────┐
│              Floor Header (overlay)                │
│  Badge: Creative Studio                           │
│  Title: Your Vision, AI's Canvas                  │
│  Subtitle: Choose a style, describe your idea     │
├──────────────┬───────────────────────────────────┤
│              │                                     │
│  Left 40%    │       Right 60%                    │
│  Controls    │       Live Gallery                  │
│              │                                     │
│  ┌─────────┐│  ┌──────┐ ┌──────┐ ┌──────┐       │
│  │ Style   ││  │ Art  │ │ Art  │ │ Art  │       │
│  │ Select  ││  │Card 1│ │Card 2│ │Card 3│ ...   │
│  │ ○ ● ○ ○ ││  │      │ │      │ │      │       │
│  └─────────┘│  └──────┘ └──────┘ └──────┘       │
│              │                                     │
│  ┌─────────┐│                                     │
│  │ Prompt  ││                                     │
│  │ Textarea││                                     │
│  └─────────┘│                                     │
│              │                                     │
│  [Generate] │                                     │
│              │                                     │
│  ┌─────────┐│                                     │
│  │ Result  ││                                     │
│  │ Card    ││                                     │
│  └─────────┘│                                     │
│              │                                     │
└──────────────┴───────────────────────────────────┘
```

## Theme

- `data-theme="studio"`
- Accent: hsl(239 84% 67%) — DreamyBot purple
- Background: Deep #0A0A0F + subtle grid + warm glow

## Style Selector

4 buttons, each with the corresponding floor's accent color:

```tsx
const styles = [
  { id: 'cyberpunk', label: 'Cyberpunk', accent: '#00ffcc' },
  { id: 'anime', label: 'Anime', accent: '#ff7eb3' },
  { id: 'ink', label: 'Ink', accent: '#c41e3a' },
  { id: 'pixel', label: 'Pixel', accent: '#39ff14' },
];

<div className="grid grid-cols-2 gap-3">
  {styles.map(s => (
    <button key={s.id}
            onClick={() => setSelectedStyle(s.id)}
            className={`gallery-glass rounded-xl p-3 text-sm transition-all ${
              selectedStyle === s.id ? 'ring-2' : ''
            }`}
            style={{ ringColor: s.accent }}>
      <span className="w-2 h-2 rounded-full inline-block mr-2" style={{ background: s.accent }} />
      {s.label}
    </button>
  ))}
</div>
```

## Prompt Textarea

```tsx
<textarea
  className="w-full gallery-glass rounded-xl p-4 text-sm resize-none h-32"
  placeholder="Describe your vision..."
  value={prompt}
  onChange={(e) => setPrompt(e.target.value)}
/>
```

## Generate Button

```tsx
<button
  onClick={handleGenerate}
  className="w-full py-3 rounded-xl font-medium text-sm bg-gradient-to-r from-primary to-secondary text-white">
  Generate
</button>
```

## Generation Result

After clicking Generate, a result card appears with AnimatePresence:

```tsx
<AnimatePresence>
  {generatedArtwork && (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="mt-4 gallery-glass rounded-xl p-4">
      <ArtworkCard artwork={generatedArtwork} theme="studio" />
    </motion.div>
  )}
}
</AnimatePresence>
```

## Live Gallery (Right Panel)

Horizontal scrollable gallery of recent generations:

```tsx
<div className="flex items-center gap-6 px-4 overflow-x-auto"
     style={{ scrollbarWidth: 'none' }}>
  {recentGenerations.map(art => (
    <ArtworkCard key={art.id} artwork={art} theme="studio" />
  ))}
</div>
```

## API Integration

Uses mutation hooks from `@tanstack/react-query`:

```typescript
const generateMutation = useMutation({
  mutationFn: async (params: { style: string; prompt: string }) => {
    const res = await fetch('/api/generate/image', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    });
    return res.json();
  },
  onSuccess: (data) => {
    setGeneratedArtwork(data);
    setRecentGenerations(prev => [data, ...prev]);
  },
});
```

Falls back to mock data if the API is unavailable.
