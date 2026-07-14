# Lead Definitions, Invalid-Lead Criteria, and Replacement Policy

## Qualified Lead Definition
A lead is **qualified** when all of the following are true (implemented in
`lib/lead-routing/qualify.ts`):
1. Consent to be contacted was recorded (checkbox + timestamp).
2. The service address ZIP code is inside the client's approved service area.
3. The requested service is one of the client's offered services.
4. The submitter is a homeowner, landlord, or property manager (not an
   unauthorized tenant).
5. The message does not match known job-applicant, vendor/supplier, or spam
   patterns.
6. At least one valid contact method (phone or email) is present.
7. The submission is not a duplicate of an existing lead for the same phone
   number and service within the **7-day duplicate window**.

## Invalid-Lead Reasons (`InvalidLeadReason` in `types/lead.ts`)
| Reason | Meaning |
|---|---|
| `outside_service_area` | ZIP code not in the approved launch area |
| `job_applicant` | Message resembles someone applying for a job |
| `vendor_solicitation` | Message resembles a vendor/supplier pitch |
| `spam_or_bot` | Message matches known spam patterns, or honeypot field was filled |
| `duplicate` | Same phone + service submitted again within 7 days |
| `unauthorized_contact` | Submitter is a tenant without authority to approve service |
| `missing_consent` | No consent recorded |
| `unreachable_invalid_contact_info` | No usable phone or email provided |
| `other` | Unknown service requested or another edge case — flagged for manual review |

## Lead Replacement / Credit Policy
- Leads marked `invalid` by the automated system are **not billed** under any
  future per-lead or per-appointment fee structure (the pilot's flat
  install + management pricing means this does not affect the base fee).
- If a client disputes a lead marked `qualified` (e.g., they believe it was
  actually spam or out of area), the dispute is handled per
  `docs/sop/lead-dispute-sop.md`. Disputes must be raised within 5 business
  days of the lead's `createdAt` timestamp.
- A lead that is qualified but never answered by the client is **not** eligible
  for replacement — response speed is a client responsibility per the SOW.
- Under any future qualified-lead or booked-appointment fee add-on, disputed
  leads confirmed invalid by AI Knights review are credited against the next
  invoice, not refunded in cash.

## What the System Does NOT Do
Per master spec section 10, the qualification engine never makes an HVAC
technical diagnosis. It only organizes customer-reported symptoms
(`problemDescription`, `commonProblems` on the service). All diagnosis,
pricing, and contract terms remain the licensed HVAC contractor's
responsibility.
