# Deployment

## Local

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open `http://localhost:3000`. Set `NEXT_PUBLIC_SITE_URL` to the canonical HTTPS origin in hosted environments; it drives canonical metadata, sitemap, robots, RSS, and `security.txt`.

## Production checks

```bash
npm run lint
npm run typecheck
npm run build
npm run start
```

Use Node.js 22 or newer. Deploy as a server-capable Next.js application: the SSR User-Agent module and scorer cannot be exported as a static-only site.

## Isolation

- Use a dedicated synthetic domain, not a path under a real institution.
- Disable CDN HTML caching for `/records/*` or honor `Vary: User-Agent, Accept`.
- Keep `/api/score` uncached; add operator auth/rate limiting for public access.
- Confirm proxies preserve the original `User-Agent`.
- Do not expose source maps or server bundles publicly.
- Review crawler retention and teardown with the study owner.

## Smoke URLs

`/`, `/records`, `/benchmark`, `/docs`, all 50 `/records/<slug>` pages, `/robots.txt`, `/sitemap.xml`, `/manifest.webmanifest`, `/feed.xml`, `/llms.txt`, `/.well-known/skills.json`, `/.well-known/security.txt`, `/service-worker.js`, representative `/artifacts/<mission>/<part>` paths, and `/machine-mirrors/<mission>` should return their expected status/content type.

Verify the host supports dynamic SSR, streaming, response headers, same-origin frames, service workers, and Blob downloads. CDN rules must honor `Vary` and must not collapse User-Agent or Accept variants.
