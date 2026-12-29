export interface RateLimiterBinding {
  limit(options: { key: string }): Promise<{ success: boolean }>;
}

export interface QuoteEnv {
  ENVIRONMENT?: string;
  ALLOW_DEV_ORIGINS?: string;
  SITE_ORIGIN?: string;
  ALLOWED_TURNSTILE_HOSTS?: string;
  PUBLIC_TURNSTILE_SITE_KEY?: string;
  TURNSTILE_SECRET_KEY?: string;
  RESEND_API_KEY?: string;
  QUOTE_TO_EMAIL?: string;
  QUOTE_FROM_EMAIL?: string;
  QUOTE_RATE_LIMITER?: RateLimiterBinding;
}

interface QuotePayload {
  lang?: unknown;
  name?: unknown;
  phone?: unknown;
  email?: unknown;
  vehicleMakeModel?: unknown;
  vehicleYear?: unknown;
  regOrVin?: unknown;
  category?: unknown;
  message?: unknown;
  privacyAccepted?: unknown;
  marketingOptIn?: unknown;
  website?: unknown;
  turnstileToken?: unknown;
}

export const MAX_BODY_BYTES = 16 * 1024; // 16 KB strict cap

const ALLOWED_LANGS = new Set(['et', 'en', 'ru']);
const ALLOWED_CATEGORIES = new Set([
  'maintenance',
  'diagnostics',
  'tires',
  'oil',
  'brakes',
  'suspension',
  'clutch',
  'climate',
  'other',
]);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+\d\s().-]{6,30}$/;
const YEAR_RE = /^\d{4}$/;
const PROD_ORIGINS = new Set(['https://www.tsauto.ee', 'https://tsauto.ee']);

export function stripHeaderNewlines(value: string): string {
  return value.replace(/[\r\n\0\x01-\x1F\x7F]+/g, ' ').trim();
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function jsonResponse(
  body: Record<string, unknown>,
  status = 200,
  extraHeaders: Record<string, string> = {}
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      'Cross-Origin-Opener-Policy': 'same-origin',
      'Cross-Origin-Resource-Policy': 'same-origin',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      ...extraHeaders,
    },
  });
}

function isDevOrStaging(env: QuoteEnv): boolean {
  const mode = (env.ENVIRONMENT || 'production').toLowerCase();
  return mode === 'development' || mode === 'staging' || env.ALLOW_DEV_ORIGINS === 'true';
}

export function isAllowedOrigin(originHeader: string | null, env: QuoteEnv): boolean {
  if (!originHeader) return false;
  let parsed: URL;
  try {
    parsed = new URL(originHeader);
  } catch {
    return false;
  }

  const normalized = parsed.origin.toLowerCase();
  if (PROD_ORIGINS.has(normalized)) return true;

  if (env.SITE_ORIGIN) {
    try {
      if (normalized === new URL(env.SITE_ORIGIN).origin.toLowerCase()) {
        return true;
      }
    } catch {
      // Ignore malformed SITE_ORIGIN
    }
  }

  if (isDevOrStaging(env)) {
    if (
      (parsed.protocol === 'http:' || parsed.protocol === 'https:') &&
      (parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1')
    ) {
      return true;
    }
    if (parsed.protocol === 'https:' && parsed.hostname.endsWith('.workers.dev')) {
      return true;
    }
  }

  return false;
}

function getAllowedTurnstileHosts(env: QuoteEnv, requestUrl: URL): Set<string> {
  const hosts = new Set<string>(['www.tsauto.ee', 'tsauto.ee']);
  if (env.SITE_ORIGIN) {
    try {
      hosts.add(new URL(env.SITE_ORIGIN).hostname.toLowerCase());
    } catch {
      // Ignore malformed SITE_ORIGIN
    }
  }
  if (env.ALLOWED_TURNSTILE_HOSTS) {
    for (const h of env.ALLOWED_TURNSTILE_HOSTS.split(',')) {
      const trimmed = h.trim().toLowerCase();
      if (trimmed) hosts.add(trimmed);
    }
  }
  if (isDevOrStaging(env)) {
    hosts.add('localhost');
    hosts.add('127.0.0.1');
    if (requestUrl.hostname.endsWith('.workers.dev')) {
      hosts.add(requestUrl.hostname.toLowerCase());
    }
  }
  return hosts;
}

async function readBoundedText(
  request: Request,
  maxBytes: number
): Promise<{ ok: true; text: string } | { ok: false }> {
  const clHeader = request.headers.get('content-length');
  if (clHeader !== null) {
    const parsedLen = Number(clHeader);
    if (Number.isFinite(parsedLen) && parsedLen > maxBytes) {
      return { ok: false };
    }
  }

  if (!request.body) {
    return { ok: true, text: '' };
  }

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    if (value) {
      total += value.byteLength;
      if (total > maxBytes) {
        try {
          await reader.cancel();
        } catch {
          // Ignore cancel error
        }
        return { ok: false };
      }
      chunks.push(value);
    }
  }

  const merged = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    merged.set(chunk, offset);
    offset += chunk.byteLength;
  }

  return { ok: true, text: new TextDecoder('utf-8').decode(merged) };
}

