import { useState, useEffect, useRef, useCallback } from 'react';
import { useQuery } from '@tanstack/react-query';
import type { Artwork } from './types';
import { fetchArtworks, fetchCredits } from './lib/api';
import { artworks as fallbackArtworks } from './data/artworks';
import Navbar from './components/Navbar';
import FloorNav from './components/FloorNav';
import HeroSection from './components/HeroSection';
import CanvasBackground from './components/CanvasBackground';
import GalleryFloor from './components/GalleryFloor';
import StudioPanel from './components/StudioPanel';
import ArtworkDetail from './components/shared/ArtworkDetail';

const FLOOR_META = [
  { theme: 'cyberpunk' as const, badge: 'CYBER PUNK' },
  { theme: 'anime' as const, badge: 'ANIME' },
  { theme: 'ink' as const, badge: 'EASTERN INK' },
  { theme: 'pixel' as const, badge: 'PIXEL' },
  { theme: 'studio' as const, badge: 'STUDIO' },
];

const FLOOR_DATA = [
  { theme: 'cyberpunk' as const, badge: 'CYBER PUNK', title: 'Neon Dreams & Digital Realities', subtitle: "AI-generated visions of tomorrow's aesthetics" },
  { theme: 'anime' as const, badge: 'ANIME', title: 'Characters & Worlds Reimagined', subtitle: 'From concept art to full illustrations, powered by imagination' },
  { theme: 'ink' as const, badge: 'EASTERN INK', title: 'Where Tradition Meets Algorithm', subtitle: 'AI interprets the spirit of Eastern art traditions' },
  { theme: 'pixel' as const, badge: 'PIXEL', title: '8-Bit Worlds, Infinite Stories', subtitle: 'Retro aesthetics remastered by artificial intelligence' },
  { theme: 'studio' as const, badge: 'STUDIO', title: "Your Vision, AI's Canvas", subtitle: 'Choose a style, describe your idea, and watch it come to life' },
];

/** 所有 section 的 data-theme 值，按顺序 */
const ALL_SECTIONS = ['hero', 'cyberpunk', 'anime', 'ink', 'pixel', 'studio'] as const;

