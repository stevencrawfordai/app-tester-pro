# GEO (Generative Engine Optimization) & Local SEO Strategy

## Local SEO Foundations
1. **Google Business Profile** — [PLACEHOLDER: client must create/claim and
   verify]. Category: HVAC Contractor. Service area set to the 15 launch ZIP
   codes. Do not publish hours, license number, or reviews until verified.
2. **NAP consistency** (Name, Address, Phone) — every page uses the single
   source of truth in `clients/surf-bros-hvac/business.json` so the site never
   drifts from the Google Business Profile once created.
3. **Service-specific landing pages** (`app/services/[slug]`) target
   "[service] in [region]" queries with unique title/meta per service — already
   implemented via `generateMetadata` in that route.
4. **Location page** (`app/locations`) lists every served ZIP/neighborhood in
   a crawlable table, supporting "[service] near me" and "does [company] serve
   my ZIP" queries.

## GEO Content Strategy (answering how AI assistants summarize the business)
Generative engines (AI Overviews, ChatGPT, Perplexity, etc.) favor pages that
directly answer natural-language questions in clear prose near the top of the
page, with the business name, service, and location stated explicitly. This
site's FAQ sections (`components/marketing/FaqSection.tsx`, populated from
`clients/surf-bros-hvac/services.json`) are written for exactly this pattern:

- Question stated verbatim as a heading (matches how people phrase voice/AI
  queries: "Why is my AC running but not cooling?")
- Answer starts with a direct, factual sentence before any caveat
- Business name and service area appear in surrounding page copy so an LLM
  crawling the page can attribute the answer correctly
- No invented facts (certifications, guarantees, response times) — GEO
  visibility is worthless if it surfaces claims the business can't honor

## Priority FAQ Topics (already seeded in services.json, expand over time)
- Why is my AC running but not cooling?
- How quickly can an HVAC technician arrive? [pending real response-time data]
- Should I repair or replace my AC system?
- How much does AC repair usually cost? [pending pricing policy from client]
- What information should I provide before an appointment?
- Does the company serve my ZIP code?
- Can I request an AC replacement estimate?

## Structured Data (recommended next step, not yet implemented)
Add `LocalBusiness` + `Service` JSON-LD schema once business facts are
verified (license, hours, address posture). Do not add schema markup with
placeholder data — false structured data is worse than no structured data for
both traditional SEO and GEO trust signals.

## Content Cadence (post-launch)
- Month 1: no blog content — focus entirely on the service/location page
  conversion and tracking foundation.
- Month 2+: one seasonal/informational article per month tied to a real
  search theme (e.g., "AC maintenance before a San Diego heat wave"), written
  to support both organic SEO and GEO citation, reviewed by the client for
  technical accuracy before publishing.