export interface SanitizedQuote {
  lang: string;
  name: string;
  phone: string;
  email: string;
  vehicleMakeModel: string;
  vehicleYear: string;
  regOrVin: string;
  category: string;
  message: string;
  marketingOptIn: boolean;
}

export function buildQuoteEmail(quote: SanitizedQuote, fromEmail: string, toEmail: string) {
  const safeFrom = stripHeaderNewlines(fromEmail);
  const safeTo = stripHeaderNewlines(toEmail);
  const safeReplyTo = stripHeaderNewlines(quote.email);
  const safeNameHeader = stripHeaderNewlines(quote.name);
  const safeVehicleHeader = stripHeaderNewlines(quote.vehicleMakeModel || quote.regOrVin);
  const subject = stripHeaderNewlines(`Hinnapäring: ${safeVehicleHeader} (${safeNameHeader})`).slice(
    0,
    200
  );

  const text = [
    `New Quote Request (${quote.lang.toUpperCase()})`,
    `Name: ${quote.name}`,
    `Phone: ${quote.phone}`,
    `Email: ${quote.email}`,
    `Vehicle: ${quote.vehicleMakeModel || 'See plate / VIN'}${quote.vehicleYear ? ` (${quote.vehicleYear})` : ''}`,
    `Reg / VIN: ${quote.regOrVin || 'Not provided'}`,
    `Category: ${quote.category}`,
    `Marketing opt-in: ${quote.marketingOptIn ? 'Yes' : 'No'}`,
    '',
    'Message:',
    quote.message,
  ].join('\n');

  const html = [
    '<!doctype html><html><body style="font-family:Arial,sans-serif;color:#15171A;">',
    `<h2>New Quote Request (${escapeHtml(quote.lang.toUpperCase())})</h2>`,
    '<table cellpadding="6" cellspacing="0" border="1" style="border-collapse:collapse;">',
    `<tr><th align="left">Name</th><td>${escapeHtml(quote.name)}</td></tr>`,
    `<tr><th align="left">Phone</th><td>${escapeHtml(quote.phone)}</td></tr>`,
    `<tr><th align="left">Email</th><td>${escapeHtml(quote.email)}</td></tr>`,
    `<tr><th align="left">Vehicle</th><td>${escapeHtml(quote.vehicleMakeModel || 'See plate / VIN')}${quote.vehicleYear ? ` (${escapeHtml(quote.vehicleYear)})` : ''}</td></tr>`,
    `<tr><th align="left">Reg / VIN</th><td>${escapeHtml(quote.regOrVin || 'Not provided')}</td></tr>`,
    `<tr><th align="left">Category</th><td>${escapeHtml(quote.category)}</td></tr>`,
    `<tr><th align="left">Marketing opt-in</th><td>${quote.marketingOptIn ? 'Yes' : 'No'}</td></tr>`,
    '</table>',
    '<h3>Message</h3>',
    `<p style="white-space:pre-wrap;">${escapeHtml(quote.message)}</p>`,
    '</body></html>',
  ].join('');

  return {
    from: `TS Autoteenindus <${safeFrom}>`,
    to: [safeTo],
    reply_to: safeReplyTo,
    subject,
    text,
    html,
  };
}

