# Legal, Privacy & Trust — Flagged Items for Professional Review

This document exists so nothing gets published or executed without human,
professional sign-off. Nonlegal build work was not blocked by these items —
see `PROJECT_STATUS.md` for what was built in parallel.

## Requires a Qualified Attorney
- `app/privacy/page.tsx` — working draft privacy policy; needs review for the
  client's actual jurisdiction and data practices before public launch.
- `docs/business/statement-of-work.md` — template SOW; needs review before
  execution as a binding contract, especially the termination and lead-
  dispute/credit clauses.
- Consent language in `components/forms/LeadForm.tsx` and the `consentText`
  stored on each `Lead` record — confirm this satisfies TCPA (telephone
  consumer protection) requirements for SMS/call outreach in California.
- Any future review-request automation (`functions/follow-up/review-requests.ts`)
  should be checked against Google's and any relevant platform's review-
  solicitation policies before going live.

## Requires the Client's Licensed HVAC Contractor
- All FAQ answers in `clients/surf-bros-hvac/services.json` are marked
  `[PLACEHOLDER - HVAC contractor to confirm/edit]` where they touch technical
  claims (diagnosis logic, repair-vs-replace guidance). The system is
  designed to never make a technical HVAC diagnosis itself (master spec
  section 10) — only to organize customer-reported symptoms.
- Any published guarantee, warranty, or financing claim
  (`clients/surf-bros-hvac/offers.json`) requires explicit contractor/owner
  sign-off — none are currently published.

## Requires an Advertising-Platform Specialist (or careful self-verification)
- Google Ads policy compliance for HVAC/home-services vertical (e.g., Local
  Services Ads licensing verification requirements) before scaling spend.
- Call-recording consent requirements for the call-tracking number — California
  is a two-party consent state; confirm the tracking provider's built-in
  consent announcement satisfies this before recording calls.

## Requires an Accountant / Business Advisor
- Final pricing structure and payment terms in
  `docs/business/offer-and-pricing.md` — sanity-checked here for a first
  pilot, but not reviewed against AI Knights' actual cost structure and
  margin targets.

## Data Practices Already Built to a Lawful, Transparent Standard
- Consent is captured with a timestamp on every lead (no implied consent).
- No private consumer data is scraped or purchased from third parties.
- No leads are fabricated or falsely attributed as customer-initiated.
- No unverified savings, revenue, or ranking claims appear anywhere in the
  codebase or docs — everywhere a real number would go, a `[PLACEHOLDER]` or
  "pending verification" marker is used instead.
- Data minimization: the lead form only collects fields with a stated
  purpose (see `types/lead.ts` and the privacy policy draft).
