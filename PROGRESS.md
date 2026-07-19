# Progress Log

Update this file at the end of every Claude Code session: what was completed,
what was tested and confirmed working, and what the next session should start with.
Read this first thing in every new session, alongside CLAUDE.md.

---

## Session Log

### 2026-07-19 — Steps 0-4: repo setup, Terraform skeleton, backend core, pipeline/dashboard, Fence Co template
- Status: Done for this pass (Steps 0-4 of the build order); Stripe, provisioning
  script, CI/CD, and business-generation tool are explicitly out of scope for
  this pass and not started.
- Completed:
  - Step 0: Repo scaffold copied in (CLAUDE.md, ARCHITECTURE.md, docs/sops,
    templates/fence-lead-gen config files).
  - Step 1: `infra/terraform/*.tf` — Firestore (native mode) + security rules
    enforcing the subcollection/client_id pattern, Cloud Run service for the
    backend, two service accounts (backend runtime, CI/CD deployer) with
    least-privilege IAM bindings, a free-tier error-rate monitoring alert.
    Not applied — no GCP credentials in this environment. See
    `infra/terraform/README.md` for the apply steps to run from Cloud Shell.
  - Step 2: `platform/backend/` — FastAPI app with `/health`,
    `POST /businesses/{client_id}/leads` (public), `GET`/`PATCH .../leads`
    (Firebase-Auth-gated, `client_id` custom claim must match the path),
    `POST /businesses/{client_id}/chat` (public, proxies Groq
    `llama-3.3-70b-versatile`). Firestore access is behind a
    `LeadsRepository` interface with a real implementation
    (`FirestoreLeadsRepository`, unexercised — needs real GCP creds) and an
    in-memory fake (`InMemoryLeadsRepository`, seeded with the
    `demo-fence-co` business) used for local dev and tests so the whole
    stack runs with zero cloud credentials.
  - Step 3: Urgency tagging (`app/services/pipeline.py`, per-vertical
    keyword list, fence-lead-gen only so far) wired into both `/leads` and
    `/chat`. Client dashboard (`platform/dashboard/index.html`, single
    HTML/CSS/JS file) — 5-column Kanban (new/contacted/quoted/won/lost),
    urgent leads sorted to top of New, drag-and-drop plus an accessible
    stage `<select>` per card, both calling `PATCH .../leads/{id}/stage`.
    Firebase Auth wired for when a real project config is added; runs in a
    debug mode (client_id prompt + `X-Debug-Client-Id` header) until then.
  - Step 4: `templates/fence-lead-gen/site/index.html` — Home/Services/FAQ/
    Contact single-file site for the `demo-fence-co` config, contact/quote
    form posting to `/leads`, floating chat widget posting to `/chat`,
    plus `robots.txt`, `sitemap.xml`, `llms.txt`, and inline JSON-LD
    LocalBusiness schema per the template-production SOP.
- Tested/verified:
  - `pytest` in `platform/backend`: 19/19 passing (leads CRUD + auth
    gating, urgent-keyword tagging, chat happy path + 404/502 handling,
    health check), all against the in-memory fake.
  - Live smoke test: ran `uvicorn` locally and hit every endpoint with
    `curl` (health, create lead standard + urgent, list without auth →
    401, list with debug auth → 200, unknown client → 404).
  - Dashboard: served locally, driven with Playwright/Chromium — debug
    sign-in, urgent lead sorts to top of New, dragging/selecting a card
    into Contacted issues the real PATCH and the board reflects it.
    Screenshotted.
  - Fence Co site: served locally, driven with Playwright — services
    render from config, quote form submits and shows the success state,
    chat widget correctly shows a graceful fallback message when Groq
    returns an error (expected, since `GROQ_API_KEY` is still the
    placeholder). Screenshotted.
  - Terraform: **not** validated — `terraform` CLI isn't available in this
    environment. Written against the `google`/`google-beta` provider docs
    but review it (`terraform validate`/`plan`) before applying.
- Not yet done / real credentials needed to verify:
  - Real Firestore (`FirestoreLeadsRepository`), real Groq replies, real
    Firebase Auth token verification, real Stripe — all require live
    credentials this environment doesn't have. Fill in
    `platform/backend/.env` (copy from `.env.example`) and
    `infra/terraform/terraform.tfvars` (copy from the `.example`) with
    real values, then re-run the smoke tests above against the real
    backends.
  - `USE_IN_MEMORY_STORE` must be set to `false` before deploying anywhere
    real — it defaults to `true` for local/dev convenience.
- Next session should start with: Step 5 (provisioning script) — per
  ARCHITECTURE.md's build order, only after this step's manual/local
  end-to-end pass is confirmed against real Firestore/Groq/Firebase, not
  before.

<!-- Add a new entry above this line after each session, most recent first -->
