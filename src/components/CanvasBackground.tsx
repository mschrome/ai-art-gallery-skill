import { useRef, useEffect } from 'react';

/* ── 楼层 Canvas 视觉配置 ── */
const FLOOR_CFG: Record<string, { accent: string; accentRgb: string; bg: string }> = {
  hero:      { accent: '#6366f1', accentRgb: '99,102,241',  bg: '#080412' },
  cyberpunk: { accent: '#00ffcc', accentRgb: '0,255,204',   bg: '#0a0018' },
  anime:     { accent: '#ff7eb3', accentRgb: '255,126,179',  bg: '#0c0a20' },
  ink:       { accent: '#c41e3a', accentRgb: '196,30,58',   bg: '#1a1810' },
  pixel:     { accent: '#39ff14', accentRgb: '57,255,20',   bg: '#0a0a0a' },
  studio:    { accent: '#6366f1', accentRgb: '99,102,241',  bg: '#0A0A0F' },
};

/* ── 工具 ── */
function lerp(a: number, b: number, t: number) { return a + (b - a) * t; }
function clamp(v: number, lo: number, hi: number) { return Math.max(lo, Math.min(hi, v)); }

interface CanvasBackgroundProps {
  activeFloor: string;
}

export default function CanvasBackground({ activeFloor }: CanvasBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef(0);
  const timeRef = useRef(0);
  const mouseXRef = useRef(typeof window !== 'undefined' ? window.innerWidth / 2 : 500);
  const smoothMouseRef = useRef(typeof window !== 'undefined' ? window.innerWidth / 2 : 500);
  const drawFloorRef = useRef(activeFloor);
  const bgAlphaRef = useRef(1);
  const bgAlphaTargetRef = useRef(1);
  const prevFloorRef = useRef(activeFloor);

  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const cx = cv.getContext('2d')!;

    const resize = () => { cv.width = innerWidth; cv.height = innerHeight; };
    resize();
    window.addEventListener('resize', resize);

    const onMM = (e: MouseEvent) => { mouseXRef.current = e.clientX; };
    window.addEventListener('mousemove', onMM, { passive: true });

    /* ── 楼层切换时淡出淡入 ── */
    let floorCheckTimer: ReturnType<typeof setInterval>;
    floorCheckTimer = setInterval(() => {
      if (prevFloorRef.current !== activeFloor) {
        bgAlphaTargetRef.current = 0;
        setTimeout(() => {
          drawFloorRef.current = activeFloor;
          bgAlphaTargetRef.current = 1;
        }, 380);
        prevFloorRef.current = activeFloor;
      }
    }, 50);

    /* ── 绘制主循环 ── */
    const loop = () => {
      timeRef.current += 0.016;
      const t = timeRef.current;
      smoothMouseRef.current = lerp(smoothMouseRef.current, mouseXRef.current, 0.055);
      bgAlphaRef.current = lerp(bgAlphaRef.current, bgAlphaTargetRef.current, 0.09);

      const w = cv.width, h = cv.height;
      const fi = drawFloorRef.current;
      const cfg = FLOOR_CFG[fi] || FLOOR_CFG.hero;

      cx.globalAlpha = clamp(bgAlphaRef.current, 0, 1);
      cx.fillStyle = cfg.bg;
      cx.fillRect(0, 0, w, h);

      const mOff = (smoothMouseRef.current / w - 0.5) * 180;
      const vx = w / 2 + mOff * 0.4;
      const vy = h * 0.44;
      const gc = cfg.accentRgb;

      // ── 地面水平线 ──
      for (let i = 1; i <= 20; i++) {
        const p = i / 20;
        const y = vy + (h - vy) * Math.pow(p, 1.55);
        cx.strokeStyle = `rgba(${gc},${(0.04 + p * 0.14).toFixed(3)})`;
        cx.lineWidth = 0.4 + p * 0.9;
        cx.beginPath(); cx.moveTo(0, y); cx.lineTo(w, y); cx.stroke();
      }

      // ── 地面纵向线 ──
      for (let i = -15; i <= 15; i++) {
        const bx = w / 2 + i * (w / 13);
        cx.strokeStyle = `rgba(${gc},0.05)`;
        cx.lineWidth = 0.35;
        cx.beginPath(); cx.moveTo(bx, h); cx.lineTo(vx, vy); cx.stroke();
      }

      // ── 天花板线 ──
      for (let i = 1; i <= 10; i++) {
        const p = i / 10;
        const y = vy * (1 - Math.pow(p, 1.35));
        cx.strokeStyle = `rgba(${gc},${(0.02 + p * 0.05).toFixed(3)})`;
        cx.lineWidth = 0.25 + p * 0.3;
        cx.beginPath(); cx.moveTo(0, y); cx.lineTo(w, y); cx.stroke();
      }

      // ── 消失点光晕 ──
      const gr = Math.max(1, 160 + Math.sin(t * 0.7) * 35);
      const grd = cx.createRadialGradient(vx, vy, 0, vx, vy, gr);
      grd.addColorStop(0, `rgba(${gc},0.12)`);
      grd.addColorStop(1, `rgba(${gc},0)`);
      cx.fillStyle = grd;
      cx.fillRect(0, 0, w, h);

      // ── 侧墙暗角 ──
      const ww = w * 0.18;
      let lg = cx.createLinearGradient(0, 0, ww, 0);
      lg.addColorStop(0, 'rgba(0,0,0,0.55)');
      lg.addColorStop(1, 'rgba(0,0,0,0)');
      cx.fillStyle = lg; cx.fillRect(0, 0, ww, h);
      lg = cx.createLinearGradient(w - ww, 0, w, 0);
      lg.addColorStop(0, 'rgba(0,0,0,0)');
      lg.addColorStop(1, 'rgba(0,0,0,0.55)');
      cx.fillStyle = lg; cx.fillRect(w - ww, 0, ww, h);

      // ── 各楼层独特装饰 ──
      drawDecor(cx, w, h, t, fi, mOff, gc);

      cx.globalAlpha = 1;
      animRef.current = requestAnimationFrame(loop);
    };

    animRef.current = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMM);
      clearInterval(floorCheckTimer);
    };
  }, [activeFloor]);

  return <canvas ref={canvasRef} id="gallery-canvas" className="fixed inset-0 z-0" aria-hidden="true" />;
}

