export type FloorTheme = 'cyberpunk' | 'anime' | 'ink' | 'pixel' | 'studio';

export type ToolType = 'Image Gen' | 'Style Transfer' | 'Enhance' | 'Batch';

export interface Artwork {
  id: string;
  title: string;
  creator: string;
  tool: ToolType;
  credits: number;
  floor: FloorTheme;
  seed: number;
  description?: string;
  /** height / width ratio — default 16/9 ≈ 1.78 for 9:16 portrait */
  heightRatio?: number;
  /** real image path, e.g. /cyber-1.png */
  image?: string;
}

export interface FloorData {
  theme: FloorTheme;
  badge: string;
  title: string;
  subtitle: string;
  artworks: Artwork[];
}

export interface SiteContent {
  brand: string;
  tagline: string;
  floors: FloorMeta[];
}

export interface FloorMeta {
  theme: FloorTheme;
  badge: string;
  title: string;
  subtitle: string;
}

export interface CreditsBalance {
  balance: number;
  visitorId: string;
}

export interface GenerationParams {
  model: string;
  steps: number;
  style: string;
  seed: number;
}
