import type { Artwork, CreditsBalance, SiteContent } from '../types';
import { artworks as fallbackArtworks } from '../data/artworks';

async function fetchApi<T>(url: string, fallback: T): Promise<T> {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`API error: ${res.status}`);
    return await res.json();
  } catch {
    return fallback;
  }
}

export async function fetchArtworks(): Promise<Artwork[]> {
  return fetchApi<Artwork[]>('/api/artworks', fallbackArtworks);
}

export async function fetchCredits(): Promise<CreditsBalance> {
  return fetchApi<CreditsBalance>('/api/credits', { balance: 100, visitorId: 'local-visitor' });
}

export async function fetchSiteContent(): Promise<SiteContent> {
  return fetchApi<SiteContent>('/api/site-content', {
    brand: 'DreamyBot Studio',
    tagline: 'Where imagination becomes creation.',
    floors: [
      { theme: 'cyberpunk', badge: 'Cyberpunk Digital', title: 'Neon Dreams & Digital Realities', subtitle: 'AI-generated visions of tomorrow\'s aesthetics' },
      { theme: 'anime', badge: 'Anime Illustration', title: 'Characters & Worlds Reimagined', subtitle: 'From concept art to full illustrations, powered by imagination' },
      { theme: 'ink', badge: 'Eastern Ink', title: 'Where Tradition Meets Algorithm', subtitle: 'AI interprets the spirit of Eastern art traditions' },
      { theme: 'pixel', badge: 'Pixel Art', title: '8-Bit Worlds, Infinite Stories', subtitle: 'Retro aesthetics remastered by artificial intelligence' },
      { theme: 'studio', badge: 'Creative Studio', title: 'Your Vision, AI\'s Canvas', subtitle: 'Choose a style, describe your idea, and watch it come to life' },
    ],
  });
}

export async function generateImage(prompt: string, style: string): Promise<Artwork> {
  try {
    const res = await fetch('/api/generate/image', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt, style }),
    });
    if (!res.ok) throw new Error('Generate failed');
    return await res.json();
  } catch {
    const id = `gen-${Date.now()}`;
    return {
      id,
      title: prompt.slice(0, 30) || 'Untitled',
      creator: '@you',
      tool: 'Image Gen' as const,
      credits: 5,
      floor: style as Artwork['floor'],
      seed: Math.floor(Math.random() * 10000),
    };
  }
}