/* ── 楼层装饰分发 ── */
function drawDecor(c: CanvasRenderingContext2D, w: number, h: number, t: number, fi: string, off: number, gc: string) {
  if (fi === 'cyberpunk') decorCyber(c, w, h, t, off, gc);
  else if (fi === 'anime') decorAnime(c, w, h, t);
  else if (fi === 'ink') decorInk(c, w, h, t);
  else if (fi === 'pixel') decorPixel(c, w, h, t, gc);
  else if (fi === 'studio') decorStudio(c, w, h, t);
  else decorHero(c, w, h, t, off);
}

/* ── Hero 入口：更明亮的光晕 + 粒子 ── */
function decorHero(c: CanvasRenderingContext2D, w: number, h: number, t: number, off: number) {
  // 大范围辉光
  const blobs = [
    { x: w * 0.3 + Math.sin(t * 0.28) * 90, y: h * 0.35, r: 280, cl: '99,102,241' },
    { x: w * 0.7 + Math.cos(t * 0.22) * 70, y: h * 0.55, r: 220, cl: '168,85,247' },
    { x: w * 0.5 + off * 0.15, y: h * 0.25, r: 180, cl: '236,72,153' },
  ];
  blobs.forEach(b => {
    const r = Math.max(1, b.r);
    const g = c.createRadialGradient(b.x, b.y, 0, b.x, b.y, r);
    g.addColorStop(0, `rgba(${b.cl},0.07)`);
    g.addColorStop(1, `rgba(${b.cl},0)`);
    c.fillStyle = g;
    c.fillRect(b.x - r, b.y - r, r * 2, r * 2);
  });
  // 漂浮粒子
  c.fillStyle = 'rgba(99,102,241,0.25)';
  for (let i = 0; i < 30; i++) {
    const px = (Math.sin(t * 0.15 + i * 3.7) * 0.5 + 0.5) * w;
    const py = (Math.cos(t * 0.12 + i * 2.3) * 0.5 + 0.5) * h;
    const s = 1 + Math.sin(t + i) * 0.5;
    c.beginPath(); c.arc(px, py, s, 0, Math.PI * 2); c.fill();
  }
}

/* ── 赛博朋克：霓虹光斑 + 故障线 ── */
function decorCyber(c: CanvasRenderingContext2D, w: number, h: number, t: number, off: number, gc: string) {
  const blobs = [
    { x: w * 0.18 + Math.sin(t * 0.28) * 90, y: h * 0.28 + Math.cos(t * 0.36) * 45, r: 200, cl: '255,45,111' },
    { x: w * 0.82 + Math.cos(t * 0.22) * 70, y: h * 0.62 + Math.sin(t * 0.32) * 55, r: 170, cl: gc },
    { x: w * 0.5 + off * 0.25, y: h * 0.18, r: 130, cl: '255,45,111' },
  ];
  blobs.forEach(b => {
    const r = Math.max(1, b.r);
    const g = c.createRadialGradient(b.x, b.y, 0, b.x, b.y, r);
    g.addColorStop(0, `rgba(${b.cl},0.055)`);
    g.addColorStop(1, `rgba(${b.cl},0)`);
    c.fillStyle = g;
    c.fillRect(b.x - r, b.y - r, r * 2, r * 2);
  });
  if (Math.random() < 0.015) {
    const gy = Math.random() * h;
    const gh = 2 + Math.random() * 30;
    c.fillStyle = `rgba(${gc},${(0.03 + Math.random() * 0.06).toFixed(3)})`;
    c.fillRect(0, gy, w, gh);
  }
}

