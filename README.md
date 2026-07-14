# AI Knights HVAC Revenue Engine

A productized lead-generation system for HVAC companies: a marketing site,
lead-capture pipeline, dispatcher dashboard, and reporting engine, built as a
reusable template so a new client can be onboarded via configuration instead
of a fork.

**Pilot client:** Surf Bros HVAC | **Market:** San Diego County, CA |
**Primary service:** AC repair | **Secondary:** AC replacement estimates

See `PROJECT_STATUS.md` for current build status, assumptions, and blockers.

## Quick Start

```bash
npm install
cp .env.example .env.local
npm run dev
```

Visit `http://localhost:3000`, submit the form at `/request-service`, then
check `/dashboard` — the lead pipeline runs entirely in mock mode (in-memory
lead store, simulated email/SMS) with zero external credentials required.

```bash
npm run seed:lead   # scripted proof of the full lead journey, start to finish
```

## Quality Gate

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

## Project Structure

```
app/                 Next.js App Router pages (marketing site, dashboard, admin, API routes)
components/          marketing, forms, dashboard, navigation, ui
config/              typed accessors over the active client's JSON config
clients/<slug>/      per-client config (business, branding, services, locations, offers, integrations)
lib/                 firebase, validation, analytics, lead-routing, automation, integrations (all with mock modes)
functions/           lead-intake, notifications, follow-up, reporting, webhooks
types/               Lead and ClientConfig data models
tests/               vitest unit tests
scripts/             seed-test-lead.ts — full end-to-end workflow smoke test
docs/                business, marketing, sales, technical, legal-review, sop
```

## Adding a Second Client

1. Copy `clients/surf-bros-hvac/` to `clients/<new-slug>/` and fill in real values.
2. Register it in the `clientRegistry` map in `config/client.ts`.
3. Set `NEXT_PUBLIC_CLIENT_SLUG=<new-slug>` for that deployment (Netlify
   supports per-site environment variables, so each client can run as its
   own site off the same codebase).

No other code changes are required for a client using the same five service
categories already modeled in `types/client.ts`.

## Mock Mode

Every third-party integration (Firestore, Twilio, email, call tracking,
Google Calendar) runs in a safe mock mode by default — see `.env.example` and
`docs/technical/deployment-and-integration-guide.md` for the exact steps to
go live with each one. Check `/admin` in a running instance to see live
integration status at a glance.

## Deployment

See `docs/technical/deployment-and-integration-guide.md` for the full Netlify
deployment guide and per-integration go-live steps.

## Documentation Index

- `docs/business/` — offer, pricing, ideal client profile, SOW, lead
  definitions, 30-day launch plan
- `docs/marketing/` — Google Search campaign structure, keywords, GEO/local
  SEO strategy, analytics/conversion tracking plan
- `docs/sales/` — one-pager, prospecting templates, discovery script, audit
  template, proposal, onboarding questionnaire, objection handling, case
  study and monthly review templates, referral process
- `docs/sop/` — onboarding, campaign-launch, website-launch, tracking-
  verification, weekly/monthly checklists, communication, lead-dispute,
  incident-response, credential-management, and offboarding SOPs
- `docs/technical/` — architecture, data model, deployment/integration guide
- `docs/legal-review/` — items flagged for attorney/contractor/specialist
  review before public launch

## Contact

AI Knights — info@aiknights.work — (442) 375-8487
