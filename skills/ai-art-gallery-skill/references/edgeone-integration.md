# EdgeOne Pages Integration — AI Art Gallery

## Edge Functions (V8 Runtime)

CRITICAL: Edge Functions run on **V8 runtime**, NOT Node.js. Never use:
- `Response.json()` — NOT available
- Node.js built-in modules (`fs`, `path`, `crypto`)
- npm packages

Use instead:
```javascript
new Response(JSON.stringify(data), {
  headers: { 'Content-Type': 'application/json' }
})
```

### health.js

```javascript
// edge-functions/api/health.js
export function onRequest() {
  return new Response(JSON.stringify({ ok: true }), {
    headers: { 'Content-Type': 'application/json' }
  });
}
```

### artworks.js

```javascript
// edge-functions/api/artworks.js
export function onRequest() {
  const artworks = [
    // ... all 16 artworks data
  ];
  
  const grouped = {
    cyberpunk: artworks.filter(a => a.floor === 'cyberpunk'),
    anime: artworks.filter(a => a.floor === 'anime'),
    ink: artworks.filter(a => a.floor === 'ink'),
    pixel: artworks.filter(a => a.floor === 'pixel'),
  };
  
  return new Response(JSON.stringify(grouped), {
    headers: { 'Content-Type': 'application/json' }
  });
}
```

### credits.js

```javascript
// edge-functions/api/credits.js
export function onRequest() {
  return new Response(JSON.stringify({
    balance: 100,
    total: 200,
    used: 100
  }), {
    headers: { 'Content-Type': 'application/json' }
  });
}
```

### site-content.js

```javascript
// edge-functions/api/site-content.js
export function onRequest() {
  return new Response(JSON.stringify({
    brand: 'DreamyBot Studio',
    tagline: 'Where imagination becomes reality',
    floors: [
      { theme: 'hero', badge: 'Hero', title: 'Welcome' },
      { theme: 'cyberpunk', badge: 'Cyberpunk Digital', title: 'Neon Dreams & Digital Realities' },
      { theme: 'anime', badge: 'Anime Illustration', title: 'Characters & Worlds Reimagined' },
      { theme: 'ink', badge: 'Eastern Ink', title: 'Where Tradition Meets Algorithm' },
      { theme: 'pixel', badge: 'Pixel Art', title: '8-Bit Worlds, Infinite Stories' },
      { theme: 'studio', badge: 'Creative Studio', title: 'Your Vision, AI\'s Canvas' },
    ]
  }), {
    headers: { 'Content-Type': 'application/json' }
  });
}
```

## KV Storage

### Schema

| Key | Value | TTL |
|-----|-------|-----|
| `gallery:all` | JSON array of all artworks | 300s |
| `credits:visitor:{id}` | JSON credit balance | 60s |

### Access Pattern

KV is accessed as a **global variable**, NOT through `context.env`:

```javascript
// ✅ Correct
const cached = await GALLERY_KV.get('gallery:all');

// ❌ Wrong
const cached = await context.env.GALLERY_KV.get('gallery:all');
```

### Setup Steps

1. Enable KV in EdgeOne Pages console
2. Create a namespace (e.g., `GALLERY_KV`)
3. Bind the namespace to the project
4. Access as a global variable in Edge Functions

### Caching Pattern

```javascript
export async function onRequest() {
  // Try KV cache first
  const cached = await GALLERY_KV.get('gallery:all', 'text');
  if (cached) {
    return new Response(cached, {
      headers: { 'Content-Type': 'application/json', 'X-Cache': 'HIT' }
    });
  }
  
  // Cache miss — generate data
  const data = generateArtworksData();
  await GALLERY_KV.put('gallery:all', JSON.stringify(data), { expirationTtl: 300 });
  
  return new Response(JSON.stringify(data), {
    headers: { 'Content-Type': 'application/json', 'X-Cache': 'MISS' }
  });
}
```

## Cloud Functions (Node.js Runtime)

### generate/image.js

```javascript
// cloud-functions/api/generate/image.js
export default async function onRequest(ctx) {
  if (ctx.request.method !== 'POST') {
    return new Response('Method not allowed', { status: 405 });
  }
  
  const body = await ctx.request.json();
  const { style, prompt } = body;
  
  // Mock AI generation
  const result = {
    id: `gen-${Date.now()}`,
    title: prompt.slice(0, 40) || 'Untitled',
    creator: 'dreamybot',
    tool: 'Image Gen',
    credits: 5,
    floor: style,
    seed: Math.floor(Math.random() * 10000),
    heightRatio: [0.72, 0.85, 1.0, 1.1, 1.22, 1.3, 1.78][Math.floor(Math.random() * 7)],
    description: `AI-generated ${style} artwork: ${prompt}`,
    createdAt: new Date().toISOString(),
  };
  
  return new Response(JSON.stringify(result), {
    headers: { 'Content-Type': 'application/json' }
  });
}
```

### payment/checkout.js

```javascript
// cloud-functions/api/payment/checkout.js
export default async function onRequest(ctx) {
  const result = {
    sessionId: `cs_${Date.now()}`,
    status: 'created',
    amount: 9.99,
    currency: 'usd',
    credits: 100,
  };
  
  return new Response(JSON.stringify(result), {
    headers: { 'Content-Type': 'application/json' }
  });
}
```

## Middleware

```javascript
// middleware.js — V8 runtime (lightweight only)
export default function middleware(request) {
  const url = new URL(request.url);
  
  // CORS headers for API routes
  if (url.pathname.startsWith('/api/')) {
    const response = fetch(request);
    return response.then(res => {
      const newRes = new Response(res.body, res);
      newRes.headers.set('Access-Control-Allow-Origin', '*');
      newRes.headers.set('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
      newRes.headers.set('Access-Control-Allow-Headers', 'Content-Type');
      newRes.headers.set('X-Request-Id', crypto.randomUUID());
      return newRes;
    });
  }
  
  return fetch(request);
}
```

## edgeone.json

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist"
}
```

## Frontend API Integration

Use `@tanstack/react-query` with mock fallback:

```typescript
// src/lib/api.ts
const API_BASE = '/api';

export async function fetchArtworks() {
  try {
    const res = await fetch(`${API_BASE}/artworks`);
    if (!res.ok) throw new Error('API error');
    return await res.json();
  } catch {
    // Fallback to local data
    return artworks;
  }
}

export async function fetchCredits() {
  try {
    const res = await fetch(`${API_BASE}/credits`);
    if (!res.ok) throw new Error('API error');
    return await res.json();
  } catch {
    return { balance: 100, total: 200, used: 100 };
  }
}
```

## Local Development

```bash
# Required before any edgeone command
export PAGES_SOURCE=skills

# Start local dev (serves everything on http://localhost:8088/)
edgeone pages dev

# ⚠️ NEVER set edgeone pages dev as devCommand in package.json or edgeone.json
```

## Deployment

Use the `edgeone-pages-deploy` skill for deployment:

```bash
export PAGES_SOURCE=skills
edgeone pages deploy
```
