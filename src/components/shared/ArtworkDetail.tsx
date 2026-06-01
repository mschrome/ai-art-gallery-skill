import { useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Download, Sparkles, Coins, User, Wrench } from 'lucide-react';
import type { Artwork } from '../../types';
import GradientPlaceholder from './GradientPlaceholder';
import LetterAvatar from './LetterAvatar';
import GlassButton from './GlassButton';

interface ArtworkDetailProps {
  artwork: Artwork | null;
  onClose: () => void;
}

export default function ArtworkDetail({ artwork, onClose }: ArtworkDetailProps) {
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape') onClose();
  }, [onClose]);

  useEffect(() => {
    if (artwork) {
      document.addEventListener('keydown', handleKeyDown);
      return () => document.removeEventListener('keydown', handleKeyDown);
    }
  }, [artwork, handleKeyDown]);

  if (!artwork) return null;

  const isPixel = artwork.floor === 'pixel';

  return (
    <AnimatePresence>
      {artwork && (
        <motion.div
          className="fixed inset-0 z-[5000] flex items-center justify-center p-4 md:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/88 backdrop-blur-[24px]"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Modal */}
          <motion.div
            className={`relative z-[5001] gallery-glass-highlight max-w-[880px] w-[90%] max-h-[85vh] overflow-y-auto flex flex-col md:flex-row gap-12 ${isPixel ? 'rounded-none' : 'rounded-2xl'}`}
            initial={{ scale: 0.88, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.88, opacity: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: 0.12 }}
            role="dialog"
            aria-modal="true"
            aria-label={`${artwork.title} details`}
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-20 w-[30px] h-[30px] rounded-full border border-[var(--color-muted-foreground)] bg-transparent text-[var(--color-muted-foreground)] flex items-center justify-center text-xs transition-colors cursor-none hover:border-[var(--floor-accent)] hover:text-[var(--floor-accent)]"
              aria-label="Close detail view"
            >
              <X size={14} />
            </button>

            {/* Left — artwork image */}
            <div className="md:w-[360px] max-h-[68vh] flex-shrink-0 overflow-hidden border border-[rgba(var(--floor-accent-rgb),0.18)] shadow-[0_0_80px_rgba(var(--floor-accent-rgb),0.08)]">
              {artwork.image ? (
                <img src={artwork.image} alt={artwork.title} className="w-full h-full object-cover" />
              ) : (
                <GradientPlaceholder seed={artwork.seed} className="w-full h-full" />
              )}
            </div>

            {/* Right — info */}
            <div className="flex flex-col justify-center gap-5 min-w-0 py-6 pr-6">
              {/* Tag */}
              <div className="font-[var(--font-heading)] text-[0.58rem] tracking-[0.3em] text-[var(--floor-accent)] px-3 py-1 border border-[rgba(var(--floor-accent-rgb),0.25)] w-fit">
                {artwork.floor.toUpperCase()} / AI ART
              </div>

              {/* Title */}
              <h2 className={`text-2xl font-bold text-[var(--color-foreground)] leading-tight ${
                artwork.floor === 'cyberpunk' ? 'font-mono' : ''
              } ${isPixel ? 'font-[var(--font-pixel)] text-base!' : ''} ${
                artwork.floor === 'ink' ? 'font-serif italic' : ''
              }`}>
                {artwork.title}
              </h2>

              {/* Creator */}
              <div className="flex items-center gap-3">
                <User size={14} className="text-[var(--floor-accent)]" />
                <LetterAvatar name={artwork.creator} />
                <span className="text-sm font-[var(--font-heading)] tracking-wider text-[var(--floor-accent)]">{artwork.creator}</span>
              </div>

              {/* Description */}
              {artwork.description && (
                <p className="text-sm leading-[1.9] text-[rgba(232,232,232,0.65)] font-light">
                  {artwork.description}
                </p>
              )}

              {/* Meta */}
              <div className="flex gap-7 mt-2">
                <div className="flex flex-col gap-1">
                  <span className="text-[0.55rem] tracking-[0.15em] text-[var(--color-muted-foreground)] uppercase">Tool</span>
                  <span className="text-sm text-[var(--color-foreground)]">{artwork.tool}</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[0.55rem] tracking-[0.15em] text-[var(--color-muted-foreground)] uppercase">Credits</span>
                  <span className="text-sm text-[var(--color-foreground)]">{artwork.credits}</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[0.55rem] tracking-[0.15em] text-[var(--color-muted-foreground)] uppercase">Seed</span>
                  <span className="text-sm text-[var(--color-foreground)]">{artwork.seed}</span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 mt-4">
                <GlassButton className="flex-1 flex items-center justify-center gap-2">
                  <Sparkles size={16} />
                  Generate Similar
                </GlassButton>
                <GlassButton variant="ghost" className="flex items-center justify-center gap-2">
                  <Download size={16} />
                  Download
                </GlassButton>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
