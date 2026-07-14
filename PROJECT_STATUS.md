# PROJECT_STATUS.md — AI Knights HVAC Revenue Engine

Last updated: 2026-07-14
Pilot client: Surf Bros HVAC | Market: San Diego County, CA | Primary service: AC repair

This file is the living source of truth for what has been built, what's assumed,
what's blocked, and what to do next. Update it whenever meaningful work lands.

---

## 1. Executive Summary

The repository was empty at the start of this build. In this session we built:

1. A **reusable, config-driven Next.js + Firebase application** implementing the full
   MVP lead journey end-to-end (visitor → form → validation → qualification →
   storage → notification → dashboard → status update → reporting).
2. A **client-config architecture** (`clients/<slug>/*.json`) so a second HVAC
   client can be onboarded by adding config files, not forking the app.
3. **Mock-mode adapters** for every third-party integration (Twilio, email,
   call tracking, Google Calendar, GA4/Google Ads, Stripe) so the system runs
   and is fully testable with zero external credentials.
4. The **business, marketing, sales, and agency-ops documentation** needed to
   price, sell, launch, and operate the pilot (see `docs/`).

The system is runnable today (`npm run dev`), passes lint/typecheck/tests/build,
and a seed script (`npm run seed:lead`) proves the full lead workflow works.

---

## 2. Assumptions Made (replace before real launch)

All of these are also flagged inline in code/config where relevant.

