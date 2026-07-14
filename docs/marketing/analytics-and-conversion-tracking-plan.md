# Analytics & Conversion Tracking Plan

## Tools
- **Google Analytics 4** — site-wide behavior, funnel visibility (`NEXT_PUBLIC_GA4_MEASUREMENT_ID`)
- **Google Tag Manager** — optional, for non-engineers to add tags later (`NEXT_PUBLIC_GTM_CONTAINER_ID`)
- **Google Ads conversion tracking** — ties ad spend to leads and calls
- **Call-tracking provider** (CallRail recommended) — attributes calls to campaign/keyword

## Events Implemented (see `lib/analytics/events.ts`)
| Event | Fires when | GA4 | Google Ads |
|---|---|---|---|
| Page view | Every navigation | `trackPageView` | n/a |
| `generate_lead` | Lead form submitted successfully | Yes | Yes (`send_to` conversion label) |
| `click_to_call` | Phone number clicked/tapped | Yes | Yes (call conversion label) |

All three are safe no-ops until `NEXT_PUBLIC_GA4_MEASUREMENT_ID` /
`NEXT_PUBLIC_GOOGLE_ADS_*` env vars are set — the site works and collects
leads with zero tracking configured, but campaign optimization requires these
to be wired up before spend begins.

## Server-Side Attribution
The lead form captures `utm_campaign`, `utm_term`, and `gclid` from the URL
query string and stores them on the `Lead` record (`campaign`, `keyword`,
`gclid` fields — see `types/lead.ts` and `components/forms/LeadForm.tsx`).
This lets the dashboard compute revenue-by-source even before a full GA4/Ads
integration exists, since attribution lives with the lead record itself.

## Funnel Definition
```
Ad impression → Click → Landing page view → Form start → Form submit (generate_lead)
                                           ↘ Click-to-call (click_to_call)
Form submit / Call → Lead stored → Qualified → Contacted → Appointment →
Estimate → Job Won/Lost
```
The first half (impression → generate_lead/click_to_call) is measured by
GA4/Ads once connected. The second half (Lead stored → Job Won/Lost) is
measured natively by the dashboard/reporting engine
(`lib/analytics/reporting.ts`) regardless of ad-platform connectivity — this
is the key differentiator: marketing performance and job outcome data live in
one system.

## Verification Checklist (see also `docs/sop/tracking-verification-checklist.md`)
1. Submit a real test lead through the live site and confirm it appears in
   GA4 Realtime as a `generate_lead` event.
2. Click the phone number on mobile and confirm a call is logged by the
   call-tracking provider.
3. Confirm the Google Ads conversion action shows a test conversion within
   24 hours (Ads conversion reporting has a delay).
4. Confirm the dashboard shows the same test lead with correct
   campaign/keyword attribution.

## Cost & ROI Metrics (become live once ad spend data exists)
`lib/analytics/reporting.ts` already computes cost-per-lead, cost-per-
qualified-lead, cost-per-appointment, cost-per-acquired-customer, and
return-on-ad-spend whenever an `adSpend` figure is supplied — currently `null`
in the dashboard because no ad account exists yet. Once Google Ads is live,
pull the period spend figure (manually at first, via API later) into the
`buildMonthlyReport` / dashboard call to activate these metrics.
