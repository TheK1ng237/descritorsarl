import { NextResponse } from 'next/server';

const apiBase =
  process.env.BACKEND_API_URL?.replace(/\/+$/, '') || 'http://localhost:3001/api/v1';
const hopByHopHeaders = new Set([
  'connection',
  'keep-alive',
  'proxy-authenticate',
  'proxy-authorization',
  'te',
  'trailer',
  'transfer-encoding',
  'upgrade',
  'content-encoding',
  'content-length',
]);

function scopeCookieToFrontend(cookie: string): string {
  const scoped = cookie
    .replace(/;\s*domain=[^;]*/gi, '')
    .replace(/;\s*path=[^;]*/i, '; Path=/');
  return /;\s*path=/i.test(scoped) ? scoped : `${scoped}; Path=/`;
}

async function proxy(
  request: Request,
  context: { params: { path: string[] } },
) {
  const pathname = context.params.path.map(encodeURIComponent).join('/');
  const incomingUrl = new URL(request.url);
  const headers = new Headers();
  for (const name of ['accept', 'content-type', 'cookie', 'authorization']) {
    const value = request.headers.get(name);
    if (value) headers.set(name, value);
  }

  let upstream: Response;
  try {
    upstream = await fetch(`${apiBase}/${pathname}${incomingUrl.search}`, {
      method: request.method,
      headers,
      body: ['GET', 'HEAD'].includes(request.method) ? undefined : await request.arrayBuffer(),
      credentials: 'include',
      cache: 'no-store',
      redirect: 'manual',
    });
  } catch {
    return NextResponse.json(
      { success: false, error: 'Backend API is unavailable.' },
      { status: 502 },
    );
  }

  const responseHeaders = new Headers();
  upstream.headers.forEach((value, name) => {
    if (name !== 'set-cookie' && !hopByHopHeaders.has(name.toLowerCase())) {
      responseHeaders.append(name, value);
    }
  });
  const getSetCookie = (upstream.headers as Headers & { getSetCookie?: () => string[] }).getSetCookie;
  const cookies = getSetCookie ? getSetCookie.call(upstream.headers) : [];
  for (const cookie of cookies) {
    responseHeaders.append('set-cookie', scopeCookieToFrontend(cookie));
  }
  if (!cookies.length) {
    const cookie = upstream.headers.get('set-cookie');
    if (cookie) responseHeaders.set('set-cookie', scopeCookieToFrontend(cookie));
  }

  return new Response(upstream.body, {
    status: upstream.status,
    statusText: upstream.statusText,
    headers: responseHeaders,
  });
}

export const GET = proxy;
export const POST = proxy;
export const PUT = proxy;
export const PATCH = proxy;
export const DELETE = proxy;
