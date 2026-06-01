export function onRequestGet() {
  return new Response(JSON.stringify({ balance: 100, visitorId: 'visitor-default' }), {
    headers: { 'Content-Type': 'application/json' },
  });
}
