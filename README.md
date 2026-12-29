# TS Autoteenindus OÜ Website (`tsauto.ee`)

Multilingual (Estonian, English, Russian) static website and Cloudflare Pages Function quote endpoint for **TS Autoteenindus OÜ** (Pärnu maantee 148, 11317 Tallinn, Estonia).

## Stack

- **Framework:** Astro 5 (static output with Sharp AVIF/WebP image optimization)
- **Edge Endpoint:** Cloudflare Pages Function (`functions/api/quote.ts`)
- **Typography:** Self-hosted Space Grotesk, Inter, and JetBrains Mono via `@fontsource` (zero third-party font requests before consent)
- **Languages:** Estonian (`/`), English (`/en/`), Russian (`/ru/`), with `hreflang` tags and `sitemap.xml`
- **Compliance:** Strict opt-in Cookie Consent banner and granular preferences modal, click-to-load OpenStreetMap embed, and 8 localized legal/policy pages per language

## Local Development

```bash
npm install
npm run dev
```

Build, typecheck, and test:

```bash
npm run check
npm run build
npm test
```

## Cloudflare Workers Deployment (Recommended)

1. Push this repository to GitHub.
2. In the **Cloudflare Dashboard**, open **Workers & Pages** -> **Create** -> **Continue with GitHub**.
3. Select this repository and keep the default build settings:
   - **Build command:** `npm run build`
   - **Deploy command:** `npx wrangler deploy`
4. Deploy. `wrangler.toml` serves static files from `dist/` via Workers Static Assets (including `public/_headers` and `public/_redirects`) and routes `/api/quote` to `src/worker.ts`.

## Quote Form Environment Variables

Configure these in **Cloudflare Pages -> Settings -> Environment Variables** (Production and Preview):

| Variable | Required | Description |
| --- | --- | --- |
| `QUOTE_TO_EMAIL` | Optional | Recipient email (defaults to `tsautoteenindus@gmail.com`) |
| `QUOTE_FROM_EMAIL` | Optional | Verified sender address (defaults to `no-reply@tsauto.ee`) |
| `RESEND_API_KEY` | Recommended | Resend API key for email delivery. If unset, submissions are validated and logged without crashing. |
| `PUBLIC_TURNSTILE_SITE_KEY` | Optional | Cloudflare Turnstile site key rendered in the quote form |
| `TURNSTILE_SECRET_KEY` | Optional | Cloudflare Turnstile secret verified server-side in `functions/api/quote.ts` |

## Custom Domain Setup (`tsauto.ee`)

1. In Cloudflare Pages -> **Custom domains**, add `www.tsauto.ee` and `tsauto.ee`.
2. If DNS for `tsauto.ee` is managed in Cloudflare, Cloudflare creates the proxied CNAME/ALIAS records automatically.
3. If DNS is managed externally (e.g., Zone.ee or Veebimajutus), point:
   - `www` CNAME -> `<your-project>.pages.dev`
   - Root `@` ALIAS/ANAME (or transfer DNS nameservers to Cloudflare) -> `<your-project>.pages.dev`
4. Enable **Always Use HTTPS** and **Automatic HTTPS Rewrites** in Cloudflare SSL/TLS settings.
