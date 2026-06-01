import { useState, useEffect, useCallback, useRef } from 'react';
import { Diamond, Coins, ArrowRight } from 'lucide-react';
import GlassButton from './shared/GlassButton';

interface NavbarProps {
  credits: number;
  onScrollToStudio: () => void;
  onGoHome: () => void;
  currentFloor: number;
}

export default function Navbar({ credits, onScrollToStudio, onGoHome, currentFloor }: NavbarProps) {
  const [visible, setVisible] = useState(true);
  const lastFloorRef = useRef(currentFloor);

  // 楼层切换时短暂隐藏导航栏，增加沉浸感
  useEffect(() => {
    if (lastFloorRef.current !== currentFloor) {
      setVisible(false);
      const t = setTimeout(() => setVisible(true), 800);
      lastFloorRef.current = currentFloor;
      return () => clearTimeout(t);
    }
  }, [currentFloor]);

  const showGlass = currentFloor >= 0;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 cursor-none ${
        visible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'
      } ${showGlass ? 'gallery-glass' : 'bg-transparent'}`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="max-w-screen-2xl mx-auto flex items-center justify-between px-6 py-3">
        {/* Logo */}
        <button
          onClick={onGoHome}
          className="flex items-center gap-2 bg-transparent border-none cursor-none p-0"
          aria-label="Back to home"
        >
          <Diamond className="w-6 h-6 text-[var(--color-primary)]" aria-hidden="true" />
          <span className="text-lg font-bold font-[var(--font-heading)] gradient-text tracking-wider">
            DREAMYBOT STUDIO
          </span>
        </button>

        {/* Right side */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 gallery-glass rounded-full px-3 py-1.5 text-xs">
            <Coins size={14} className="text-[var(--color-accent)]" />
            <span className="text-[var(--color-foreground)] font-medium">{credits}</span>
          </div>
          <GlassButton
            onClick={onScrollToStudio}
            className="flex items-center gap-2 text-xs cursor-none"
          >
            Start Creating
            <ArrowRight size={14} />
          </GlassButton>
        </div>
      </div>
    </nav>
  );
}
