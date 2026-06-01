import { useState } from 'react';
import type { FloorTheme } from '../types';

type NavTheme = 'hero' | FloorTheme;

interface FloorNavProps {
  floors: { theme: NavTheme; badge: string }[];
  activeFloor: number;
  onFloorClick: (index: number) => void;
}

const ACCENT_MAP: Record<string, string> = {
  hero: '#6366f1',
  cyberpunk: '#00ffcc',
  anime: '#ff7eb3',
  ink: '#c41e3a',
  pixel: '#39ff14',
  studio: '#6366f1',
};

export default function FloorNav({ floors, activeFloor, onFloorClick }: FloorNavProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div
      className={`fixed right-4 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-3 items-center transition-opacity duration-500 ${
        activeFloor === 0 ? 'opacity-40' : 'opacity-100'
      }`}
      role="navigation"
      aria-label="Floor navigation"
    >
      {floors.map((floor, i) => {
        const isActive = i === activeFloor;
        const accent = ACCENT_MAP[floor.theme] || '#6366f1';

        return (
          <button
            key={floor.theme}
            onClick={() => onFloorClick(i)}
            onMouseEnter={() => setHoveredIndex(i)}
            onMouseLeave={() => setHoveredIndex(null)}
            className="group relative flex items-center justify-end gap-2 cursor-none bg-transparent border-none p-0"
            aria-label={`Go to ${floor.badge}`}
            aria-current={isActive ? 'true' : undefined}
          >
            <span
              className={`text-[10px] whitespace-nowrap font-medium transition-opacity duration-200 font-[var(--font-heading)] tracking-wider ${
                isActive || hoveredIndex === i ? 'opacity-100' : 'opacity-0'
              }`}
              style={{ color: isActive ? accent : 'var(--color-muted-foreground)' }}
            >
              {floor.badge}
            </span>
            <span
              className={`w-[1px] h-7 transition-all duration-400 shrink-0 ${
                isActive ? 'h-[48px]' : 'h-[28px]'
              }`}
              style={{
                backgroundColor: isActive ? accent : 'rgba(255,255,255,0.2)',
              }}
            />
            <span
              className={`w-[7px] h-[7px] rounded-full transition-all duration-400 shrink-0 ${
                isActive ? 'scale-125' : 'scale-100'
              }`}
              style={{
                backgroundColor: isActive ? accent : 'rgba(255,255,255,0.2)',
                boxShadow: isActive ? `0 0 14px ${accent}` : 'none',
              }}
            />
          </button>
        );
      })}
    </div>
  );
}
