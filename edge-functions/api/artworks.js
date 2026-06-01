const ARTWORKS = [
  // Floor 1 — Cyberpunk
  { id: 'cyber-1', title: 'Neon Metropolis', creator: '@cipher', tool: 'Image Gen', credits: 5, floor: 'cyberpunk', seed: 101 },
  { id: 'cyber-2', title: 'Chrome Sentinel', creator: '@dataflux', tool: 'Image Gen', credits: 5, floor: 'cyberpunk', seed: 202 },
  { id: 'cyber-3', title: 'Holographic Drift', creator: '@neonwave', tool: 'Style Transfer', credits: 3, floor: 'cyberpunk', seed: 303 },
  { id: 'cyber-4', title: 'Circuit Blossom', creator: '@bytecraft', tool: 'Image Gen', credits: 5, floor: 'cyberpunk', seed: 404 },
  { id: 'cyber-5', title: 'Digital Requiem', creator: '@nullptr', tool: 'Enhance', credits: 4, floor: 'cyberpunk', seed: 505 },
  { id: 'cyber-6', title: 'Quantum Veil', creator: '@synthia', tool: 'Image Gen', credits: 5, floor: 'cyberpunk', seed: 606 },
  { id: 'cyber-7', title: 'Pulse Network', creator: '@gridrunner', tool: 'Batch', credits: 8, floor: 'cyberpunk', seed: 707 },
  { id: 'cyber-8', title: 'Zero Point', creator: '@cipher', tool: 'Image Gen', credits: 5, floor: 'cyberpunk', seed: 808 },

  // Floor 2 — Anime
  { id: 'anime-1', title: 'Sakura Guardian', creator: '@miyabi', tool: 'Image Gen', credits: 5, floor: 'anime', seed: 111 },
  { id: 'anime-2', title: 'Twilight Mage', creator: '@senbon', tool: 'Style Transfer', credits: 3, floor: 'anime', seed: 222 },
  { id: 'anime-3', title: 'Mecha Blossom', creator: '@shiron', tool: 'Image Gen', credits: 5, floor: 'anime', seed: 333 },
  { id: 'anime-4', title: 'Spirit Fox', creator: '@kagura', tool: 'Image Gen', credits: 5, floor: 'anime', seed: 444 },
  { id: 'anime-5', title: 'Starfall Knight', creator: '@ryuusei', tool: 'Enhance', credits: 4, floor: 'anime', seed: 555 },
  { id: 'anime-6', title: 'Ocean Priestess', creator: '@umiart', tool: 'Image Gen', credits: 5, floor: 'anime', seed: 666 },
  { id: 'anime-7', title: 'Crystal Dragon', creator: '@tiamat', tool: 'Batch', credits: 8, floor: 'anime', seed: 777 },
  { id: 'anime-8', title: 'Dreamwalker', creator: '@yume', tool: 'Image Gen', credits: 5, floor: 'anime', seed: 888 },

  // Floor 3 — Ink
  { id: 'ink-1', title: 'Misty Peaks', creator: '@shanren', tool: 'Image Gen', credits: 5, floor: 'ink', seed: 1001 },
  { id: 'ink-2', title: 'Crimson Sparrow', creator: '@mozhai', tool: 'Style Transfer', credits: 3, floor: 'ink', seed: 2002 },
  { id: 'ink-3', title: 'Bamboo Wind', creator: '@linqing', tool: 'Image Gen', credits: 5, floor: 'ink', seed: 3003 },
  { id: 'ink-4', title: 'Jade Valley', creator: '@cangshi', tool: 'Image Gen', credits: 5, floor: 'ink', seed: 4004 },
  { id: 'ink-5', title: 'Ink Lotus', creator: '@bimo', tool: 'Enhance', credits: 4, floor: 'ink', seed: 5005 },
  { id: 'ink-6', title: 'Cloud Pavilion', creator: '@yunke', tool: 'Image Gen', credits: 5, floor: 'ink', seed: 6006 },
  { id: 'ink-7', title: 'Autumn Hermitage', creator: '@qiushan', tool: 'Batch', credits: 8, floor: 'ink', seed: 7007 },
  { id: 'ink-8', title: 'Dragon Vein', creator: '@longmai', tool: 'Image Gen', credits: 5, floor: 'ink', seed: 8008 },

  // Floor 4 — Pixel
  { id: 'pixel-1', title: 'Pixel Kingdom', creator: '@8bitking', tool: 'Image Gen', credits: 5, floor: 'pixel', seed: 1010 },
  { id: 'pixel-2', title: 'Dungeon Crawl', creator: '@pixeldan', tool: 'Image Gen', credits: 5, floor: 'pixel', seed: 2020 },
  { id: 'pixel-3', title: 'Space Invader X', creator: '@retromax', tool: 'Style Transfer', credits: 3, floor: 'pixel', seed: 3030 },
  { id: 'pixel-4', title: 'Cyber Runner', creator: '@neonbyte', tool: 'Image Gen', credits: 5, floor: 'pixel', seed: 4040 },
  { id: 'pixel-5', title: 'Dragon Quest', creator: '@oldschool', tool: 'Enhance', credits: 4, floor: 'pixel', seed: 5050 },
  { id: 'pixel-6', title: 'Arcade Paradise', creator: '@coinop', tool: 'Image Gen', credits: 5, floor: 'pixel', seed: 6060 },
  { id: 'pixel-7', title: 'Glitch Garden', creator: '@bugfix', tool: 'Batch', credits: 8, floor: 'pixel', seed: 7070 },
  { id: 'pixel-8', title: 'Boss Fight', creator: '@gameover', tool: 'Image Gen', credits: 5, floor: 'pixel', seed: 8080 },
];

export function onRequestGet() {
  return new Response(JSON.stringify(ARTWORKS), {
    headers: { 'Content-Type': 'application/json' },
  });
}
