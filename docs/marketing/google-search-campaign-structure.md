# Google Search Campaign Structure — Surf Bros HVAC Pilot

**Status:** Designed and ready to implement. No Google Ads account exists yet
— see `docs/business/lead-definitions.md` blocked-items list. This document is
the exact structure to paste into a new account once access is granted.

## Account Structure

```
Account: Surf Bros HVAC
└── Campaign: AC Repair — San Diego County (Search, Search Partners off)
    ├── Ad Group: AC Repair — Branded [n/a for pilot, no brand searches yet]
    ├── Ad Group: AC Repair — General
    ├── Ad Group: AC Repair — Emergency
    └── Ad Group: AC Repair — Not Cooling / Symptoms
└── Campaign: AC Replacement Estimate — San Diego County (Search)
    └── Ad Group: AC Replacement — General
```

Two campaigns keep budget and bidding independent between the primary
(higher-intent, higher-volume) and secondary (higher-value, lower-volume)
services, per master spec's "concentrate on one profitable service" guidance
— AC repair gets the majority of initial budget.

## Budget Framework (test budget, first 30 days)
- AC Repair campaign: 70% of monthly ad budget
- AC Replacement Estimate campaign: 30% of monthly ad budget
- Recommended test budget floor: $1,500–$3,000/month total (confirm with
  client; scale up once cost-per-qualified-lead is known)
- Bid strategy: **Maximize Conversions** for the first 2 weeks (data
  gathering), transition to **Target CPA** once 15+ conversions have
  recorded, per Google Ads' own minimum-data recommendation.

## Geographic Targeting
- Target: the 15 launch ZIP codes in `clients/surf-bros-hvac/locations.json`
  (radius/ZIP targeting, not full-county, to control spend and match the
  MVP service area validation logic).
- Ad schedule: business hours + 2 hours before/after for emergency intent;
  confirm final hours once `clients/surf-bros-hvac/business.json` hours are
  verified.

## Keyword Themes — AC Repair — General
- ac repair san diego
- air conditioning repair near me
- ac not cooling repair
- ac repair service [city/neighborhood]
- same day ac repair san diego
- central air repair san diego

## Keyword Themes — AC Repair — Emergency
- emergency ac repair san diego
- ac repair today
- 24 hour ac repair
- ac stopped working emergency

## Keyword Themes — AC Repair — Symptoms (natural-language, matches FAQ content)
- why is my ac not cooling
- ac blowing warm air
- ac making noise repair
- ac leaking water repair

## Keyword Themes — AC Replacement Estimate
- ac replacement cost san diego
- new ac unit installation estimate
- should i repair or replace my ac
- ac replacement quote san diego

## Negative Keyword List (apply at campaign level)
```
free
diy
jobs
careers
hiring
salary
how to fix
training
certification
course
wholesale
parts only
manual
reddit
youtube
```
Add company names of major national HVAC franchises operating in San Diego
once identified during competitor research, to avoid paying for brand-confused
clicks — do not invent competitor names; add as discovered from search-term
reports.

## Ad Message Framework (Responsive Search Ads)
**Headlines (10-15, mix and test):**
- AC Repair in San Diego County
- Fast AC Repair — Request Service Today
- AC Not Cooling? Get Help Fast
- Same-Day AC Repair Requests
- San Diego AC Repair Specialists
- AC Replacement Estimates Available
- Emergency AC Service Available
- [PLACEHOLDER — add "Licensed & Insured" only once verified]

**Descriptions (4, mix and test):**
- Request AC repair online or call now. A technician will follow up to confirm your appointment.
- Serving San Diego County. Submit your request and we'll be in touch shortly.
- AC replacement estimates available — find out if repair or replace makes more sense.
- Don't wait on a hot day — request service now.

**Final URL:** service-specific landing page (`/services/ac-repair` or
`/services/ac-replacement-estimate`), never the homepage, to keep message
match tight.

## Conversion Events
| Event | Trigger | Where implemented |
|---|---|---|
| `generate_lead` | Lead form submitted successfully | `lib/analytics/events.ts:trackFormSubmit` |
| Google Ads lead conversion | Same trigger, fires alongside GA4 event | `trackFormSubmit`, needs `NEXT_PUBLIC_GOOGLE_ADS_*` env vars |
| `click_to_call` | Visitor taps/clicks the phone number | `components/navigation/ClickToCall.tsx` |
| Google Ads call conversion | Same trigger | `trackClickToCall`, needs `NEXT_PUBLIC_GOOGLE_ADS_CALL_CONVERSION_LABEL` |
| Call-tracking conversion | Inbound call answered/missed via tracking number | `app/api/webhooks/call/route.ts` (import into Ads via call-tracking provider's native integration once live) |

## Retargeting Recommendation
- Build a GA4 audience of site visitors who did not submit the form within
  7 days; retarget with Display or YouTube ads reinforcing the AC repair
  offer. Not built in the pilot (no ad account yet) — documented here so it
  can be added in month 2 once baseline Search performance is known.
