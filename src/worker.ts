import { handleQuoteRequest, type QuoteEnv } from './lib/quote-handler';

interface WorkerEnv extends QuoteEnv {
  ASSETS: Fetcher;
}

const CSP_HEADER = [
  "default-src 'self'",
  "script-src 'self' https://challenges.cloudflare.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https://*.tile.openstreetmap.org",
  "font-src 'self'",
  "connect-src 'self' https://challenges.cloudflare.com",
  'frame-src https://www.openstreetmap.org https://maps.google.com https://www.google.com https://challenges.cloudflare.com',
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  'upgrade-insecure-requests',
].join('; ');

function applySecurityHeaders(response: Response, url: URL): Response {
  const headers = new Headers(response.headers);
  const ct = (headers.get('content-type') || '').toLowerCase();

  if (ct.startsWith('text/html')) {
    headers.set('Content-Type', 'text/html; charset=utf-8');
  }

  headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload');
  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('X-Frame-Options', 'DENY');
  headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=(), usb=()');
  headers.set('Cross-Origin-Opener-Policy', 'same-origin');
  headers.set('Cross-Origin-Resource-Policy', 'same-origin');
  headers.set('Content-Security-Policy', CSP_HEADER);

  if (url.hostname.toLowerCase().endsWith('.workers.dev')) {
    headers.set('X-Robots-Tag', 'noindex, nofollow');
  }

  const body =
    response.status === 204 || response.status === 304 ? null : response.body;

  return new Response(body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/api/quote') {
      const apiRes = await handleQuoteRequest(request, env);
      if (url.hostname.toLowerCase().endsWith('.workers.dev')) {
        const headers = new Headers(apiRes.headers);
        headers.set('X-Robots-Tag', 'noindex, nofollow');
        return new Response(apiRes.body, {
          status: apiRes.status,
          statusText: apiRes.statusText,
          headers,
        });
      }
      return apiRes;
    }

    const assetRes = await env.ASSETS.fetch(request);
    const contentType = (assetRes.headers.get('content-type') || '').toLowerCase();

    // Inject runtime PUBLIC_TURNSTILE_SITE_KEY into static HTML when configured in Worker env.
    if (contentType.startsWith('text/html') && env.PUBLIC_TURNSTILE_SITE_KEY) {
      const siteKey = env.PUBLIC_TURNSTILE_SITE_KEY;
      const rewritten = new HTMLRewriter()
        .on('#quote-form', {
          element(el) {
            el.setAttribute('data-turnstile-sitekey', siteKey);
          },
        })
        .on('#turnstile-slot', {
          element(el) {
            el.setAttribute('data-sitekey', siteKey);
            el.removeAttribute('hidden');
          },
        })
        .transform(assetRes);
      return applySecurityHeaders(rewritten, url);
    }

    return applySecurityHeaders(assetRes, url);
  },
} satisfies ExportedHandler<WorkerEnv>;
