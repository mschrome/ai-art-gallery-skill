import type { Artwork } from '../types';

export const artworks: Artwork[] = [
  // ── Floor 1 — Cyberpunk ──
  { id: 'cyber-1', title: 'Cyber Sakura Warrior', creator: 'dreamybot', tool: 'Image Gen', credits: 5, floor: 'cyberpunk', seed: 101, heightRatio: 1.78, image: '/cyber-1.png',
    description: 'A striking fusion of cyberpunk aesthetics and traditional Japanese beauty, featuring a female warrior with silver-red hair and advanced tech enhancements, set against a backdrop of falling cherry blossoms.' },
  { id: 'cyber-2', title: 'Ink Sorcerer', creator: 'dreamybot', tool: 'Style Transfer', credits: 3, floor: 'cyberpunk', seed: 202, heightRatio: 1.22, image: '/cyber-2.png',
    description: 'A mystical figure blending ancient Chinese ink wash painting techniques with steampunk elements, wielding a magical staff that bridges past and future.' },
  { id: 'cyber-3', title: 'Celestial Mechanic', creator: 'dreamybot', tool: 'Image Gen', credits: 5, floor: 'cyberpunk', seed: 303, heightRatio: 0.72, image: '/cyber-3.png',
    description: 'An ethereal being seated on a floating platform, merging classical Eastern mythology with advanced robotics, holding a staff adorned with a phoenix emblem.' },
  { id: 'cyber-4', title: 'Sound Reaper', creator: 'dreamybot', tool: 'Enhance', credits: 4, floor: 'cyberpunk', seed: 404, heightRatio: 1.1, image: '/cyber-4.png',
    description: 'A skeletal DJ warrior commanding cosmic energy through a boombox weapon, set against a dystopian cityscape where music becomes magic.' },

  // ── Floor 2 — Anime ──
  { id: 'anime-1', title: 'Green Heights Melody', creator: 'dreamybot', tool: 'Image Gen', credits: 5, floor: 'anime', seed: 111, heightRatio: 1.78, image: '/anime-1.png',
    description: 'A serene figure stands atop a rusted structure, headphones framing her as city and sky merge—where urban energy meets nature\'s calm.' },
  { id: 'anime-2', title: 'Urban Emerald Whisper', creator: 'dreamybot', tool: 'Style Transfer', credits: 3, floor: 'anime', seed: 222, heightRatio: 1.3, image: '/anime-2.png',
    description: 'A mysterious green-haired figure wraps in a trench coat, glowing scarf contrasting neon-lit streets—urban solitude with a touch of magic.' },
  { id: 'anime-3', title: 'Blue Meadow Dreamer', creator: 'dreamybot', tool: 'Image Gen', credits: 5, floor: 'anime', seed: 333, heightRatio: 0.85, image: '/anime-3.png',
    description: 'A gentle soul lies in a sun-dappled meadow, book in hand, as flowers and light dance around her—pure, dreamlike tranquility.' },
  { id: 'anime-4', title: 'Rainy Window Comfort', creator: 'dreamybot', tool: 'Image Gen', credits: 5, floor: 'anime', seed: 444, heightRatio: 1.0, image: '/anime-4.png',
    description: 'A blue-haired girl cradles a cat by a rain-streaked window, warmth glowing through the storm—quiet solace in a rainy moment.' },

  // ── Floor 3 — Ink ──
  { id: 'ink-1', title: 'Peony Paradise', creator: 'dreamybot', tool: 'Image Gen', credits: 5, floor: 'ink', seed: 1001, heightRatio: 1.78, image: '/ink-1.png',
    description: 'A vibrant traditional Chinese landscape with grand pavilions, blooming peonies, and a deer amidst swirling clouds—where nature and architecture dance in harmony.' },
  { id: 'ink-2', title: 'Golden Stream Journey', creator: 'dreamybot', tool: 'Style Transfer', credits: 3, floor: 'ink', seed: 2002, heightRatio: 1.22, image: '/ink-2.png',
    description: 'A serene scene of a winding golden river leading to glowing pavilions, with a deer and willow tree framing the misty, dreamlike path.' },
  { id: 'ink-3', title: 'Flame River Sanctuary', creator: 'dreamybot', tool: 'Image Gen', credits: 5, floor: 'ink', seed: 3003, heightRatio: 0.78, image: '/ink-3.png',
    description: 'A dynamic composition of cascading waterfalls, fiery clouds, and a golden deer, blending energy and tranquility in a mythical sanctuary.' },
  { id: 'ink-4', title: 'Rainbow Path of Deer', creator: 'dreamybot', tool: 'Image Gen', credits: 5, floor: 'ink', seed: 4004, heightRatio: 1.0, image: '/ink-4.png',
    description: 'Two deer traverse a swirling rainbow river, with ancient pavilions and a gnarled pine tree rising above misty mountains—nature\'s vivid tapestry.' },

  // ── Floor 4 — Pixel ──
  { id: 'pixel-1', title: 'Emerald Citadel of Shadows', creator: 'dreamybot', tool: 'Image Gen', credits: 5, floor: 'pixel', seed: 1010, heightRatio: 1.78, image: '/pixel-1.png',
    description: 'A pixel-art gothic castle looms under a stormy sky, with glowing green windows, a lightning-struck spire, and skeletal guards lining the walls.' },
  { id: 'pixel-2', title: 'Pixel Pumpkin Witch Ride', creator: 'dreamybot', tool: 'Image Gen', credits: 5, floor: 'pixel', seed: 2020, heightRatio: 1.0, image: '/pixel-2.png',
    description: 'A cheerful witch rides a giant jack-o\'-lantern through a candy-filled, bat-dotted Halloween night, with a whimsical castle in the background.' },
  { id: 'pixel-3', title: 'Nightmare Cavalier', creator: 'dreamybot', tool: 'Style Transfer', credits: 3, floor: 'pixel', seed: 3030, heightRatio: 0.74, image: '/pixel-3.png',
    description: 'A skeletal figure on a ghostly steed rides through a moonlit, misty landscape, evoking an eerie, pixel-perfect dark fantasy.' },
  { id: 'pixel-4', title: 'Candy Cauldron Witch', creator: 'dreamybot', tool: 'Image Gen', credits: 5, floor: 'pixel', seed: 4040, heightRatio: 1.1, image: '/pixel-4.png',
    description: 'A young witch stirs a bubbling cauldron of colorful candies, surrounded by pumpkins and a playful ghost, in a vibrant pixel-art Halloween scene.' },
];
