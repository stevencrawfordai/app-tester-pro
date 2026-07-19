# Flower Pot AI — Architecture Reference

Read this before making any structural decision. It explains not just what exists,
but why, so new code stays consistent with the design instead of drifting.

## The System, in One Paragraph

A visitor uses a template site (frontend) with a chatbot and forms. Submissions flow
through a single backend (the hub — nothing talks to the database directly except
the backend) into Firestore. Config data makes each client's business unique. A
provisioning script stamps a template + config into a live client instance. A
dashboard and auth layer let the client see and manage their own business afterward.

## The Ten Blocks

| # | Block | What it is | Only connects to |
|---|---|---|---|
| 1 | Template site | Home/Services/FAQ/Contact, single HTML/CSS/JS | Backend |
| 2 | Chatbot | Groq-powered widget | Backend → Groq API |
| 3 | Forms | Contact/quote capture | Backend |
| 4 | Database | Firestore — leads, chats, client config | Backend only |
| 5 | Backend | FastAPI — the hub | Everything |
| 6 | Payments | Stripe Checkout + Stripe Connect | Backend |
| 7 | Config | Per-client data (name, phone, colors, area) | Provisioning script, database |
| 8 | Provisioning script | Template + config → live instance | Templates, config, database, hosting |
| 9 | Client dashboard | Client's private view: leads, pipeline, settings | Backend |
| 10 | Auth/IAM | Firebase Auth | Gates dashboard |

**Rule: nothing talks to the database except the backend.** The frontend never holds
API keys or database credentials directly — everything routes through backend endpoints.

## Data Model

Firestore uses a **subcollection pattern**, not flat prefixed collection names:

```
/businesses/{client_id}                        <- config, tier, status
/businesses/{client_id}/leads/{lead_id}
/businesses/{client_id}/chats/{chat_id}
/templates/{template_id}                        <- versioned template metadata
```

This is deliberate: it enables one Firestore security rule ("a user can only
read/write documents under their own client_id") instead of hand-managed string
prefixes, and it scales cleanly as more verticals are added.

## Pipeline (Lead Lifecycle)

Every lead moves through exactly one of five stages at a time:

```
new -> contacted -> quoted -> won
                            -> lost
```

Fields on every lead document: `pipeline_stage`, `stage_updated_at`, `urgency`
(urgent/standard — defined per-vertical in that template's chatbot logic).

This one field structure is what makes "Lead Gen," "CRM," and "Sales" the same
system instead of three separate ones — they're all just views of this data.

## Build Order (Dependency-Driven, Not Preference-Driven)

1. Config schema + Firestore structure — the spec everything else builds against
2. Backend core (`/leads`, `/chat` endpoints) — the hub; nothing else testable without it
3. Pipeline logic + dashboard Kanban view
4. One template fully wired end-to-end, by hand, for one dummy client (Fence Co)
5. Provisioning script — only after step 4 works manually; automating a broken
   process just automates the mistake
6. CI/CD
7. Business-generation tool (template factory) — only after one template's pattern
   is proven, so the generator has something real to replicate
8. Remaining verticals, generated via step 7

## Explicit Non-Goals (Don't Build These Yet)

- Multi-vertical marketplace UI
- Reseller/multi-instance management for the Persona 2 buyer
- Revenue projection displays anywhere client-facing (deliberately removed —
  see CLAUDE.md)
- Royalty/equity billing structures (license model is flat-fee only for now)

## When In Doubt

If a new feature request doesn't obviously fit one of the ten blocks above, stop
and ask whether it's actually a new block or a variation of an existing one before
building it as something new.
