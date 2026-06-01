import { useRef, useCallback } from 'react';
import type { Artwork } from '../../types';
import GradientPlaceholder from './GradientPlaceholder';

interface ArtworkCardProps {
  artwork: Artwork;
  onClick: () => void;
}

export default function ArtworkCard({ artwork, onClick }: ArtworkCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isPixel = artwork.floor === 'pixel';
  const hRatio = artwork.heightRatio ?? 1.78;
  const W = 260;
  const H = Math.round(W * hRatio);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(800px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateZ(8px)`;
  }, []);

  const handleMouseLeave = useCallback(() => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = 'perspective(800px) rotateY(0) rotateX(0) translateZ(0)';
  }, []);

  return (
    <div
      ref={cardRef}
      className={`
        artwork-inner relative bg-[var(--color-card)] p-[10px] border border-white/[0.06] cursor-none
        transition-[transform,box-shadow] duration-300 ease-out will-change-transform
        hover:shadow-[0_0_50px_var(--floor-accent)/7],0_30px_80px_rgba(0,0,0,0.55)
        ${isPixel ? 'rounded-none!' : ''}
      `}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      role="button"
      tabIndex={0}
      aria-label={`View details for ${artwork.title}`}
      onKeyDown={(e) => { if (e.key === 'Enter') onClick(); }}
    >
      {/* 画作图片 */}
      <div className={`relative overflow-hidden bg-black ${isPixel ? '' : ''}`} style={{ width: W, height: H }}>
        {artwork.image ? (
          <img src={artwork.image} alt={artwork.title} className="w-full h-full object-cover" />
        ) : (
          <GradientPlaceholder seed={artwork.seed} className="w-full h-full" />
        )}
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-black/0 hover:bg-black/50 transition-colors duration-200 flex items-center justify-center opacity-0 hover:opacity-100 z-10">
          <span className="text-white font-medium text-sm bg-white/10 px-4 py-2 rounded-lg backdrop-blur-sm">
            View Details
          </span>
        </div>
        {/* 画作灯光 — 顶部灯光渐变 */}
        <div
          className="absolute top-[-60%] left-1/2 -translate-x-1/2 w-[90%] h-[120%] pointer-events-none z-20"
          style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(var(--floor-accent-rgb, 99,102,241),0.1) 0%, transparent 65%)' }}
          aria-hidden="true"
        />
      </div>

      {/* 画框底部反射光斑 */}
      <div
        className="absolute bottom-[-18px] left-[10%] right-[10%] h-[18px] pointer-events-none opacity-0 transition-opacity duration-500"
        style={{ background: 'linear-gradient(to bottom, rgba(var(--floor-accent-rgb, 99,102,241),0.04), transparent)', filter: 'blur(6px)' }}
        aria-hidden="true"
      />

      {/* 标签 */}
      <div className="px-1 pt-[10px] pb-1 text-center">
        <div className={`text-[0.72rem] font-medium text-[var(--color-foreground)] tracking-wide truncate ${
          artwork.floor === 'cyberpunk' ? 'font-mono' : ''
        } ${isPixel ? 'font-[var(--font-pixel)] text-[9px]!' : ''} ${
          artwork.floor === 'ink' ? 'font-serif italic' : ''
        }`}>
          {artwork.title}
        </div>
        <div className="font-[var(--font-heading)] text-[0.55rem] text-[var(--color-muted-foreground)] tracking-[0.12em] mt-[2px]">
          {artwork.creator}
        </div>
      </div>
    </div>
  );
}
