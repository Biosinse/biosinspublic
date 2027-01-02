# Production Security & Cache Headers

BioSins emits `_headers` (for Cloudflare Pages / Netlify) and configures `vercel.json` (for Vercel) during every build with:

- `Strict-Transport-Security: max-age=31536000; includeSubDomains`
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `X-Frame-Options: DENY`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`
- `Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data: https://upload.wikimedia.org https://thumb.wikimedia.org https://media.biosins.com; connect-src 'self'; media-src 'self' https://media.biosins.com; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'`
- `Cache-Control: public, max-age=31536000, immutable` on `/media-optimized/*` and `/assets/bundles/*`

## Important GitHub Pages Note

GitHub Pages **ignores** `_headers`. To enforce these response headers live on `www.biosins.com`:

1. **Option A — Proxy via Cloudflare:** Enable Cloudflare proxy (orange cloud) on `www.biosins.com` and add a **Transform Rule → Modify Response Header** applying the headers above, plus a **Cache Rule** setting `Edge TTL: 1 year` for `/media-optimized/*` and `/assets/bundles/*`.
2. **Option B — Host on Vercel or Cloudflare Pages:** Both platforms honor `vercel.json` / `dist/_headers` automatically with zero extra setup.
