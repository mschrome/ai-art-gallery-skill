import { useRef, useEffect, type ReactNode } from 'react';
import type { FloorTheme, Artwork } from '../types';
import ArtworkCard from './shared/ArtworkCard';

function lerp(a: number, b: number, t: number) { return a + (b - a) * t; }
function clamp(v: number, lo: number, hi: number) { return Math.max(lo, Math.min(hi, v)); }

interface GalleryFloorProps {
  theme: FloorTheme;
  artworks: Artwork[];
  onArtworkClick: (artwork: Artwork) => void;
  isActive: boolean;
  children?: ReactNode;
}

export default function GalleryFloor({
  theme,
  artworks,
  onArtworkClick,
  isActive,
  children,
}: GalleryFloorProps) {
  const galleryRef = useRef<HTMLDivElement>(null);
  const mouseXRef = useRef(typeof window !== 'undefined' ? window.innerWidth / 2 : 500);
  const smoothRef = useRef(mouseXRef.current);
  const animRef = useRef(0);

  useEffect(() => {
    const onMM = (e: MouseEvent) => { mouseXRef.current = e.clientX; };
    window.addEventListener('mousemove', onMM, { passive: true });
    return () => window.removeEventListener('mousemove', onMM);
  }, []);

  useEffect(() => {
    const BASE_W = 260;

    const loop = () => {
      if (!isActive) {
        animRef.current = requestAnimationFrame(loop);
        return;
      }

      smoothRef.current = lerp(smoothRef.current, mouseXRef.current, 0.055);
      const gal = galleryRef.current;
      if (!gal) { animRef.current = requestAnimationFrame(loop); return; }

      const vw = innerWidth;
      const frames = gal.querySelectorAll<HTMLElement>('.artwork-frame');
      if (!frames.length) { animRef.current = requestAnimationFrame(loop); return; }

      // 计算水平偏移：鼠标最左→首图居中，鼠标最右→末图居中
      const MARGIN = 35; // mx-[35px]
      const HALF_W = BASE_W / 2;
      const n = frames.length;
      const firstCenter = MARGIN + HALF_W;
      const lastCenter = MARGIN + (n - 1) * (BASE_W + MARGIN * 2) + HALF_W;
      const norm = clamp(smoothRef.current / vw, 0, 1);
      const targetCenter = lerp(firstCenter, lastCenter, norm);
      gal.style.transform = `translateX(${vw / 2 - targetCenter}px)`;

      // 每幅画透视缩放
      frames.forEach(fr => {
        const rect = fr.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const dist = Math.abs(cx - vw / 2);
        const maxD = vw * 0.42;
        const ratio = clamp(1 - dist / maxD, 0, 1);
        const sc = 0.5 + ratio * 0.55;
        const op = 0.25 + ratio * 0.75;
        const bl = Math.max(0, (1 - ratio) * 5);
        fr.style.transform = `scale(${sc.toFixed(3)})`;
        fr.style.opacity = op.toFixed(3);
        fr.style.filter = `blur(${bl.toFixed(1)}px)`;
        fr.style.zIndex = String(Math.floor(ratio * 100));
        fr.classList.toggle('near', ratio > 0.55);
      });

      animRef.current = requestAnimationFrame(loop);
    };

    animRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animRef.current);
  }, [isActive]);

  return (
    <section
      className="min-h-screen w-full relative overflow-hidden"
      data-theme={theme}
      style={{ scrollSnapAlign: 'start' }}
    >
      <div className="relative z-10 min-h-screen flex flex-col justify-center">
        {/* 楼层标题（占位，实际标题由 App 固定层渲染） */}
        <div className="px-[8vw] select-none" style={{ minHeight: '120px' }} />

        {/* 内容：漫步画廊或 Studio */}
        {children || (
          <div className="relative">
            {/* 漫步提示 */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 z-20 font-[var(--font-heading)] text-[0.5rem] tracking-[0.22em] text-[var(--color-muted-foreground)] opacity-40 pointer-events-none select-none">
              MOVE MOUSE TO WANDER
            </div>

            {/* 画廊容器 */}
            <div
              ref={galleryRef}
              className="flex items-center gap-0 will-change-transform"
              style={{ minHeight: '55vh' }}
            >
              {artworks.map((artwork) => (
                <div key={artwork.id} className="artwork-frame flex-shrink-0 mx-[35px] flex items-center justify-center will-change-transform" style={{ transition: 'box-shadow 0.5s ease, border-color 0.5s ease' }}>
                  <ArtworkCard
                    artwork={artwork}
                    onClick={() => onArtworkClick(artwork)}
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
