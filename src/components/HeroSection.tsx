import { useEffect, useState } from 'react';
import { ChevronDown, Sparkles, Layers, Wand2, Users } from 'lucide-react';
import GlassButton from './shared/GlassButton';

const STATS = [
  { icon: Sparkles, value: '10M+', label: 'AI Artworks' },
  { icon: Users, value: '200K+', label: 'Creators' },
  { icon: Layers, value: '50+', label: 'Art Styles' },
  { icon: Wand2, value: '4.9s', label: 'Avg. Gen' },
];

interface HeroSectionProps {
  onExplore: () => void;
  onStartCreating: () => void;
}

export default function HeroSection({ onExplore, onStartCreating }: HeroSectionProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 200);
    return () => clearTimeout(t);
  }, []);

  return (
    <section
      data-theme="hero"
      className="min-h-screen w-full relative overflow-hidden flex items-center justify-center"
    >
      {/* 首页背景图 */}
      <img
        src="/hero-bg.png"
        alt=""
        className="absolute inset-0 w-full h-full object-cover z-0 scale-105"
        aria-hidden="true"
      />

      {/* 深色叠加 20% 暗度 */}
      <div className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background: 'linear-gradient(180deg, rgba(4,2,18,0.15) 0%, rgba(4,2,18,0.08) 40%, rgba(4,2,18,0.20) 100%)',
        }}
      />

      {/* 暗角 20% */}
      <div className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 40%, rgba(4,2,18,0.20) 100%)',
        }}
      />

      {/* 浮动光球视效 */}
      <div className="absolute inset-0 z-[2] pointer-events-none overflow-hidden">
        <div className="hero-orb hero-orb-1" />
        <div className="hero-orb hero-orb-2" />
        <div className="hero-orb hero-orb-3" />
        <div className="hero-orb hero-orb-4" />
      </div>

      {/* 漂浮粒子 */}
      <div className="absolute inset-0 z-[3] pointer-events-none overflow-hidden">
        {Array.from({ length: 24 }).map((_, i) => (
          <div
            key={i}
            className="hero-particle"
            style={{
              left: `${8 + (i * 37) % 84}%`,
              top: `${10 + (i * 53) % 80}%`,
              animationDelay: `${(i * 0.37) % 5}s`,
              animationDuration: `${4 + (i % 5) * 1.2}s`,
              width: `${2 + (i % 3)}px`,
              height: `${2 + (i % 3)}px`,
            }}
          />
        ))}
      </div>

      {/* 底部渐变过渡 */}
      <div className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none z-20"
        style={{ background: 'linear-gradient(to top, #0a0018, transparent)' }}
        aria-hidden="true"
      />

      {/* 内容 */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">

        {/* 徽章 */}
        <div
          className={`inline-flex items-center gap-2 gallery-glass-highlight rounded-full px-5 py-2 mb-8 transition-all duration-700 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <Sparkles size={14} className="text-[var(--color-primary)]" />
          <span className="text-[0.65rem] font-medium tracking-[0.25em] uppercase text-white/80 font-[var(--font-heading)]">
            AI-Powered Art Platform
          </span>
        </div>

        {/* 标题 — 艺术衬线体 + 现代无衬线对比 */}
        <h1
          className={`leading-[0.95] mb-8 transition-all duration-1000 delay-200 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span
            className="hero-title-shimmer block text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-light italic font-[var(--font-display)] tracking-[-0.02em]"
          >
            DreamyBot
          </span>
          <span
            className="block text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light font-[var(--font-heading)] tracking-[0.35em] text-white/80 mt-2"
          >
            STUDIO
          </span>
        </h1>

        {/* 副标题 — 优雅衬线斜体 */}
        <p
          className={`text-lg md:text-xl text-white/75 tracking-[0.08em] max-w-lg mx-auto mb-10 font-[var(--font-display)] italic font-light leading-relaxed transition-all duration-1000 delay-500 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          Where imagination becomes reality
        </p>

        {/* CTA */}
        <div
          className={`flex flex-col sm:flex-row items-center justify-center gap-4 mb-14 transition-all duration-1000 delay-700 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <GlassButton onClick={onExplore} className="px-8 py-3.5 text-base flex items-center gap-2">
            Explore Gallery
            <ChevronDown size={18} className="animate-bounce" />
          </GlassButton>
          <GlassButton variant="ghost" onClick={onStartCreating} className="px-8 py-3.5 text-base">
            Start Creating
          </GlassButton>
        </div>

        {/* 统计 */}
        <div
          className={`grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5 max-w-2xl mx-auto transition-all duration-1000 delay-1000 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {STATS.map(({ icon: Icon, value, label }) => (
            <div key={label} className="gallery-glass-highlight rounded-xl p-3 md:p-4 text-center group hover:bg-white/[0.08] transition-colors duration-300">
              <Icon size={16} className="mx-auto mb-1.5 text-[var(--color-primary)] group-hover:scale-110 transition-transform duration-300" />
              <div className="text-lg md:text-xl font-bold text-white/90 font-[var(--font-heading)]">{value}</div>
              <div className="text-[10px] md:text-xs text-white/50 mt-0.5 tracking-wider">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* 滚动提示 */}
      <div className={`absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 transition-opacity duration-1000 delay-[1200ms] ${mounted ? 'opacity-60' : 'opacity-0'}`}>
        <span className="text-[10px] tracking-[0.3em] uppercase text-white/50 font-[var(--font-heading)]">
          SCROLL TO EXPLORE
        </span>
        <div className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center p-1">
          <div className="w-1 h-2 rounded-full bg-white/40 animate-scroll-dot" />
        </div>
      </div>
    </section>
  );
}
