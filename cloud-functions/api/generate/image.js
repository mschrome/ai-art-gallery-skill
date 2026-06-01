export async function onRequestPost(context) {
  const body = await context.request.json();
  const { prompt, style } = body;

  const id = `gen-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const seed = Math.floor(Math.random() * 10000);

  return new Response(JSON.stringify({
    id,
    title: (prompt || 'Untitled').slice(0, 30),
    creator: '@you',
    tool: 'Image Gen',
    credits: 5,
    floor: style || 'cyberpunk',
    seed,
  }), {
    status: 201,
    headers: { 'Content-Type': 'application/json' },
  });
}
