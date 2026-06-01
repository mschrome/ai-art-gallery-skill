export function onRequestGet() {
  return new Response(JSON.stringify({
    brand: 'Lumina Studio',
    tagline: 'Where imagination becomes creation.',
    floors: [
      { theme: 'cyberpunk', badge: 'Cyberpunk Digital', title: 'Neon Dreams & Digital Realities', subtitle: "AI-generated visions of tomorrow's aesthetics" },
      { theme: 'anime', badge: 'Anime Illustration', title: 'Characters & Worlds Reimagined', subtitle: 'From concept art to full illustrations, powered by imagination' },
      { theme: 'ink', badge: 'Eastern Ink', title: 'Where Tradition Meets Algorithm', subtitle: 'AI interprets the spirit of Eastern art traditions' },
      { theme: 'pixel', badge: 'Pixel Art', title: '8-Bit Worlds, Infinite Stories', subtitle: 'Retro aesthetics remastered by artificial intelligence' },
      { theme: 'studio', badge: 'Creative Studio', title: "Your Vision, AI's Canvas", subtitle: 'Choose a style, describe your idea, and watch it come to life' },
    ],
  }), {
    headers: { 'Content-Type': 'application/json' },
  });
}
