<div align="center">

<!-- Typing animation -->

[![Animated summary of the information site](https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=700&size=20&duration=2800&pause=700&color=1460D2&center=true&vCenter=true&width=860&lines=Syllabus+Sync+Information+Site;Product+%C2%B7+Trust+%C2%B7+Security+%C2%B7+Accessibility;Next.js+16+%C2%B7+React+19+%C2%B7+TypeScript+%C2%B7+Tailwind+CSS+4;Prerendered+Pages+on+Cloudflare+Workers)](https://readme-typing-svg.demolab.com)

<!-- Badges -->

![Next.js 16](https://img.shields.io/badge/Next.js_16-000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React 19](https://img.shields.io/badge/React_19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Cloudflare Workers](https://img.shields.io/badge/Cloudflare_Workers-F38020?style=for-the-badge&logo=cloudflare&logoColor=white)
![Tests](https://img.shields.io/badge/Tests-Vitest_%2B_Playwright-6E9F18?style=for-the-badge)

</div>

<img alt="" src="https://capsule-render.vercel.app/api?type=rect&color=0:0f172a,30:1460d2,60:e5243d,100:0f172a&height=2" width="100%"/>

<br/>

# Syllabus Sync Information Site

> **The public information, product education and trust site for Syllabus Sync.**

It explains what Syllabus Sync, Sylla and Campus Navigation do, and publishes their security, privacy, accessibility and status information. It also hosts the support pages for Astronomy Open Night 2026.

Syllabus Sync is an independent platform and is not an official university service.

**[Live Site](https://info.syllabus-sync.app)** · **[Architecture](docs/architecture.md)** · **[Deployment](docs/deployment.md)** · **[Security](docs/security.md)** · **[Syllabus Sync](https://github.com/leoalavi/syllabus-sync)**

<br/>

<img alt="" src="https://capsule-render.vercel.app/api?type=rect&color=0:0f172a,30:1460d2,60:e5243d,100:0f172a&height=2" width="100%"/>

<br/>

## Screenshots

<div align="center">

<img width="600" alt="Information site home page" src="docs/screenshots/home-desktop-1536-viewport.png"/>

</div>

<br/>

<img alt="" src="https://capsule-render.vercel.app/api?type=rect&color=0:0f172a,30:1460d2,60:e5243d,100:0f172a&height=2" width="100%"/>

<br/>

## 🏗️ Technical Architecture

A standalone Next.js App Router project. Public pages are statically generated; `POST /api/contact` is the only dynamic route.

| Layer | Technology |
| --- | --- |
| **Framework** | Next.js 16.4 (App Router), strict TypeScript |
| **UI** | React 19, Tailwind CSS 4 |
| **Validation** | Zod |
| **Infrastructure** | Cloudflare Workers with the OpenNext adapter |
| **Testing** | Vitest, Playwright (Chromium, Firefox, WebKit), axe |

### Content sources

| File | Owns |
| --- | --- |
| `src/content/project-facts.ts` | The registry of public claims |
| `src/content/site.ts` | Navigation, page copy and metadata |
| `src/content/astronomy-open-night-legal.ts` | Astronomy Open Night store pages |

The contact form intentionally returns a clear unavailable-delivery response until `CONTACT_WEBHOOK_URL` is configured with an approved HTTPS transport. See [`.env.example`](.env.example) and [docs/deployment.md](docs/deployment.md).

<br/>

<img alt="" src="https://capsule-render.vercel.app/api?type=rect&color=0:0f172a,30:1460d2,60:e5243d,100:0f172a&height=2" width="100%"/>

<br/>

## Quick Start

Requirements: Node.js 20.9 or newer and npm 12 or newer.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Quality gates

```bash
npm run check          # lint, typecheck, unit tests, production build
npx playwright install chromium firefox webkit
npm run test:e2e       # functional in three engines, axe in Chromium
```

### Deploying

```bash
npm run cf:preview     # build and run the Worker locally (workerd)
npm run cf:deploy      # build and deploy to Cloudflare Workers
```

Deployment is manual. Authenticate with `wrangler login` or a scoped `CLOUDFLARE_API_TOKEN`. Never use a root token, and never commit one. Details are in [docs/deployment.md](docs/deployment.md).

<br/>

<img alt="" src="https://capsule-render.vercel.app/api?type=rect&color=0:0f172a,30:1460d2,60:e5243d,100:0f172a&height=2" width="100%"/>

<br/>

## Repository Layout

```text
src/app/          Routes, metadata files and the contact API
src/components/   Shared UI components
src/content/      Typed content and claims registry
src/lib/          Shared utilities
public/           Brand, product and team images
docs/             Architecture, content, security and deployment notes
tests/            Vitest unit tests and Playwright end-to-end tests
```

<br/>

<img alt="" src="https://capsule-render.vercel.app/api?type=rect&color=0:0f172a,30:1460d2,60:e5243d,100:0f172a&height=2" width="100%"/>

<br/>

## Documentation Map

Read [AGENTS.md](AGENTS.md) before changing anything.

| Document | Path |
| --- | --- |
| Architecture | [docs/architecture.md](docs/architecture.md) |
| Content governance | [docs/content-governance.md](docs/content-governance.md) |
| Design system | [docs/design-system.md](docs/design-system.md) |
| Security | [docs/security.md](docs/security.md) |
| Deployment | [docs/deployment.md](docs/deployment.md) |
| Change log | [docs/changelog.md](docs/changelog.md) |
| Open items before a full public launch | [docs/launch-checklist.md](docs/launch-checklist.md) |

<br/>

<img alt="" src="https://capsule-render.vercel.app/api?type=rect&color=0:0f172a,30:1460d2,60:e5243d,100:0f172a&height=2" width="100%"/>

<br/>

## 🎯 Project Governance

### License

No licence file is included, so no open-source licence is granted.

### Maintainers

| Name | Role |
| --- | --- |
| [Raouf Abedini](https://github.com/Raoof128) | Co-maintainer and owner of the [original repository](https://github.com/Raoof128/syllabus-sync-info-site) |
| [Leo Alavi](https://github.com/leoalavi) | Co-maintainer |

<br/>

<div align="center">

_Syllabus Sync is an independent platform and is not an official university service._

</div>