/* ── 动漫：柔光球 + 星尘 ── */
function decorAnime(c: CanvasRenderingContext2D, w: number, h: number, t: number) {
  const cls = ['255,126,179', '168,85,247', '251,191,36', '255,126,179'];
  for (let i = 0; i < 4; i++) {
    const x = w * (0.15 + 0.22 * i) + Math.sin(t * 0.25 + i * 1.6) * 80;
    const y = h * 0.5 + Math.cos(t * 0.2 + i * 2.1) * 120;
    const r = Math.max(1, 120 + Math.sin(t * 0.45 + i) * 40);
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(${cls[i]},0.06)`);
    g.addColorStop(1, `rgba(${cls[i]},0)`);
    c.fillStyle = g;
    c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
  }
  // 星尘粒子
  c.fillStyle = 'rgba(255,126,179,0.3)';
  for (let i = 0; i < 20; i++) {
    const px = (Math.sin(t * 0.1 + i * 5.1) * 0.5 + 0.5) * w;
    const py = (Math.cos(t * 0.08 + i * 3.7) * 0.5 + 0.5) * h;
    const s = 0.8 + Math.sin(t * 2 + i) * 0.4;
    c.beginPath(); c.arc(px, py, s, 0, Math.PI * 2); c.fill();
  }
}

/* ── 水墨：流墨 + 山影 ── */
function decorInk(c: CanvasRenderingContext2D, w: number, h: number, t: number) {
  // 山影
  c.save(); c.globalAlpha = 0.15;
  c.fillStyle = '#c41e3a';
  c.beginPath();
  c.moveTo(0, h);
  const pts = [0.15, 0.35, 0.3, 0.55, 0.5, 0.25, 0.65, 0.45, 0.8, 0.2, 0.95, 0.38, 1, 0.5];
  for (let i = 0; i < pts.length; i += 2) {
    c.lineTo(w * pts[i], h * pts[i + 1]);
  }
  c.lineTo(w, h); c.closePath(); c.fill();
  c.restore();

  // 墨点
  c.fillStyle = 'rgba(196,30,58,0.04)';
  for (let i = 0; i < 5; i++) {
    const x = w * (0.1 + 0.2 * i) + Math.sin(t * 0.15 + i * 2) * 60;
    const y = h * 0.4 + Math.cos(t * 0.12 + i * 1.7) * 80;
    const r = Math.max(1, 80 + Math.sin(t * 0.3 + i) * 30);
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(196,30,58,0.06)');
    g.addColorStop(1, 'rgba(196,30,58,0)');
    c.fillStyle = g;
    c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
  }
}

/* ── 像素：扫描线 + 闪烁块 ── */
function decorPixel(c: CanvasRenderingContext2D, w: number, h: number, t: number, gc: string) {
  c.save(); c.globalAlpha = 0.025; c.fillStyle = `rgb(${gc})`;
  for (let y = 0; y < h; y += 3) c.fillRect(0, y, w, 1);
  c.restore();
  const gs = 36;
  for (let x = 0; x < w; x += gs) {
    for (let y = 0; y < h; y += gs) {
      const n = Math.sin(x * 0.012 + t * 0.6) * Math.cos(y * 0.012 + t * 0.4);
      if (n > 0.72) {
        const a = ((n - 0.72) * 0.35).toFixed(3);
        c.fillStyle = `rgba(${gc},${a})`;
        c.fillRect(x + gs * 0.3, y + gs * 0.3, gs * 0.4, gs * 0.4);
      }
    }
  }
}

/* ── Studio：暖光 + 几何 ── */
function decorStudio(c: CanvasRenderingContext2D, w: number, h: number, t: number) {
  const cx0 = w / 2, cy0 = h / 2;
  const r = Math.max(1, 300 + Math.sin(t * 0.5) * 50);
  const g = c.createRadialGradient(cx0, cy0, 0, cx0, cy0, r);
  g.addColorStop(0, 'rgba(99,102,241,0.06)');
  g.addColorStop(1, 'rgba(99,102,241,0)');
  c.fillStyle = g;
  c.fillRect(cx0 - r, cy0 - r, r * 2, r * 2);

  c.save(); c.globalAlpha = 0.03; c.strokeStyle = '#6366f1'; c.lineWidth = 0.4;
  for (let i = 0; i < 8; i++) {
    const a = t * 0.08 + i * Math.PI / 4;
    const len = Math.min(w, h) * 0.35;
    c.beginPath(); c.moveTo(cx0, cy0);
    c.lineTo(cx0 + Math.cos(a) * len, cy0 + Math.sin(a) * len); c.stroke();
  }
  c.restore();
}