export default function App() {
  const [activeFloor, setActiveFloor] = useState(-1); // -1 = hero
  const [selectedArtwork, setSelectedArtwork] = useState<Artwork | null>(null);
  const [transitioning, setTransitioning] = useState(false);
  const transitioningRef = useRef(false);
  const modalOpenRef = useRef(false);

  const { data: artworks = fallbackArtworks } = useQuery({
    queryKey: ['artworks'],
    queryFn: fetchArtworks,
  });

  const { data: creditsData } = useQuery({
    queryKey: ['credits'],
    queryFn: fetchCredits,
  });

  /* ── 自定义光标跟踪 ── */
  useEffect(() => {
    const cur = document.getElementById('cur');
    const curD = document.getElementById('cur-d');
    if (!cur || !curD) return;

    const onMM = (e: MouseEvent) => {
      cur.style.left = e.clientX + 'px';
      cur.style.top = e.clientY + 'px';
      curD.style.left = e.clientX + 'px';
      curD.style.top = e.clientY + 'px';
    };

    const onOverInteractive = () => cur.classList.add('h');
    const onOutInteractive = () => cur.classList.remove('h');

    window.addEventListener('mousemove', onMM, { passive: true });

    // 给所有可交互元素添加光标放大效果
    const addHoverListeners = () => {
      document.querySelectorAll('button, a, [role="button"], .artwork-inner, .artwork-frame').forEach(el => {
        el.addEventListener('mouseenter', onOverInteractive);
        el.addEventListener('mouseleave', onOutInteractive);
      });
    };
    addHoverListeners();
    // 延迟再绑定一次（等动态内容渲染）
    const timer = setTimeout(addHoverListeners, 2000);

    return () => {
      window.removeEventListener('mousemove', onMM);
      clearTimeout(timer);
    };
  }, []);

  /* ── 当前 Canvas 应该绘制的楼层 ── */
  const canvasFloor = activeFloor < 0 ? 'hero' : FLOOR_DATA[activeFloor].theme;

  /* ── 楼层切换 ── */
  const switchToFloor = useCallback((index: number) => {
    if (transitioningRef.current) return;
    if (index < -1 || index >= FLOOR_DATA.length) return;
    if (index === activeFloor) return;

    transitioningRef.current = true;
    setTransitioning(true);
    setActiveFloor(index);

    const fc = document.getElementById('floor-container');
    if (fc) {
      // hero = index -1, 所以 section 序号 = index + 1
      const sectionIdx = index + 1;
      fc.style.transform = `translateY(-${sectionIdx * 100}vh)`;
    }

    setTimeout(() => {
      transitioningRef.current = false;
      setTransitioning(false);
    }, 1200);
  }, [activeFloor]);

  /* ── 滚轮切换楼层 ── */
  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      if (modalOpenRef.current) return;
      e.preventDefault();
      if (transitioningRef.current || Math.abs(e.deltaY) < 18) return;

      if (e.deltaY > 0 && activeFloor < FLOOR_DATA.length - 1) {
        switchToFloor(activeFloor + 1);
      } else if (e.deltaY < 0 && activeFloor > -1) {
        switchToFloor(activeFloor - 1);
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    return () => window.removeEventListener('wheel', onWheel);
  }, [activeFloor, switchToFloor]);

  /* ── 触摸楼层切换 ── */
  useEffect(() => {
    let touchStartY = 0;
    const onTouchStart = (e: TouchEvent) => { touchStartY = e.touches[0].clientY; };
    const onTouchEnd = (e: TouchEvent) => {
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dy) < 50) return;
      if (dy < 0 && activeFloor < FLOOR_DATA.length - 1) switchToFloor(activeFloor + 1);
      else if (dy > 0 && activeFloor > -1) switchToFloor(activeFloor - 1);
    };
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, [activeFloor, switchToFloor]);

  /* ── 键盘导航 ── */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (modalOpenRef.current) return;
      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        if (activeFloor < FLOOR_DATA.length - 1) switchToFloor(activeFloor + 1);
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        if (activeFloor > -1) switchToFloor(activeFloor - 1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeFloor, switchToFloor]);

  /* ── 导航点击 ── */
  const handleFloorClick = useCallback((index: number) => {
    switchToFloor(index);
  }, [switchToFloor]);

  const handleExplore = useCallback(() => {
    switchToFloor(0);
  }, [switchToFloor]);

  const handleStartCreating = useCallback(() => {
    switchToFloor(4);
  }, [switchToFloor]);

  /* ── 弹窗状态同步 ── */
  const handleArtworkClick = useCallback((artwork: Artwork) => {
    modalOpenRef.current = true;
    setSelectedArtwork(artwork);
  }, []);

  const handleCloseDetail = useCallback(() => {
    modalOpenRef.current = false;
    setSelectedArtwork(null);
  }, []);

  /* ── FloorNav 需要的 floors 数据（包含 hero） ── */
  const navFloors = [
    { theme: 'hero' as const, badge: 'HOME' },
    ...FLOOR_META,
  ];

  /* ── 当前楼层信息（用于固定标题） ── */
  const currentFloorInfo = activeFloor >= 0 ? FLOOR_DATA[activeFloor] : null;
  const floorNum = activeFloor >= 0 ? String(activeFloor + 1).padStart(2, '0') : '';

  return (
    <>
      {/* Canvas 透视走廊背景 */}
      <CanvasBackground activeFloor={canvasFloor} />

      {/* 自定义光标 */}
      <div id="cur" />
      <div id="cur-d" />

      {/* 固定楼层标题覆盖层 — 不随楼层滚动 */}
      {currentFloorInfo && (
        <div
          className="fixed top-[15vh] left-0 z-[5] px-[8vw] select-none pointer-events-none"
          style={{
            opacity: activeFloor >= 0 ? 1 : 0,
            transition: 'opacity 0.6s ease',
          }}
          data-theme={currentFloorInfo.theme}
        >
          <div
            className="font-[var(--font-heading)] text-[0.65rem] tracking-[0.45em] opacity-65 mb-2"
            style={{ color: 'var(--floor-accent)' }}
          >
            FLOOR {floorNum}
          </div>
          <h2
            className={`text-3xl md:text-5xl font-bold font-[var(--font-heading)] text-[var(--color-foreground)] mb-2 leading-tight ${
              currentFloorInfo.theme === 'cyberpunk' ? 'font-mono' : ''
            } ${currentFloorInfo.theme === 'pixel' ? 'font-[var(--font-pixel)] text-xl! md:text-2xl!' : ''}`}
          >
            {currentFloorInfo.title}
          </h2>
          <p className="text-sm text-[var(--color-muted-foreground)] max-w-lg tracking-wide">
            {currentFloorInfo.subtitle}
          </p>
        </div>
      )}

      {/* 导航栏 好 */}
      <Navbar credits={creditsData?.balance ?? 100} onScrollToStudio={handleStartCreating} onGoHome={() => switchToFloor(-1)} currentFloor={activeFloor} />

      {/* 右侧楼层导航 */}
      <FloorNav
        floors={navFloors}
        activeFloor={activeFloor + 1} // 0=hero, 1=cyberpunk...
        onFloorClick={(i) => handleFloorClick(i - 1)}
      />

      {/* 楼层容器 — 滚轮驱动 translateY */}
      <div id="floor-wrapper" className="fixed inset-0 overflow-hidden z-[1]">
        <div
          id="floor-container"
          className="w-full"
          style={{
            transition: 'transform 1.1s cubic-bezier(.76,0,.24,1)',
            willChange: 'transform',
          }}
        >
          {/* Hero 首页 */}
          <HeroSection
            onExplore={handleExplore}
            onStartCreating={handleStartCreating}
          />

          {/* 画廊楼层 */}
          {FLOOR_DATA.map((floor, i) => {
            const floorArtworks = artworks.filter((a) => a.floor === floor.theme);
            return (
              <GalleryFloor
                key={floor.theme}
                theme={floor.theme}
                artworks={floorArtworks}
                onArtworkClick={handleArtworkClick}
                isActive={activeFloor === i}
              >
                {floor.theme === 'studio' ? (
                  <StudioPanel onArtworkClick={handleArtworkClick} />
                ) : undefined}
              </GalleryFloor>
            );
          })}
        </div>
      </div>

      {/* 作品详情弹窗 */}
      <ArtworkDetail
        artwork={selectedArtwork}
        onClose={handleCloseDetail}
      />
    </>
  );
}
