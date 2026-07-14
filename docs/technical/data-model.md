# Data Model

## Firestore Collection: `leads`
See `types/lead.ts` for the authoritative TypeScript definition. Summary:

| Field | Type | Notes |
|---|---|---|
| id | string | Document ID |
| clientSlug | string | Which client this lead belongs to (supports multi-client on one Firestore project) |
| name, phone, email | string | Contact info |
| serviceAddress, zip | string | Location |
| serviceRequested | string | Service slug, e.g. `ac-repair` |
| problemDescription | string | Customer-reported symptoms only, never a diagnosis |
| propertyType, decisionMakerStatus, systemAgeYears, urgency, preferredContactTime | enum/number | Qualification inputs |
| source | enum | `form` \| `phone_call` \| `missed_call_text_back` \| `manual` |
| campaign, keyword, landingPage, gclid | string | Attribution |
| consentGiven, consentTimestamp, consentText | bool/string | Compliance record |
| status | enum (14 values) | See pipeline below |
| assignedRepresentative | string | Dispatcher/tech |
| notes | array | Freeform dispatcher notes with timestamps |
| appointmentDate, estimateValue, jobValue, lostReason, invalidReason | mixed | Outcome tracking |
| createdAt, updatedAt | ISO string | Audit trail |

## Lead Status Pipeline
```
new → validation_pending → qualified ─┬─→ contact_attempted → contacted →
                                       │     appointment_scheduled →
                                       │     estimate_scheduled →
                                       │     estimate_completed →
                                       │     job_won | job_lost
                                       │
                                       └─→ follow_up_required → review_requested → closed
                    ↘ invalid (terminal, with invalidReason)
```

## Config "Documents" (flat JSON, not Firestore — see `types/client.ts`)
`clients/<slug>/business.json`, `branding.json`, `services.json`,
`locations.json`, `offers.json`, `integrations.json` — loaded and typed by
`config/client.ts`. Kept as versioned files (not database rows) so client
configuration changes are code-reviewable and deployable like any other change.

## Relationships
- One `Lead.clientSlug` → one `clients/<slug>/*.json` config bundle.
- One `Lead.serviceRequested` → one entry in that client's `services.json`.
- One `Lead.zip` → validated against that client's `locations.json`.
- Reporting (`lib/analytics/reporting.ts`) aggregates `Lead[]` filtered by
  `clientSlug`; no separate reporting table exists — metrics are always
  computed live from the lead collection.
