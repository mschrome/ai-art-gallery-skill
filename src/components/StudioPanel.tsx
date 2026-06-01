import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles, Loader2 } from 'lucide-react';
import type { Artwork, FloorTheme } from '../types';
import { generateImage } from '../lib/api';
import ArtworkCard from './shared/ArtworkCard';
import GlassButton from './shared/GlassButton';
import GradientPlaceholder from './shared/GradientPlaceholder';

interface StudioPanelProps {
  onArtworkClick: (artwork: Artwork) => void;
}

const STYLES: { key: FloorTheme; label: string; color: string }[] = [
  { key: 'cyberpunk', label: 'Cyberpunk', color: '#00ffcc' },
  { key: 'anime', label: 'Anime', color: '#ff7eb3' },
  { key: 'ink', label: 'Ink', color: '#c41e3a' },
  { key: 'pixel', label: 'Pixel', color: '#39ff14' },
];

export default function StudioPanel({ onArtworkClick }: StudioPanelProps) {
  const [selectedStyle, setSelectedStyle] = useState<FloorTheme>('cyberpunk');
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generated, setGenerated] = useState<Artwork[]>([]);
  const [lastResult, setLastResult] = useState<Artwork | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setIsGenerating(true);
    try {
      const result = await generateImage(prompt, selectedStyle);
      setLastResult(result);
      setGenerated((prev) => [result, ...prev]);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="flex flex-col md:flex-row gap-6 px-[10vw] w-full" data-theme="studio">
      {/* Left panel — controls */}
      <div className="md:w-[40%] flex flex-col gap-4 shrink-0">
        {/* Style selector */}
        <div className="flex flex-wrap gap-2">
          {STYLES.map((s) => (
            <button
              key={s.key}
              onClick={() => setSelectedStyle(s.key)}
              className={`px-4 py-2 rounded-lg text-xs font-medium transition-all cursor-pointer border ${
                selectedStyle === s.key
                  ? 'border-current shadow-lg'
                  : 'border-white/10 text-[var(--color-muted-foreground)] hover:border-white/20'
              }`}
              style={selectedStyle === s.key ? { color: s.color, borderColor: s.color, boxShadow: `0 0 12px ${s.color}33` } : {}}
              aria-pressed={selectedStyle === s.key}
            >
              {s.label}
            </button>
          ))}
        </div>

        {/* Prompt */}
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Describe your vision... e.g. A neon city at sunset with floating lanterns"
          className="w-full h-28 p-4 rounded-xl bg-white/5 border border-white/10 text-[var(--color-foreground)] text-sm placeholder:text-[var(--color-muted-foreground)] focus:outline-none focus:border-[var(--color-primary)] resize-none"
          aria-label="Image generation prompt"
        />

        {/* Generate button */}
        <GlassButton
          onClick={handleGenerate}
          disabled={isGenerating || !prompt.trim()}
          className="flex items-center justify-center gap-2 w-full"
        >
          {isGenerating ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Sparkles size={16} />
              Generate
            </>
          )}
        </GlassButton>

        {/* Result card */}
        <AnimatePresence>
          {lastResult && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="gallery-glass-highlight rounded-xl p-4 mt-2"
            >
              <div className="flex gap-4">
                <GradientPlaceholder seed={lastResult.seed} className="w-24 aspect-[3/4] rounded-lg shrink-0" />
                <div className="flex flex-col gap-1 min-w-0">
                  <h4 className="text-sm font-semibold text-[var(--color-foreground)] truncate">{lastResult.title}</h4>
                  <p className="text-xs text-[var(--color-muted-foreground)]">{lastResult.creator}</p>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 w-fit">{lastResult.tool}</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Right panel — live gallery */}
      <div className="md:w-[60%]">
        <div className="flex items-center gap-8 overflow-x-auto scroll-smooth hide-scrollbar"
          style={{ scrollSnapType: 'x proximity' }}
        >
          {generated.map((artwork) => (
            <ArtworkCard
              key={artwork.id}
              artwork={artwork}
              onClick={() => onArtworkClick(artwork)}
            />
          ))}
          {generated.length === 0 && (
            <div className="flex items-center justify-center w-full h-64 text-[var(--color-muted-foreground)] text-sm">
              Your generated artworks will appear here
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