| Assumption | Where | Replace by |
|---|---|---|
| Pilot default: primary=AC repair, secondary=AC replacement estimate, San Diego County, Google Search, exclusive leads, client-funded ad spend | `config/business.ts` | Confirm with client or replace with real performance data |
| Installation fee $6,000 / management $4,000 mo (midpoint of $5–7.5k / $3–5k range) | `config/business.ts`, `docs/business/offer-and-pricing.md` | Finalize in sales negotiation |
| 15-ZIP launch service area (coastal/central San Diego cluster) | `clients/surf-bros-hvac/locations.json` | Confirm against actual dispatch range with client |
| All business identity fields (legal name, phone, tracking number, email, license #, hours, address) are placeholders | `clients/surf-bros-hvac/business.json` | Client onboarding questionnaire (`docs/sales/client-onboarding-questionnaire.md`) |
| No discounts, guarantees, certifications, or years-in-business claims published | `clients/surf-bros-hvac/offers.json` | Only publish once verified — see legal-review flags |
| CallRail recommended for call tracking; Twilio adapter built as equivalent alternative | `clients/surf-bros-hvac/integrations.json`, `lib/integrations/sms.ts` | Client/AI Knights account decision |
| No external CRM; Firestore is the system of record for the pilot | `clients/surf-bros-hvac/integrations.json` | Revisit if client already runs a CRM |
| 7-day phone+service duplicate window | `lib/lead-routing/qualify.ts` | Confirm with client dispatch practice |
| Single dispatch recipient (no round-robin) | `lib/lead-routing/assign.ts` | Extend when client has multiple technicians |
| Firebase project not yet created — admin SDK falls back to an in-memory mock store | `lib/firebase/admin.ts`, `lib/firebase/firestore.ts` | Create Firebase project, set `FIREBASE_SERVICE_ACCOUNT_JSON` |

---

## 3. System Anatomy (how the pieces connect)

```
Visitor (Google Search ad or organic)
   │
   ▼
Next.js marketing site (app/, components/marketing, components/forms)
   │  - Service + location landing pages (app/services/[slug], app/locations)
   │  - Click-to-call (components/navigation/ClickToCall.tsx)
   │  - Lead form (components/forms/LeadForm.tsx) ──POST──► /api/leads
   │
   ▼
Lead intake pipeline (functions/lead-intake/index.ts = runLeadIntake)
   │  1. validate      (lib/validation/lead.ts — zod)
   │  2. qualify        (lib/lead-routing/qualify.ts — service area, consent,
   │                      spam/vendor/applicant screen, authorization)
   │  3. dedupe         (7-day phone+service window)
   │  4. assign         (lib/lead-routing/assign.ts)
   │  5. store          (lib/firebase/firestore.ts — Firestore or mock store)
   │  6. notify         (functions/notifications/* — email + SMS, mocked by default)
   │
   ▼
Firestore `leads` collection (or in-memory mock store in dev)
   │
   ▼
Dashboard (app/dashboard) ──status updates──► PATCH /api/leads/[id]
   │
   ▼
Reporting (lib/analytics/reporting.ts) — funnel, revenue, cost metrics
   (cost/ROAS metrics are null until a Google Ads account supplies ad spend)

Parallel: Inbound calls → call-tracking webhook (app/api/webhooks/call) →
missed-call text-back (functions/lead-intake/missed-call-text-back.ts)
```

Automation workflows (18 total, master-spec section 5.D) are catalogued with
full trigger/input/validation/logic/output/approval/failure/retry detail in
`lib/automation/workflows.ts`. **9 are implemented** (the real-time lead path);
**9 are designed but not wired** because they need a scheduler (Cloud Scheduler
/ cron) that hasn't been provisioned yet — each has a working stub in
`functions/follow-up/` and `functions/reporting/` ready to attach to a trigger.

---

## 4. Data Model

**Collection: `leads`** (see `types/lead.ts` for the full TypeScript interface)

Key fields: id, clientSlug, name, phone, email, serviceAddress, zip,
serviceRequested, problemDescription, propertyType, decisionMakerStatus,
systemAgeYears, urgency, preferredContactTime, source, campaign, keyword,
landingPage, gclid, consentGiven, consentTimestamp, consentText, status
(14-stage pipeline), assignedRepresentative, notes[], appointmentDate,
estimateValue, jobValue, lostReason, invalidReason, createdAt, updatedAt.

**Config (not a database — flat files per client):**
`clients/<slug>/{business,branding,services,locations,offers,integrations}.json`,
typed by `types/client.ts`, loaded by `config/client.ts`.

---

## 5. Completed Tasks

- [x] Next.js 14 + TypeScript + Tailwind scaffold, ESLint, `.env.example`, `.gitignore`
- [x] Client config system (`config/`, `clients/surf-bros-hvac/*.json`, `types/client.ts`)
- [x] Lead data model + validation (`types/lead.ts`, `lib/validation/lead.ts`)
- [x] Lead qualification, duplicate detection, assignment (`lib/lead-routing/*`)
- [x] Firebase client/admin adapters with in-memory mock fallback (`lib/firebase/*`)
- [x] Integration adapters with mock mode: SMS/Twilio, email, call tracking, calendar, GA4/Ads events
- [x] Automation workflow registry documenting all 18 workflows from the spec
- [x] Marketing site: home, per-service landing pages, locations, request-service, thank-you, privacy
- [x] Lead intake API (`/api/leads`, `/api/leads/[id]`) + inbound-call webhook (`/api/webhooks/call`)
- [x] Dashboard (metrics tiles + lead table with inline status updates) and admin integration-status page
- [x] Unit tests (16 passing: qualification, validation, reporting) + `npm run seed:lead` full-journey script
- [x] `npm install`, `npm run lint`, `npm run typecheck`, `npm run test`, `npm run build` all pass
- [x] Live smoke test: dev server + curl against `/`, `/services/ac-repair`, `/request-service`,
      `/dashboard`, `/admin`, and a real POST to `/api/leads` (valid, out-of-area, and
      missing-consent cases all behaved correctly)
- [x] Bumped Next.js 14.2.5 → 14.2.35 (patched known CVE from `npm install` audit)
- [x] Business docs: offer & pricing, ICP, SOW, lead/invalid-lead definitions (`docs/business/`)
- [x] Marketing docs: Google Search campaign structure, keywords, negatives, ad copy, GEO/SEO, analytics plan (`docs/marketing/`)
- [x] Sales docs: one-pager, prospecting email/DM, cold-call opener, discovery questions, audit template, proposal, onboarding questionnaire, objections (`docs/sales/`)
- [x] Agency SOPs: onboarding, campaign-launch, tracking-verification, weekly/monthly, incident-response, credential-mgmt, offboarding (`docs/sop/`)
- [x] Technical docs: architecture, data model, deployment guide (`docs/technical/`), legal-review flags (`docs/legal-review/`), 30-day plan (`docs/business/30-day-launch-plan.md`)
- [x] README with setup + deployment commands

## 6. Current / In-Progress Tasks

- [ ] None open at time of writing — see "Next Actions" for what a human must do next.

## 7. Blocked Tasks (genuine external blockers — not skipped, worked around)

| Item | Blocker type | What was built instead | Exact unblock action |
|---|---|---|---|
| Live Twilio SMS/call tracking | Missing credential | Full adapter + mock mode; missed-call text-back logic complete and tested in mock mode | Create Twilio account, buy a tracking number, set `TWILIO_*` env vars + `TWILIO_MOCK_MODE=false`, `npm install twilio`, uncomment live-send block in `lib/integrations/sms.ts` |
| Live SendGrid/Resend email | Missing credential | Full adapter + mock mode | Create account, set `SENDGRID_API_KEY`, `EMAIL_MOCK_MODE=false`, `npm install @sendgrid/mail`, uncomment `lib/integrations/email.ts` |
| Live Firestore persistence | Missing credential | In-memory mock store with identical interface; all CRUD paths tested against it | Create Firebase project, generate service account, set `FIREBASE_SERVICE_ACCOUNT_JSON` |
| Google Ads account / campaign creation | Missing credential + business decision | Full campaign structure, keyword/negative lists, ad copy, conversion plan documented and ready to paste into a new account | AI Knights or client creates/grants access to a Google Ads account |
| Google Analytics 4 / GTM | Missing credential | Client-side analytics helper is wired and no-ops safely without a Measurement ID | Create GA4 property + GTM container, set `NEXT_PUBLIC_GA4_MEASUREMENT_ID` |
| Scheduled/cron automations (reminders, follow-ups, monthly report) | Technical — no scheduler provisioned | 9 workflows fully coded as callable functions (`functions/follow-up/*`, `functions/reporting/*`), just missing a trigger | Deploy as Firebase Cloud Functions with Cloud Scheduler triggers, or wire to an external cron |
| Legal review of Privacy Policy, consent language, lead-ownership/replacement terms | Legal | Working draft written, explicitly labeled as pending attorney review | Client's/AI Knights' attorney review before public launch |
| Client-verified business facts (license #, years in business, hours, guarantees) | Business — data not yet provided | All fields present as clearly labeled placeholders; nothing invented or presented as verified | Run `docs/sales/client-onboarding-questionnaire.md` with Surf Bros HVAC |
| Domain + hosting | Business decision | Netlify deployment instructions written in README; no domain purchased | Client/AI Knights picks final domain, connects to Netlify |

## 8. Test Results

```
npm run lint       → ✔ No ESLint warnings or errors
npm run typecheck  → ✔ tsc --noEmit clean
npm run test       → ✔ 16/16 tests passed (qualify.test.ts, validation.test.ts, reporting.test.ts)
npm run build      → ✔ Production build succeeds, 17 routes generated
npm run seed:lead  → ✔ Full lead journey verified: submit → qualify → store →
                       notify (mocked) → visible in dashboard data → status
                       transitions → reporting reflects $425 job value
Live smoke test    → ✔ dev server: all 7 checked routes returned HTTP 200;
                       POST /api/leads returned 201 for a valid submission,
                       201 (stored as invalid/outside_service_area) for an
                       out-of-area ZIP, and 400 with field errors for a
                       missing-consent + too-short-description submission
```

**Untested / not yet verified:**
- No live third-party integration has been exercised (all run in mock mode by design — see Blocked Tasks).
- No production Firebase project exists; Firestore security rules have not been written yet.
- No accessibility audit tool (e.g. axe) has been run; only manual review of semantic HTML/labels.
- No load testing.

## 9. Next Executable Action

Run the app locally right now:
```
npm install
npm run dev
# visit http://localhost:3000, submit /request-service, then check /dashboard
```

To move toward a real launch, the single highest-leverage next step is completing
the **client onboarding questionnaire** (`docs/sales/client-onboarding-questionnaire.md`)
with Surf Bros HVAC, since nearly every "blocked" item above (business facts,
license number, tracking number, Google Ads account access, Firebase project)
depends on client-provided information or account access, not further engineering.
