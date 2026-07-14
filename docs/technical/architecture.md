# Technical Architecture

## Diagram
```
                         ┌─────────────────────────────┐
                         │   Google Search (paid) /     │
                         │   Organic / GEO surfaces      │
                         └───────────────┬───────────────┘
                                         │
                                         ▼
                 ┌─────────────────────────────────────────┐
                 │  Next.js site (Netlify)                   │
                 │  app/ (pages) + components/ + config/      │
                 │  - Service & location landing pages        │
                 │  - Click-to-call, Lead form                │
                 └───────────────┬─────────────────────────┘
                                 │ POST /api/leads
                                 ▼
                 ┌─────────────────────────────────────────┐
                 │  API routes (Next.js Route Handlers)      │
                 │  app/api/leads, app/api/webhooks/call      │
                 └───────────────┬─────────────────────────┘
                                 ▼
                 ┌─────────────────────────────────────────┐
                 │  Lead-intake pipeline (functions/)         │
                 │  validate → qualify → dedupe → assign →    │
                 │  store → notify                            │
                 └───────────────┬─────────────────────────┘
                                 ▼
                 ┌─────────────────────────────────────────┐
                 │  Firestore `leads` collection               │
                 │  (mock in-memory store when no creds set)  │
                 └───────────────┬─────────────────────────┘
                                 ▼
                 ┌─────────────────────────────────────────┐
                 │  Dashboard (app/dashboard) + Admin          │
                 │  Reporting (lib/analytics/reporting.ts)    │
                 └─────────────────────────────────────────┘

  Parallel:  Call-tracking webhook → missed-call text-back (Twilio adapter)
  Parallel:  GA4 / Google Ads client-side events (lib/analytics/events.ts)
```

## Why This Stack
- **Next.js + TypeScript + Tailwind:** fast to build, SEO/GEO-friendly
  server-rendered pages, one framework for both marketing site and the
  authenticated dashboard.
- **Firebase (Firestore + Admin SDK):** minimal ops overhead for a single-
  pilot-client system; scales to real usage without a dedicated backend team.
- **Netlify:** simplest deploy path for a Next.js app with environment-based
  config, matching the master spec's stated hosting preference.
- **Adapter pattern for integrations** (`lib/integrations/*`): every third-
  party service (Twilio, email, calendar) is isolated behind a small
  interface with a mock-mode fallback, so the system is never blocked by a
  missing credential and never tightly coupled to one vendor.

## Security & Data Handling
- All lead-intake validation happens server-side (`lib/validation/lead.ts`)
  regardless of client-side form checks — the API route is the trust boundary.
- Firebase Admin credentials are never exposed to the client bundle; only
  `NEXT_PUBLIC_*` Firebase keys (safe for client use) are public.
- Firestore security rules are NOT yet written (see PROJECT_STATUS.md Blocked
  Tasks) — required before any client-facing Firebase Auth is added. In the
  current MVP, all Firestore access happens server-side via the Admin SDK, so
  there is no client-side read/write path to leave insecure yet — this
  becomes a requirement the moment Firebase Auth-based dashboard access ships.
- Honeypot field (`website`) on the lead form silently drops bot submissions
  without giving them a validation-error signal.

## Multi-Client Extensibility
Adding a second HVAC client requires:
1. `clients/<new-slug>/*.json` (copy `clients/surf-bros-hvac/` as a template)
2. One new entry in the `clientRegistry` map in `config/client.ts`
3. Set `NEXT_PUBLIC_CLIENT_SLUG` per deployment (Netlify supports per-site
   env vars, so each client can be its own Netlify site sharing this codebase)

No application code changes are required for a new client with the same
five service categories; new service types require adding entries to that
client's `services.json` only.
