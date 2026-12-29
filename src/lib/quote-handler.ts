export interface QuoteEnv {
  RESEND_API_KEY?: string;
  QUOTE_TO_EMAIL?: string;
  QUOTE_FROM_EMAIL?: string;
  TURNSTILE_SECRET_KEY?: string;
}

interface QuotePayload {
  lang?: string;
  name?: string;
  phone?: string;
  email?: string;
  vehicleMakeModel?: string;
  vehicleYear?: string;
  regOrVin?: string;
  category?: string;
  message?: string;
  privacyAccepted?: boolean;
  marketingOptIn?: boolean;
  website?: string;
  turnstileToken?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+\d\s().-]{6,25}$/;

function jsonResponse(body: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

function clean(value: unknown, maxLen: number): string {
  return String(value ?? '')
    .trim()
    .slice(0, maxLen);
}

export async function handleQuoteRequest(request: Request, env: QuoteEnv): Promise<Response> {
  if (request.method !== 'POST') {
    return jsonResponse({ ok: false, error: 'Method not allowed.' }, 405);
  }

  let body: QuotePayload;
  try {
    body = (await request.json()) as QuotePayload;
  } catch {
    return jsonResponse({ ok: false, error: 'Invalid JSON payload.' }, 400);
  }

  // Honeypot trap: silently accept bot submissions without sending mail.
  if (clean(body.website, 100).length > 0) {
    return jsonResponse({ ok: true });
  }

  const name = clean(body.name, 120);
  const phone = clean(body.phone, 40);
  const email = clean(body.email, 160);
  const vehicleMakeModel = clean(body.vehicleMakeModel, 120);
  const vehicleYear = clean(body.vehicleYear, 10);
  const regOrVin = clean(body.regOrVin, 30);
  const category = clean(body.category, 60) || 'maintenance';
  const message = clean(body.message, 3000);
  const lang = clean(body.lang, 5) || 'et';
  const privacyAccepted = body.privacyAccepted === true;
  const marketingOptIn = body.marketingOptIn === true;

  if (name.length < 2) {
    return jsonResponse({ ok: false, error: 'Name is required.' }, 400);
  }
  if (!PHONE_RE.test(phone)) {
    return jsonResponse({ ok: false, error: 'Valid phone number is required.' }, 400);
  }
  if (!EMAIL_RE.test(email)) {
    return jsonResponse({ ok: false, error: 'Valid email address is required.' }, 400);
  }
  if (vehicleMakeModel.length < 2 && regOrVin.length < 3) {
    return jsonResponse(
      { ok: false, error: 'Vehicle make/model or registration plate / VIN is required.' },
      400
    );
  }
  if (message.length < 10) {
    return jsonResponse({ ok: false, error: 'Please describe the requested work.' }, 400);
  }
  if (!privacyAccepted) {
    return jsonResponse({ ok: false, error: 'Privacy policy acknowledgment is required.' }, 400);
  }

  if (env.TURNSTILE_SECRET_KEY) {
    const token = clean(body.turnstileToken, 2048);
    if (!token) {
      return jsonResponse({ ok: false, error: 'Security verification required.' }, 400);
    }
    const verifyRes = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        secret: env.TURNSTILE_SECRET_KEY,
        response: token,
        remoteip: request.headers.get('CF-Connecting-IP') || '',
      }),
    });
    const verifyData = (await verifyRes.json()) as { success?: boolean };
    if (!verifyData.success) {
      return jsonResponse({ ok: false, error: 'Security verification failed.' }, 403);
    }
  }

  const toEmail = env.QUOTE_TO_EMAIL || 'tsautoteenindus@gmail.com';
  const fromEmail = env.QUOTE_FROM_EMAIL || 'no-reply@tsauto.ee';
  const vehicleLabel = vehicleMakeModel || regOrVin;
  const textBody = [
    `New Quote Request (${lang.toUpperCase()})`,
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Email: ${email}`,
    `Vehicle: ${vehicleMakeModel || 'See plate / VIN'}${vehicleYear ? ` (${vehicleYear})` : ''}`,
    `Reg / VIN: ${regOrVin || 'Not provided'}`,
    `Category: ${category}`,
    `Marketing opt-in: ${marketingOptIn ? 'Yes' : 'No'}`,
    '',
    'Message:',
    message,
  ].join('\n');

  if (env.RESEND_API_KEY) {
    const mailRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: `TS Autoteenindus <${fromEmail}>`,
        to: [toEmail],
        reply_to: email,
        subject: `Hinnaparing: ${vehicleLabel} (${name})`,
        text: textBody,
      }),
    });

    if (!mailRes.ok) {
      return jsonResponse(
        { ok: false, error: 'Email delivery failed. Please call 5558 2611.' },
        502
      );
    }

    return jsonResponse({ ok: true, delivered: true });
  }

  // shortcut: logs quote when RESEND_API_KEY is unset; set secret in Cloudflare dashboard for email delivery.
  console.log('[quote-submission]', JSON.stringify({ toEmail, name, phone, email, vehicleMakeModel, category }));
  return jsonResponse({ ok: true, delivered: false });
}
