# AI Knights HVAC Revenue Engine — Offer & Pricing

## Product Name
**AI Knights HVAC Revenue Engine**

## Positioning Statement
For HVAC companies that are losing opportunities to slow websites, missed calls,
and inconsistent follow-up, the AI Knights HVAC Revenue Engine is a connected
customer-acquisition and follow-up system that captures, qualifies, routes, and
tracks service requests from first click through completed job — so marketing
spend can be tied to booked revenue instead of guesswork.

## Value Proposition
- A high-converting, service- and location-specific website presence
- Every call and form submission captured, validated, and routed within minutes
- Missed calls automatically recovered with an instant text-back
- A single dashboard showing lead status, appointments, and revenue by source
- Clear cost-per-lead and cost-per-booked-job data to guide ad spend decisions

## Ideal Client Profile
See `docs/business/ideal-client-profile.md`.

## Scope of Work (Pilot / Installation)
1. Landing page(s) for the primary and secondary service, built on the shared
   AI Knights template and populated with the client's real branding and copy.
2. Lead capture: click-to-call, lead form, Firestore-backed lead pipeline.
3. Call tracking number and missed-call text-back automation.
4. Contractor notification (email + SMS) on every new lead.
5. Customer confirmation email on every submission.
6. Lead dashboard with status pipeline and basic reporting.
7. Google Search campaign structure: keyword themes, negative keywords, ad
   copy, and conversion tracking plan (client creates/owns the ad account;
   AI Knights configures and manages it).
8. Privacy policy and consent language.
9. Client training on the dashboard and lead-status workflow.

## Pricing Structure
| Item | Range | Recommended |
|---|---|---|
| Installation (one-time) | $5,000–$7,500 | **$6,000** |
| Monthly management | $3,000–$5,000/mo | **$4,000/mo** |
| Advertising spend | Paid directly by client (ad platform billing) | n/a |
| Optional: qualified-lead or booked-appointment fee | Negotiated add-on | Not included in base pilot |

**Recommendation rationale:** the midpoint of each range keeps the offer
competitive for a first pilot client while covering ~40-60 hours of setup work
and ongoing weekly optimization, monitoring, and reporting. Move toward the top
of the range once the case study exists (see `docs/sales/case-study-template.md`).

## Payment Structure
- 50% of installation fee due at signed agreement, 50% due at launch.
- Monthly management fee billed in advance, starting the month of launch.
- Client is billed directly by the ad platform (or funds a dedicated ad
  budget account) — AI Knights never takes custody of ad spend.

## 90-Day Engagement Structure
- **Days 1–14 (Setup):** onboarding, architecture confirmation, landing page
  build, tracking verification, campaign structure build.
- **Days 15–30 (Launch):** campaign goes live, dashboard training, first real
  leads flow through the system.
- **Days 31–60 (Optimize):** weekly review of lead quality, cost per
  qualified lead, and appointment/close rates; landing page and keyword
  adjustments based on data.
- **Days 61–90 (Review & Renew):** full performance review, case-study
  draft, renewal or expansion conversation.

## Client Responsibilities
- Provide accurate business information (license, hours, service area, pricing
  posture) during onboarding.
- Fund and maintain the Google Ads account (or grant AI Knights billing access).
- Respond to routed leads within the agreed response-time window.
- Update lead status in the dashboard (or provide job outcome data another way).
- Approve landing page copy and claims before publish.

## AI Knights Responsibilities
- Build and maintain the technical system (site, forms, tracking, dashboard).
- Configure and manage the ad campaign within the agreed budget guidance.
- Monitor lead quality and automation health; alert the client to issues.
- Deliver monthly performance reporting.
- Recommend optimization changes based on data, not guesswork.

## Exclusions
- HVAC technical diagnosis, pricing, contract terms, or licensing — these
  remain the licensed contractor's responsibility at all times.
- CRM systems beyond the internal Firestore lead pipeline (available as a
  paid add-on if the client wants a full CRM integration).
- Content/ad claims the client cannot substantiate (guarantees, awards,
  certifications, specific response times) — not published until verified.

## Lead Definition / Invalid-Lead Definition / Replacement Policy
See `docs/business/lead-definitions.md`.

## Response-Time Expectations
- AI Knights: qualified leads are routed (email + SMS) within the same
  automated cycle as submission (real-time, see `lib/automation/workflows.ts`).
- Client: recommended target is contact within 5 minutes during business
  hours, and within 30 minutes outside business hours, for maximum conversion.
  This is a recommendation, not a guarantee, until client staffing confirms it.

## Reporting Expectations
- Weekly: informal check-in on lead volume/quality during the optimization phase.
- Monthly: formal report — see `docs/sop/monthly-reporting-checklist.md` and
  the metrics defined in `lib/analytics/reporting.ts`.

## Renewal and Expansion Strategy
- At day 75, schedule the day-90 review call using performance data.
- Offer renewal at the same terms, or an expanded scope (second service
  category, additional ZIP codes, or additional ad channel) if cost-per-
  qualified-lead and close rate support it.
- Use the completed case study (`docs/sales/case-study-template.md`) to begin
  prospecting the second HVAC client in the same or an adjacent market.
