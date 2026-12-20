# Architecture patterns

Pick the closest archetype, then adapt. Prefer the smallest one that meets the requirements. Every free tier and price below changes over time: verify against the linked docs before putting numbers in a prompt.

## Selection guide

| Signal | Archetype |
| --- | --- |
| Single user per device, privacy matters, zero budget, offline needed | A. Local-first PWA |
| Accounts, shared data across devices or users, real-time | B. BaaS-backed web app |
| Heavy or scheduled processing, webhooks, third-party APIs with secrets; on-prem or strict data residency | C. API + background worker |
| Ingest, transform, analyze datasets; dashboards | D. Data pipeline + dashboard |
| Needs device features (camera, notifications, background) or app-store presence | E. Mobile app |
| Lives inside a chat platform | F. Bot |
| Developer users, automation | G. CLI or browser extension |
| Game, creative tool, or native desktop app | H. Engine / native desktop |
| Feature depends on an LLM or AI model | I. AI feature (overlay on any archetype) |

Combine sparingly. A common growth path is A → B when users ask for sync.

## A. Local-first PWA (zero cost)

- Stack: React + TypeScript (strict) + Vite, Tailwind + shadcn/ui, Zod, IndexedDB via Dexie, Vitest; Playwright for Standard ceremony. Optional TanStack Router.
- Hosting: static hosting such as Cloudflare Pages/Workers static assets, GitHub Pages, Netlify, or Vercel hobby (check commercial-use terms).
- Strengths: no server cost, private by default, works offline.
- Watch: browser storage can be evicted or lost when switching devices, so ship export/backup. Premium checks done only in the client can be bypassed. IndexedDB has no foreign keys, so enforce integrity in transactions.
- Upgrade path: add a sync backend (B) and server-verified entitlements.
- Docs: https://dexie.org/docs/ · https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria · https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps · https://developers.cloudflare.com/workers/static-assets/

## B. BaaS-backed web app

- Stack options: Convex (reactive DB + functions), Supabase (Postgres + Auth + Storage), Firebase. Auth: Clerk, Better Auth, Supabase Auth, WorkOS. Frontend as in A, or TanStack Start / Next.js when SSR or SEO matters.
- Strengths: accounts, multi-device, real-time, little ops.
- Watch: free-tier pause or inactivity policies, row/bandwidth limits, vendor lock-in, row-level security rules.
- Docs: https://docs.convex.dev/ · https://supabase.com/docs · https://firebase.google.com/docs · https://www.better-auth.com/docs

## C. API + background worker

- Stack options: Cloudflare Workers + D1/KV/Queues, or Node/Hono on a free container host; jobs via Trigger.dev, Inngest, or queue consumers; Drizzle ORM.
- Use when: secrets must stay server-side, webhooks, scheduled jobs, rate-limited third-party APIs.
- Watch: CPU/time limits on edge runtimes, cold starts, idempotency of jobs and webhooks.
- On-prem / strict data residency: single-node API (Node/Hono or Python) + SQLite (WAL, FTS5) or Postgres behind a local reverse proxy; local logs; no external CDNs or SaaS.
- Docs: https://developers.cloudflare.com/workers/ · https://developers.cloudflare.com/d1/ · https://orm.drizzle.team/docs/overview

## D. Data pipeline + dashboard

- Stack options: Python (pandas/polars) + DuckDB for transforms; dbt-style SQL models; scheduled with GitHub Actions; dashboard with Streamlit, Evidence, or a static React + charts site reading precomputed Parquet/JSON.
- Strengths: strong data portfolio signal: reproducible pipeline, tests on data, documented metrics.
- Watch: data licensing, PII in source data, Actions minutes, data freshness expectations.
- Diagrams: data lineage (source → raw/staging/marts → output) instead of or alongside an ERD; pipeline-run states; deployment diagram for scheduled runners.
- Docs: https://duckdb.org/docs/ · https://docs.github.com/actions · https://docs.streamlit.io/

## E. Mobile app

- Stack: Expo (React Native) + TypeScript; local SQLite or a BaaS from B; EAS for builds.
- Watch: app-store fees and review, build quotas, device testing. Consider an installable PWA first if web capabilities suffice.
- Docs: https://docs.expo.dev/

## F. Bot

- Platforms: Telegram (simple, free), Discord, Messenger/WhatsApp (business verification and policy review; harder for individuals).
- Runtime: webhook handler on C.
- Watch: platform policy, rate limits, storing chat content (privacy).

## G. CLI or browser extension

- CLI: TypeScript/Node or Python, published to npm or PyPI. Extension: Manifest V3, WXT or Plasmo.
- Watch: store review, permission minimization.

## H. Engine / native desktop

- Stack options: Godot 4 (GDScript; C# or GDExtension/C++ when needed), Unity, or Tauri/Electron for desktop tools.
- Architecture: scenes/nodes composed by feature; autoload singletons only for true globals (game state, save, audio); signals over hard references; data in resources/config files; local save files with a version field.
- Diagrams: core loop, scene tree, and a state diagram (player/enemy/game states) instead of an ERD.
- Delivery: greybox vertical slice first, then art; export presets per OS; itch.io/Steam pages; packaged-build tests on each target OS.
- Watch: scope creep (cut content, not polish), asset licenses, performance budget (frame time), input remapping and comfort options.
- Docs: https://docs.godotengine.org/ · https://itch.io/docs/creators/ · https://v2.tauri.app/

## I. AI feature (overlay)

- Try a no-LLM solution first (rules, search, templates). Then compare: local/open models (no per-call cost, needs hardware), hosted APIs (per-token cost, data leaves the device or server), on-device models.
- Requirements: cost ceiling per user, data residency and provider DPA, prompt-injection and hallucination guardrails, human review for consequential outputs, evaluation set with measured quality.
- Watch: subscriptions (ChatGPT, Claude, Gemini apps) do not include API credits; free API tiers may log or train on prompts and lack a DPA, so never send regulated or real private data to them.

## Cross-cutting defaults

Apply only the defaults that fit the chosen runtime.

- Validation: Zod (TS) / Pydantic (Python) at every boundary.
- Money: integer minor units. Time: store UTC, display in the business timezone.
- Payments: start with manual verification or a hosted checkout. Use Stripe or Lemon Squeezy internationally, or a local provider such as PayMongo or Xendit in the Philippines. Always verify eligibility and fees first.
- Email: Resend. Errors: Sentry. Product analytics: PostHog (opt-in, privacy-aware). Skip cloud SaaS when data must stay on-prem.
- CI (Standard ceremony): GitHub Actions running typecheck, lint, test, and build.
- Diagrams: Mermaid in Markdown docs.
