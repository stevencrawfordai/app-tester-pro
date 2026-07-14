# 30-Day Business Launch Plan — AI Knights HVAC Revenue Engine

Each day lists: Objective | Deliverable | Completion Test | Revenue Connection

## Week 1 — Offer, Pricing, and Architecture

**Day 1** — Finalize offer and pricing | `docs/business/offer-and-pricing.md` | Offer can be explained in under 1 minute | Sets the number every future deal is priced against.
**Day 2** — Finalize qualification rules and lead definitions | `docs/business/lead-definitions.md`, `lib/lead-routing/qualify.ts` | Unit tests pass (`npm run test`) | Prevents billing disputes over lead quality later.
**Day 3** — Build sales one-pager and proposal template | `docs/sales/one-pager.md`, `docs/sales/proposal-template.md` | Reviewed for clarity by a non-technical reader | Directly usable in first sales call.
**Day 4** — Build discovery-call script and audit template | `docs/sales/cold-call-opener-and-discovery-questions.md`, `docs/sales/hvac-marketing-audit-template.md` | Dry-run the script out loud, time it under 10 min | Speeds up qualifying real prospects.
**Day 5** — Design system architecture and data model | `docs/technical/architecture.md`, `types/lead.ts`, `types/client.ts` | Diagram reviewed against master spec section 5 | Prevents costly rework once building starts.
**Day 6** — Design client-config architecture | `config/`, `clients/surf-bros-hvac/*.json` | A second client folder could be added without touching `app/` | Enables reselling the system to client #2 later.
**Day 7** — Week 1 checkpoint: offer is priceable and sellable | PROJECT_STATUS.md updated | All Week 1 deliverables exist | —

## Week 2 — MVP Build

**Day 8** — Scaffold Next.js/Firebase project | `package.json`, `tsconfig.json`, `next.config.js` | `npm install` succeeds | Technical foundation for everything else.
**Day 9** — Build lead data model + validation | `types/lead.ts`, `lib/validation/lead.ts` | Vitest validation suite passes | Prevents garbage-in leads from day one.
**Day 10** — Build Firestore adapter with mock fallback | `lib/firebase/*` | `npm run seed:lead` stores and retrieves a lead | De-risks launch even before Firebase project exists.
**Day 11** — Build notification workflows | `functions/notifications/*` | Seed script shows mocked email/SMS sends | Contractor never misses a lead once live.
**Day 12** — Build landing page + lead form copy | `app/page.tsx`, `app/services/[slug]`, `components/forms/LeadForm.tsx` | Manual browser test of full form submission | This is the asset that converts ad clicks into leads.
**Day 13** — Build dashboard | `app/dashboard`, `components/dashboard/*` | Dashboard shows seeded lead and status can be changed | Client visibility into what they're paying for.
**Day 14** — Week 2 checkpoint: MVP works end-to-end | `npm run build` succeeds, `PROJECT_STATUS.md` test log updated | A test lead completes the full workflow | —

## Week 3 — Testing, Campaign Prep, and Launch

**Day 15** — Full workflow test pass | `npm run lint && npm run typecheck && npm run test && npm run build` | All green | Confidence to launch without embarrassing bugs.
**Day 16** — Build Google Search campaign structure | `docs/marketing/google-search-campaign-structure.md` | Keyword/negative lists reviewed | This is what turns ad spend into leads.
**Day 17** — Write ad copy and GEO/local SEO content | `docs/marketing/geo-local-seo-strategy.md` | FAQ content matches real search queries | Improves both paid and organic conversion.
**Day 18** — Verify analytics/conversion tracking plan | `docs/marketing/analytics-and-conversion-tracking-plan.md` | GA4/Ads events fire in a test environment (once credentials exist) | No campaign should launch blind.
**Day 19** — Client onboarding and training materials | `docs/sales/client-onboarding-questionnaire.md`, `docs/sop/client-onboarding-checklist.md` | Checklist walked through with a stand-in client | Reduces launch-day surprises.
**Day 20** — Deploy to Netlify + connect domain | `README.md` deployment section | Live URL returns 200 | Nothing sells until it's live.
**Day 21** — Week 3 checkpoint: pilot launched | Launch quality gate passed (see `docs/technical/architecture.md`) | Live URL + working form + notifications | First dollar of ad spend can now go live.

## Week 4 — Early Performance, Case Study, and Outreach

**Day 22** — Review early lead quality and response time | Dashboard + `lib/analytics/reporting.ts` metrics | At least one real lead processed | Confirms the system works with real traffic.
**Day 23** — Fix any workflow issues found | Updated code + `PROJECT_STATUS.md` blocked/next-actions | Issue resolved or clearly logged as blocked | Protects client trust in the pilot.
**Day 24** — Build case-study framework | `docs/sales/case-study-template.md` | Template ready to fill with real numbers at day 60/90 | This is the asset that sells client #2.
**Day 25** — Build prospect list for AI Knights outreach | (Cowork) `AI Knights/Prospects/` | 20+ named HVAC prospects in San Diego County | Fuels the next sale.
**Day 26** — Begin outreach (email/DM/cold call) | `docs/sales/prospecting-email-and-dm.md` sent | 10+ prospects contacted | Starts the pipeline for $50k/mo goal.
**Day 27** — Schedule sales calls | Calendar bookings | 2+ discovery calls booked | Converts outreach into revenue conversations.
**Day 28** — Monthly reporting dry run | `docs/sop/monthly-reporting-checklist.md` | Report generated from real or seeded data | Proves the reporting promise to the client.
**Day 29** — Weekly optimization checklist run | `docs/sop/weekly-optimization-checklist.md` | Checklist completed, actions logged | Establishes the operating rhythm for months 2-3.
**Day 30** — 30-day retrospective | Updated `PROJECT_STATUS.md` | Retro documented: what worked, what to change | Sets the agenda for the day-90 renewal conversation.
