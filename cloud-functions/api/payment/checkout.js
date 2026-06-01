export async function onRequestPost(context) {
  const body = await context.request.json();
  const { credits = 10 } = body;

  return new Response(JSON.stringify({
    sessionId: `checkout-${Date.now()}`,
    amount: credits,
    currency: 'credits',
    status: 'pending',
    paymentUrl: '#',
  }), {
    status: 201,
    headers: { 'Content-Type': 'application/json' },
  });
}
