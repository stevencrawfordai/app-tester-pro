# Flower Pot AI — Backend

FastAPI hub (ARCHITECTURE.md block 5). Nothing else — template sites,
chatbot, forms, dashboard — talks to Firestore directly; everything routes
through this service.

## Local setup

```bash
cd platform/backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements-dev.txt
cp .env.example .env   # defaults already run fully in-memory, no GCP needed
```

## Run

```bash
source venv/bin/activate
uvicorn app.main:app --reload --port 8099
```

By default `USE_IN_MEMORY_STORE=true`, so it runs with no GCP/Firebase
credentials at all, seeded with the `demo-fence-co` business from
`templates/fence-lead-gen/config.example.json`. Set it to `false` and
provide `GOOGLE_APPLICATION_CREDENTIALS` to run against real Firestore.

## Test

```bash
source venv/bin/activate
pytest
```

## Manual smoke test (curl)

```bash
curl http://127.0.0.1:8099/health

# Public — visitor submits the contact/quote form
curl -X POST http://127.0.0.1:8099/businesses/demo-fence-co/leads \
  -H 'Content-Type: application/json' \
  -d '{"name":"Jane Homeowner","phone":"6195559999","message":"Looking for a quote on vinyl fencing"}'

# Dashboard-only — X-Debug-Client-Id bypasses Firebase Auth in
# local/test ENVIRONMENT only; deployed environments require a real
# Bearer <Firebase ID token> with a client_id custom claim instead.
curl http://127.0.0.1:8099/businesses/demo-fence-co/leads \
  -H 'X-Debug-Client-Id: demo-fence-co'

curl -X PATCH http://127.0.0.1:8099/businesses/demo-fence-co/leads/<lead_id>/stage \
  -H 'Content-Type: application/json' -H 'X-Debug-Client-Id: demo-fence-co' \
  -d '{"pipeline_stage":"contacted"}'

# Public — chatbot widget. Requires a real GROQ_API_KEY in .env; with the
# placeholder key this correctly returns 502.
curl -X POST http://127.0.0.1:8099/businesses/demo-fence-co/chat \
  -H 'Content-Type: application/json' \
  -d '{"session_id":"sess-1","message":"Do you install vinyl fencing?"}'
```

## What's not wired up yet

- Real Firestore has not been exercised — `FirestoreLeadsRepository` is
  written against the same interface as the in-memory fake and follows
  the subcollection pattern from `infra/terraform/firestore.tf`, but
  needs a real GCP project + `GOOGLE_APPLICATION_CREDENTIALS` to verify.
- Real Groq calls — needs a real `GROQ_API_KEY`.
- Real Firebase Auth token verification — needs a real Firebase project;
  `X-Debug-Client-Id` stands in for local/test.
- Stripe (Checkout + Connect) — out of scope for this pass (Step 2 of the
  build order in PROGRESS.md), not started.
- Provisioning script, CI/CD, business-generation tool — later steps, not
  started.
