import test from 'node:test';
import assert from 'node:assert/strict';
import {
  MAX_BODY_BYTES,
  buildQuoteEmail,
  escapeHtml,
  handleQuoteRequest,
  stripHeaderNewlines,
} from '../src/lib/quote-handler.ts';

function validPayload(overrides = {}) {
  return {
    lang: 'et',
    name: 'Mart Tamm',
    phone: '+372 5558 2611',
    email: 'mart@example.ee',
    vehicleMakeModel: 'Audi A6 Avant',
    vehicleYear: '2018',
    regOrVin: '123ABC',
    category: 'maintenance',
    message: 'Soovin piduriklotside ja mootoriõli vahetuse pakkumist.',
    privacyAccepted: true,
    marketingOptIn: false,
    website: '',
    turnstileToken: 'valid-token',
    ...overrides,
  };
}

function makeRequest(body, headers = {}, method = 'POST') {
  return new Request('https://www.tsauto.ee/api/quote', {
    method,
    headers: {
      'Content-Type': 'application/json',
      Origin: 'https://www.tsauto.ee',
      'CF-Connecting-IP': '198.51.100.10',
      ...headers,
    },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
}

const prodEnv = {
  ENVIRONMENT: 'production',
  SITE_ORIGIN: 'https://www.tsauto.ee',
  TURNSTILE_SECRET_KEY: 'secret-key',
  QUOTE_TO_EMAIL: 'tsautoteenindus@gmail.com',
  QUOTE_FROM_EMAIL: 'no-reply@tsauto.ee',
};

test('Rejects non-JSON Content-Type with 415 (CSRF form-encoded/multipart protection)', async () => {
  const formReq = makeRequest('name=Mart&email=a@b.ee', {
    'Content-Type': 'application/x-www-form-urlencoded',
  });
  const resForm = await handleQuoteRequest(formReq, prodEnv);
  assert.equal(resForm.status, 415);

  const multiReq = makeRequest('---boundary', {
    'Content-Type': 'multipart/form-data; boundary=abc',
  });
  const resMulti = await handleQuoteRequest(multiReq, prodEnv);
  assert.equal(resMulti.status, 415);
});

test('Rejects disallowed or missing Origin with 403', async () => {
  const badOrigin = makeRequest(validPayload(), { Origin: 'https://evil.example' });
  const resBad = await handleQuoteRequest(badOrigin, prodEnv);
  assert.equal(resBad.status, 403);

  const workersInProd = makeRequest(validPayload(), {
    Origin: 'https://ts-autoteenindus-web.demo.workers.dev',
  });
  const resWorkersProd = await handleQuoteRequest(workersInProd, prodEnv);
  assert.equal(resWorkersProd.status, 403);

  const noOrigin = new Request('https://www.tsauto.ee/api/quote', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(validPayload()),
  });
  const resNone = await handleQuoteRequest(noOrigin, prodEnv);
  assert.equal(resNone.status, 403);
});

test('Rejects oversized payload (> 16 KB) with 413', async () => {
  const huge = JSON.stringify(validPayload({ message: 'a'.repeat(MAX_BODY_BYTES + 500) }));
  const req = makeRequest(huge);
  const res = await handleQuoteRequest(req, prodEnv);
  assert.equal(res.status, 413);
});

test('Fails closed in production when TURNSTILE_SECRET_KEY is unset (503)', async () => {
  const req = makeRequest(validPayload());
  const res = await handleQuoteRequest(req, {
    ENVIRONMENT: 'production',
    SITE_ORIGIN: 'https://www.tsauto.ee',
  });
  assert.equal(res.status, 503);
});

test('Rejects missing turnstileToken in production (400)', async () => {
  const req = makeRequest(validPayload({ turnstileToken: '' }));
  const res = await handleQuoteRequest(req, prodEnv);
  assert.equal(res.status, 400);
});

test('Verifies Turnstile remoteip and hostname; rejects mismatched hostname (403)', async () => {
  let seenRemoteIp = '';
  const mockFetch = async (url, init) => {
    assert.equal(String(url), 'https://challenges.cloudflare.com/turnstile/v0/siteverify');
    const params = init?.body;
    seenRemoteIp = params instanceof URLSearchParams ? params.get('remoteip') || '' : '';
    return new Response(JSON.stringify({ success: true, hostname: 'attacker.example' }), {
      status: 200,
    });
  };
  const req = makeRequest(validPayload());
  const res = await handleQuoteRequest(req, prodEnv, mockFetch);
  assert.equal(seenRemoteIp, '198.51.100.10');
  assert.equal(res.status, 403);
});

test('Rejects filled honeypot field (400) without calling upstream fetch', async () => {
  let fetchCalled = false;
  const mockFetch = async () => {
    fetchCalled = true;
    return new Response('{}');
  };
  const req = makeRequest(validPayload({ website: 'https://spam.example' }));
  const res = await handleQuoteRequest(req, prodEnv, mockFetch);
  assert.equal(res.status, 400);
  assert.equal(fetchCalled, false);
});

test('Enforces rate limiter binding and returns 429 when exceeded', async () => {
  const req = makeRequest(validPayload());
  const res = await handleQuoteRequest(req, {
    ...prodEnv,
    QUOTE_RATE_LIMITER: {
      async limit({ key }) {
        assert.equal(key, '198.51.100.10');
        return { success: false };
      },
    },
  });
  assert.equal(res.status, 429);
  assert.equal(res.headers.get('Retry-After'), '60');
});

test('Rejects disallowed lang, category, and over-max-length fields (400)', async () => {
  const badLang = await handleQuoteRequest(makeRequest(validPayload({ lang: 'de' })), prodEnv);
  assert.equal(badLang.status, 400);

  const badCat = await handleQuoteRequest(makeRequest(validPayload({ category: 'hack' })), prodEnv);
  assert.equal(badCat.status, 400);

  const longName = await handleQuoteRequest(
    makeRequest(validPayload({ name: 'A'.repeat(121) })),
    prodEnv
  );
  assert.equal(longName.status, 400);
});

test('Strips CRLF from headers and HTML-escapes user fields in email body', async () => {
  assert.equal(stripHeaderNewlines('Bad\r\nBcc: evil@example.com'), 'Bad Bcc: evil@example.com');
  assert.equal(
    escapeHtml('<script>alert("x" & \'y\')</script>'),
    '&lt;script&gt;alert(&quot;x&quot; &amp; &#39;y&#39;)&lt;/script&gt;'
  );

  const built = buildQuoteEmail(
    {
      lang: 'et',
      name: 'Mart\r\nBcc: attacker@evil.com <script>',
      phone: '+372 5558 2611',
      email: 'mart@example.ee',
      vehicleMakeModel: 'Audi\nA6',
      vehicleYear: '2018',
      regOrVin: '123ABC',
      category: 'maintenance',
      message: 'Brake check <img src=x onerror=alert(1)> "urgent"',
      marketingOptIn: false,
    },
    'no-reply@tsauto.ee\r\nX-Inject: 1',
    'tsautoteenindus@gmail.com'
  );

  assert.equal(/[\r\n]/.test(built.subject), false);
  assert.equal(/[\r\n]/.test(built.from), false);
  assert.equal(/[\r\n]/.test(built.reply_to), false);
  assert.equal(built.html.includes('<script>'), false);
  assert.equal(built.html.includes('<img '), false);
  assert.equal(built.html.includes('&lt;script&gt;'), true);
  assert.equal(built.html.includes('&lt;img src=x onerror=alert(1)&gt;'), true);
});

test('Succeeds end-to-end with valid Turnstile verification and sends sanitized Resend payload', async () => {
  let sentPayload = null;
  const mockFetch = async (url, init) => {
    if (String(url).includes('siteverify')) {
      return new Response(JSON.stringify({ success: true, hostname: 'www.tsauto.ee' }), {
        status: 200,
      });
    }
    if (String(url).includes('api.resend.com')) {
      sentPayload = JSON.parse(String(init?.body || '{}'));
      return new Response(JSON.stringify({ id: 'msg_123' }), { status: 200 });
    }
    return new Response('Not found', { status: 404 });
  };

  const req = makeRequest(
    validPayload({
      name: 'Mart\r\nInject',
      message: 'Need brake check <script>alert(1)</script>',
    })
  );
  const res = await handleQuoteRequest(
    req,
    { ...prodEnv, RESEND_API_KEY: 're_test_key' },
    mockFetch
  );

  assert.equal(res.status, 200);
  const json = await res.json();
  assert.deepEqual(json, { ok: true, delivered: true });
  assert.equal(/[\r\n]/.test(sentPayload.subject), false);
  assert.equal(sentPayload.html.includes('<script>'), false);
  assert.equal(sentPayload.html.includes('&lt;script&gt;'), true);
});
