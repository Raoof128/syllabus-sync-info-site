# Deployment

The site is deployed to **Cloudflare Workers** and served at
`https://info.syllabus-sync.app`. The Worker is named `syllabus-sync-info` and
lives in the Cloudflare account that owns the `syllabus-sync.app` zone.

## Gates before deploying

```bash
npm ci
npm run check                 # lint, typecheck, unit tests, production build
npx playwright install --with-deps chromium firefox webkit
npm run test:e2e
```

## Cloudflare Workers (OpenNext)

The OpenNext adapter (`@opennextjs/cloudflare`) runs the standard `next build`
and therefore preserves the static/SSG rendering model (only `/api/contact` is
dynamic). `next/font` stays self-hosted, so the `font-src 'self'` CSP is
unchanged.

```bash
npm run cf:build      # opennextjs-cloudflare build -> .open-next/worker.js
npm run cf:preview    # build + run the Worker locally (workerd) to smoke-test
npm run cf:deploy     # build + deploy to Cloudflare Workers
npm run cf:typegen    # regenerate cloudflare-env.d.ts if bindings are added
```

Configuration lives in `wrangler.jsonc` and `open-next.config.ts`
(prerendered pages are served from the static assets cache, which `cf:deploy`
uploads). Build output (`.open-next/`, `.wrangler/`, `cloudflare-env.d.ts`)
is git-ignored.

`wrangler.jsonc` declares:

- `nodejs_compat`, and a compatibility date that must not be moved backwards.
- the `ASSETS` binding over `.open-next/assets`, which is also how server code
  reads files from `public/` at request time.
- `observability`, so Worker logs are queryable.
- the `CONTACT_RATE_LIMITER` rate-limit binding, 5 requests per 60 seconds.

## Credentials

Use `wrangler login`, or a **scoped** `CLOUDFLARE_API_TOKEN` with Workers
Scripts Write on the target account. Never a root or all-permissions token, and
never a token committed to the repository or pasted into a file inside it. A
Workers Scripts Write token cannot touch DNS, zone settings or Email Routing;
those changes are made in the dashboard by an account owner.

Set `CONTACT_WEBHOOK_URL` and `CONTACT_WEBHOOK_TOKEN` as Worker secrets
(`wrangler secret put …`), not in `wrangler.jsonc`, and never with a
`NEXT_PUBLIC_` prefix.

### `cf:deploy` can exit 1 after a successful deploy

`syllabus-sync-info` has a custom domain attached but declares no `routes` in
`wrangler.jsonc`, so wrangler reconciles zone routes at the end of a deploy. A
token without zone-scoped **Workers Routes: Edit** fails that last call with
`Authentication error [code: 10000]` and wrangler exits 1 — *after* the Worker
has uploaded and gone live. Read the log before believing the exit code: an
`Uploaded syllabus-sync-info` line above the error means the deploy landed.
Confirm with `npx wrangler deployments list --name syllabus-sync-info` and by
requesting a route that only the new code serves.

Add Workers Routes: Edit to the deploy token to make the exit code honest. Until
then, do not wire `npm run cf:deploy` into automation that treats a non-zero
exit as "not deployed" and rolls back.

## Environment

- `CONTACT_WEBHOOK_URL`: approved HTTPS receiver for validated contact enquiries.
- `CONTACT_WEBHOOK_TOKEN`: optional bearer token for that receiver.

## DNS and TLS

Done for the production host, and required again for any new host:

1. Attach the custom domain to the Worker (`Workers -> Domains & Routes`, or
   `PUT /accounts/{id}/workers/domains`). Cloudflare creates the proxied DNS
   record.
2. Turn on Always Use HTTPS for the zone.
3. Set Minimum TLS Version to 1.2.
4. Verify the canonical host and certificate before relying on HSTS.
5. Keep non-production hosts out of the index. Any host other than the
   canonical one already receives `X-Robots-Tag: noindex` from
   `next.config.ts`, so a preview URL is safe by default.

## Production verification

After a deploy, check the public routes, the app CTA, contact delivery,
canonical tags, the OG image (it is server-rendered, so it is the route most
likely to break on a runtime change), sitemap, robots, structured data,
security headers, 404 behaviour and mobile rendering.

The Astronomy Open Night support and terms pages are referenced by the app, so
treat `/astronomy-open-night/support` and `/astronomy-open-night/terms` as
must-not-404 routes. The **privacy policy has one canonical home** — the AON
app at `https://aon.syllabus-sync.app/privacy` — and the old
`/astronomy-open-night/privacy` path 308-redirects there (see `next.config.ts`),
so the info site never hosts a duplicate privacy copy. These are covered by an
end-to-end test.

Add the subdomain to the domain-level Search Console property.

## Astronomy Open Night dedicated host

See [the domain migration](aon-domain-migration.md) for `aon.syllabus-sync.app`, the separate static Worker, policy parity check, legacy redirects and rollback. Deploy and verify the new legal pages before deploying information-site redirects.
