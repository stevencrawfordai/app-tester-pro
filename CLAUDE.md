# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

AI Knights HVAC Revenue Engine — a productized, config-driven lead-generation
system for HVAC companies (marketing site, lead-capture pipeline, dispatcher
dashboard, reporting). Built as a reusable template: new clients are
onboarded via configuration, not by forking the app. Pilot client is Surf
Bros HVAC (San Diego County, CA).

`README.md` has the quick-start and project-structure overview.
`PROJECT_STATUS.md` is the living source of truth for build status,
assumptions made, and blocked/next tasks — read it before making changes
that touch integrations, business logic, or client config, and update it
when meaningful work lands. `docs/technical/architecture.md` and
`docs/technical/data-model.md` cover the system design in more depth than
this file does.

## Commands

```bash
npm install
cp .env.example .env.local     # not required for local dev — everything runs in mock mode
npm run dev                    # http://localhost:3000
npm run seed:lead              # scripted proof of the full lead journey (submit -> qualify -> store -> notify -> dashboard -> report)
```

Quality gate (run all four before considering a change done):
```bash
npm run lint        # next lint (eslint-config-next/core-web-vitals)
npm run typecheck   # tsc --noEmit, strict mode
npm run test         # vitest run
npm run build         # next build
```

Run a single test file or case with vitest directly:
```bash
npx vitest run tests/qualify.test.ts
npx vitest run -t "rejects a lead outside the service area"
```

There is no separate `test:watch` script — use `npx vitest` (no `run`) for watch mode.

## Architecture

Lead journey, end to end:

```
Visitor (Google Search ad / organic / GEO)
  -> Next.js marketing site (app/, components/marketing, components/forms)
     service + location landing pages, click-to-call, lead form
  -> POST /api/leads (app/api/leads)
  -> Lead-intake pipeline: functions/lead-intake/index.ts (runLeadIntake)
       1. validate  lib/validation/lead.ts        (zod, server-side — the API route is the trust boundary)
       2. qualify   lib/lead-routing/qualify.ts    (service area, consent, spam/vendor screen, authorization)
       3. dedupe    (7-day phone+service window)
       4. assign    lib/lead-routing/assign.ts     (single recipient — no round-robin yet)
       5. store     lib/firebase/firestore.ts      (Firestore `leads` collection, or in-memory mock store)
       6. notify    functions/notifications/*      (email + SMS, mocked by default)
  -> Dashboard (app/dashboard) -> PATCH /api/leads/[id] for status updates
  -> Reporting  lib/analytics/reporting.ts          (funnel/revenue/cost metrics, computed live — no separate reporting table)

Parallel: inbound calls -> app/api/webhooks/call -> functions/lead-intake/missed-call-text-back.ts
Parallel: GA4 / Google Ads client-side events -> lib/analytics/events.ts
```

**Multi-client config, not multi-tenant code.** Client identity (`business`,
`branding`, `services`, `locations`, `offers`, `integrations`) lives as flat
JSON under `clients/<slug>/*.json`, typed by `types/client.ts`, and is
registered in the `clientRegistry` map in `config/client.ts`.
`NEXT_PUBLIC_CLIENT_SLUG` selects the active client at build/runtime, so the
same codebase can back multiple Netlify sites. Adding a client is a config
change (copy `clients/surf-bros-hvac/`, register the slug, set the env var
per deployment) — it is not expected to require application code changes
unless the client needs a service category outside the five already modeled
in `types/client.ts`.

**Adapter pattern with mandatory mock mode** (`lib/integrations/*`: sms,
email, call tracking, calendar; also `lib/firebase/admin.ts`). Every
third-party integration is gated by its own `*_MOCK_MODE` env var (see
`.env.example`) and a `mocked: boolean` field on its result type. When
credentials are absent or `*_MOCK_MODE=true`, the adapter logs the action
and returns a simulated success instead of failing, so the entire lead
workflow — and `npm run seed:lead` — is exercisable with zero external
credentials. When adding or touching an integration adapter, preserve this
contract: mock-mode-by-default, real calls only attempted when the mock
flag is explicitly off *and* credentials are present, and a clear code
comment on exactly what to uncomment/install to go live (see
`lib/integrations/sms.ts` for the reference shape).

**Lead status pipeline** (`types/lead.ts`, 14 stages):
```
new -> validation_pending -> qualified --+--> contact_attempted -> contacted ->
                                          |      appointment_scheduled ->
                                          |      estimate_scheduled ->
                                          |      estimate_completed ->
                                          |      job_won | job_lost
                                          |
                                          +--> follow_up_required -> review_requested -> closed
                    (or) -> invalid (terminal, with invalidReason)
```

**Automation workflows** (`lib/automation/workflows.ts`) catalogue all 18
workflows from the spec with trigger/input/validation/logic/output/approval/
failure/retry detail. 9 are wired into the real-time lead path; 9 more
(`functions/follow-up/*`, `functions/reporting/*`) are fully coded but
unattached pending a scheduler (Cloud Scheduler/cron) — check
`PROJECT_STATUS.md` before assuming one of these runs automatically.

## Path aliases

`@/*` maps to the repo root (see `tsconfig.json` and `vitest.config.ts`) —
use `@/lib/...`, `@/types/...`, `@/config/...`, `@/clients/...` rather than
relative paths across top-level directories.

## Conventions worth knowing before editing

- Server-side validation (`lib/validation/lead.ts`, zod) is the actual trust
  boundary; client-side form checks in `components/forms/LeadForm.tsx` are
  UX only and must not be relied on for correctness or security.
- Firebase Admin credentials never reach the client bundle; only
  `NEXT_PUBLIC_*` Firebase keys are exposed client-side.
- Firestore access is currently server-side only via the Admin SDK (no
  client-side read/write path, no security rules written yet) — that
  changes the moment Firebase Auth-based dashboard access is added, so
  don't add a client-side Firestore path without also writing rules.
- The lead form has a honeypot field (`website`) that silently drops bot
  submissions rather than surfacing a validation error.
