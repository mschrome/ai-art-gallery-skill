export const config = {
  matcher: ['/api/:path*'],
};

export function middleware(context) {
  const { request, next } = context;
  const url = new URL(request.url);

  // CORS headers for API routes
  if (url.pathname.startsWith('/api/')) {
    // Handle preflight
    if (request.method === 'OPTIONS') {
      return new Response(null, {
        status: 204,
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type, Authorization',
          'Access-Control-Max-Age': '86400',
        },
      });
    }

    return next({
      headers: {
        'x-request-id': crypto.randomUUID(),
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      },
    });
  }

  return next();
}