export async function handleQuoteRequest(
  request: Request,
  env: QuoteEnv,
  fetchImpl: typeof fetch = fetch
): Promise<Response> {
  // 1. Strict HTTP method
  if (request.method !== 'POST') {
    return jsonResponse({ ok: false, error: 'Method not allowed.' }, 405, { Allow: 'POST' });
  }

  // 2. Strict JSON Content-Type (blocks cross-origin form-encoded / multipart CSRF bypasses)
  const contentType = (request.headers.get('content-type') || '').toLowerCase();
  if (!contentType.startsWith('application/json')) {
    return jsonResponse({ ok: false, error: 'Content-Type must be application/json.' }, 415);
  }

  // 3. Explicit Origin allowlist check
  const origin = request.headers.get('origin');
  if (!isAllowedOrigin(origin, env)) {
    return jsonResponse({ ok: false, error: 'Origin not allowed.' }, 403);
  }

  // 4. Edge rate limiting keyed by CF-Connecting-IP
  const clientIp = request.headers.get('cf-connecting-ip') || 'unknown';
  if (env.QUOTE_RATE_LIMITER) {
    try {
      const rate = await env.QUOTE_RATE_LIMITER.limit({ key: clientIp });
      if (!rate.success) {
        return jsonResponse(
          { ok: false, error: 'Too many requests. Please try again later or call +372 5558 2611.' },
          429,
          { 'Retry-After': '60' }
        );
      }
    } catch {
      return jsonResponse(
        { ok: false, error: 'Service temporarily unavailable. Please call +372 5558 2611.' },
        503
      );
    }
  }

  // 5. Hard 16 KB raw payload cap
  const rawBody = await readBoundedText(request, MAX_BODY_BYTES);
  if (!rawBody.ok) {
    return jsonResponse({ ok: false, error: 'Request payload too large.' }, 413);
  }

  let body: QuotePayload;
  try {
    const parsed = JSON.parse(rawBody.text) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return jsonResponse({ ok: false, error: 'Invalid JSON payload.' }, 400);
    }
    body = parsed as QuotePayload;
  } catch {
    return jsonResponse({ ok: false, error: 'Invalid JSON payload.' }, 400);
  }

  // 6. Honeypot rejection
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return jsonResponse({ ok: false, error: 'Invalid submission.' }, 400);
  }
  if (body.website !== undefined && typeof body.website !== 'string') {
    return jsonResponse({ ok: false, error: 'Invalid submission.' }, 400);
  }

  // 7. Strict schema & max-length validation
  const asTrimmedString = (v: unknown): string | null =>
    typeof v === 'string' ? v.trim() : v === undefined || v === null ? '' : null;

  const lang = asTrimmedString(body.lang);
  const name = asTrimmedString(body.name);
  const phone = asTrimmedString(body.phone);
  const email = asTrimmedString(body.email);
  const vehicleMakeModel = asTrimmedString(body.vehicleMakeModel);
  const vehicleYear = asTrimmedString(body.vehicleYear);
  const regOrVin = asTrimmedString(body.regOrVin);
  const category = asTrimmedString(body.category);
  const message = asTrimmedString(body.message);
  const turnstileToken = asTrimmedString(body.turnstileToken);

  if (
    lang === null ||
    name === null ||
    phone === null ||
    email === null ||
    vehicleMakeModel === null ||
    vehicleYear === null ||
    regOrVin === null ||
    category === null ||
    message === null ||
    turnstileToken === null
  ) {
    return jsonResponse({ ok: false, error: 'Invalid field types.' }, 400);
  }

  if (!ALLOWED_LANGS.has(lang)) {
    return jsonResponse({ ok: false, error: 'Unsupported language.' }, 400);
  }
  if (!ALLOWED_CATEGORIES.has(category)) {
    return jsonResponse({ ok: false, error: 'Invalid service category.' }, 400);
  }
  if (name.length < 2 || name.length > 120) {
    return jsonResponse({ ok: false, error: 'Name must be between 2 and 120 characters.' }, 400);
  }
  if (!PHONE_RE.test(phone) || /[\r\n]/.test(phone)) {
    return jsonResponse({ ok: false, error: 'Valid phone number is required.' }, 400);
  }
  if (email.length > 160 || !EMAIL_RE.test(email) || /[\r\n]/.test(email)) {
    return jsonResponse({ ok: false, error: 'Valid email address is required.' }, 400);
  }
  if (vehicleMakeModel.length > 120) {
    return jsonResponse({ ok: false, error: 'Vehicle make/model is too long.' }, 400);
  }
  if (regOrVin.length > 25) {
    return jsonResponse({ ok: false, error: 'Registration plate or VIN is too long.' }, 400);
  }
  if (vehicleYear.length > 0 && !YEAR_RE.test(vehicleYear)) {
    return jsonResponse({ ok: false, error: 'Vehicle year must be 4 digits.' }, 400);
  }
  if (vehicleMakeModel.length < 2 && regOrVin.length < 3) {
    return jsonResponse(
      { ok: false, error: 'Vehicle make/model or registration plate / VIN is required.' },
      400
    );
  }
  if (message.length < 10 || message.length > 3000) {
    return jsonResponse(
      { ok: false, error: 'Message must be between 10 and 3000 characters.' },
      400
    );
  }
  if (body.privacyAccepted !== true) {
    return jsonResponse({ ok: false, error: 'Privacy policy acknowledgment is required.' }, 400);
  }

  // 8. Fail-closed Cloudflare Turnstile verification
  const devBypassAllowed = (env.ENVIRONMENT || '').toLowerCase() === 'development';
  if (!env.TURNSTILE_SECRET_KEY) {
    if (!devBypassAllowed) {
      return jsonResponse(
        { ok: false, error: 'Security verification is unavailable. Please call +372 5558 2611.' },
        503
      );
    }
  } else {
    if (!turnstileToken || turnstileToken.length > 2048) {
      return jsonResponse({ ok: false, error: 'Security verification required.' }, 400);
    }

    let verifyData: { success?: boolean; hostname?: string };
    try {
      const verifyRes = await fetchImpl(
        'https://challenges.cloudflare.com/turnstile/v0/siteverify',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams({
            secret: env.TURNSTILE_SECRET_KEY,
            response: turnstileToken,
            remoteip: clientIp === 'unknown' ? '' : clientIp,
          }),
        }
      );
      if (!verifyRes.ok) {
        return jsonResponse({ ok: false, error: 'Security verification failed.' }, 403);
      }
      verifyData = (await verifyRes.json()) as { success?: boolean; hostname?: string };
    } catch {
      return jsonResponse({ ok: false, error: 'Security verification failed.' }, 503);
    }

    const reqUrl = new URL(request.url);
    const allowedHosts = getAllowedTurnstileHosts(env, reqUrl);
    const verifiedHost = (verifyData.hostname || '').toLowerCase();

    if (verifyData.success !== true || !allowedHosts.has(verifiedHost)) {
      return jsonResponse({ ok: false, error: 'Security verification failed.' }, 403);
    }
  }

  // 9. Build sanitized email payload (CRLF-stripped headers + HTML-escaped body)
  const toEmail = env.QUOTE_TO_EMAIL || 'tsautoteenindus@gmail.com';
  const fromEmail = env.QUOTE_FROM_EMAIL || 'no-reply@tsauto.ee';
  const emailPayload = buildQuoteEmail(
    {
      lang,
      name,
      phone,
      email,
      vehicleMakeModel,
      vehicleYear,
      regOrVin,
      category,
      message,
      marketingOptIn: body.marketingOptIn === true,
    },
    fromEmail,
    toEmail
  );

  if (env.RESEND_API_KEY) {
    try {
      const mailRes = await fetchImpl('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(emailPayload),
      });

      if (!mailRes.ok) {
        return jsonResponse(
          { ok: false, error: 'Email delivery failed. Please call +372 5558 2611.' },
          502
        );
      }

      return jsonResponse({ ok: true, delivered: true });
    } catch {
      return jsonResponse(
        { ok: false, error: 'Email delivery failed. Please call +372 5558 2611.' },
        502
      );
    }
  }

  // shortcut: logs metadata when RESEND_API_KEY is unset; set secret in Cloudflare dashboard for live email delivery.
  console.log(
    '[quote-submission]',
    JSON.stringify({
      toEmail: stripHeaderNewlines(toEmail),
      category,
      lang,
    })
  );
  return jsonResponse({ ok: true, delivered: false });
}
