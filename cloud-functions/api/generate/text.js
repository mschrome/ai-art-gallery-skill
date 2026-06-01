export async function onRequestPost(context) {
  const body = await context.request.json();
  const { prompt } = body;

  return new Response(JSON.stringify({
    id: `txt-${Date.now()}`,
    text: `Generated text based on: "${(prompt || '').slice(0, 50)}..."`,
    model: 'Lumina-Text-v1',
    tokens: 128,
  }), {
    status: 201,
    headers: { 'Content-Type': 'application/json' },
  });
}
