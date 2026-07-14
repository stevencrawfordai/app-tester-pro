# Deployment & Integration Guide

## Local Development
```bash
npm install
cp .env.example .env.local   # edit as needed; all integrations default to mock mode
npm run dev                  # http://localhost:3000
npm run seed:lead            # drives a lead through the full workflow
npm run test                 # unit tests
npm run lint && npm run typecheck && npm run build   # full quality gate
```

## Deploying to Netlify
1. Push this repository to GitHub (or connect Netlify directly to the repo).
2. In Netlify: **New site from Git** → select the repo → build command
   `npm run build`, publish directory `.next` (Netlify's Next.js runtime
   plugin handles this automatically when it detects `next.config.js`).
3. Set every variable from `.env.example` in Netlify's Environment Variables
   UI (Site settings → Environment variables). Leave integration keys blank
   and `*_MOCK_MODE=true` until each is ready to go live.
4. Connect the client's domain under Domain settings once confirmed.
5. Trigger a deploy; verify the launch quality gate (see below).

## Enabling Each Integration (from mock to live)

**Firebase / Firestore**
1. Create a Firebase project, enable Firestore.
2. Generate a service account key (Project Settings → Service Accounts).
3. Set `FIREBASE_SERVICE_ACCOUNT_JSON` to the full JSON as a single-line
   string, plus the `NEXT_PUBLIC_FIREBASE_*` client config values.
4. Write and deploy Firestore security rules before any client-side Firebase
   Auth-gated access is added (not required for the current server-only MVP).

**Twilio (SMS / missed-call text-back)**
1. Create a Twilio account, buy a phone number.
2. `npm install twilio`, uncomment the live-send block in
   `lib/integrations/sms.ts`.
3. Set `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_TRACKING_NUMBER`,
   `TWILIO_MOCK_MODE=false`.

**Email (SendGrid or Resend)**
1. Create an account, verify a sending domain.
2. `npm install @sendgrid/mail` (or `resend`), uncomment the live-send block
   in `lib/integrations/email.ts`.
3. Set the relevant API key and `EMAIL_MOCK_MODE=false`.

**Call tracking (CallRail or equivalent)**
1. Create an account, provision a tracking number.
2. Point the provider's inbound-call webhook at
   `POST https://<domain>/api/webhooks/call`.
3. Set `CALL_TRACKING_API_KEY`, `CALL_TRACKING_ACCOUNT_ID`,
   `CALL_TRACKING_MOCK_MODE=false`. Add webhook signature verification
   before going live (noted as a TODO in the route handler).

**Google Calendar**
1. Create OAuth credentials, complete the consent flow for the calendar owner.
2. `npm install googleapis`, implement the live call in
   `lib/integrations/calendar.ts` (currently a documented stub).
3. Set `GOOGLE_CALENDAR_*` env vars and `CALENDAR_MOCK_MODE=false`.

**GA4 / Google Ads**
1. Create a GA4 property and Google Ads conversion actions.
2. Set `NEXT_PUBLIC_GA4_MEASUREMENT_ID` and the `NEXT_PUBLIC_GOOGLE_ADS_*`
   values — no code change needed, `lib/analytics/events.ts` picks them up
   automatically.

**Scheduled automations (reminders, follow-ups, monthly report)**
1. Deploy the functions in `functions/follow-up/` and `functions/reporting/`
   as Firebase Cloud Functions (or any Node cron runner).
2. Attach a Cloud Scheduler trigger per the cadence documented in
   `lib/automation/workflows.ts` (e.g., every 15-30 min for reminders, daily
   for follow-up sweeps, monthly for reporting).

## Launch Quality Gate (must pass before going live with real ad spend)
- [ ] Live URL returns 200 and is on the client's real domain
- [ ] Form submission works end-to-end (test lead visible in dashboard)
- [ ] Telephone number (real or tracking number) is correct and dials out
- [ ] Contractor notification received for a real test lead
- [ ] Dashboard shows accurate, current data
- [ ] Privacy page is accessible and reviewed
- [ ] GA4/Ads conversion events verified firing (see
      `docs/sop/tracking-verification-checklist.md`)
- [ ] A full test lead has been walked through the entire pipeline manually
