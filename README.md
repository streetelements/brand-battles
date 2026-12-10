# Battling Brands

A cinematic business strategy game. Real decisions, real tradeoffs, deterministic results. Powered by Better Brand Bureau.

Repository: https://github.com/streetelements/brand-battles (private). Status: playable prototype (A0, A1, local daily). Not publicly deployed. Private preview: https://claude.ai/artifact/94N5jGWGnzBBCkQffj5M3V. See `BUILD_STATUS.md`.

## Requirements
Node 22+, pnpm 10. Playwright's Chromium for e2e tests.

## Commands
```bash
pnpm install
pnpm dev                       # web app at http://localhost:5173
pnpm test                      # engine, schema and API tests (Vitest)
pnpm --filter @bb/web build    # production build to apps/web/dist
pnpm test:e2e                  # Playwright at 360/768/1440 against the built app (starts vite preview)
pnpm balance 40                # balance report: every legal path x 40 seeds x side x difficulty
```

## Layout
```
apps/web          React + Vite client (guest play, local saves)
apps/worker       Hono API: scenario catalog + server replay verification (not deployed)
packages/schema   Zod scenario schema and allowlisted effect vocabulary
packages/engine   Pure deterministic simulation, scoring, advisors
packages/content  Bundles and validates published scenarios
content/scenarios Scenario JSON (Fizz Frontier, fictional)
tests             Engine tests and Playwright e2e
docs              Spec, reference boards, screenshots
```

## Publishing a scenario (current, manual)
1. Add JSON under `content/scenarios/`, set `status: "published"`, and import it in `packages/content/src/index.ts`.
2. `pnpm test` validates it against the schema; add golden snapshots and run `pnpm balance` to check for dominant or dead-end paths.
3. Non-fictional scenarios must carry sourced factual claims (enforced by the schema) and pass the evidence gate in the spec.

## Deployment and rollback
Not configured. Staging on Cloudflare requires owner approval of provider, budget alerts and domain. The worker is written against Hono and Workers APIs but has no `wrangler.toml` bindings yet.

## Environment
No secrets needed for local play. `.env.example` lists placeholder names only.
