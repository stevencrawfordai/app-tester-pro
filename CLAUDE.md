PROJECT: Flower Pot AI — turnkey AI business template platform.

CURRENT SCOPE: One vertical only — Fence Company lead-gen business.
Do not build the marketplace, multi-vertical system, or reseller features yet.
See ARCHITECTURE.md for the full system design and reasoning before making
structural decisions.

STACK:
- Backend: FastAPI, deployed on Cloud Run
- Database: Firestore, subcollection pattern:
    /businesses/{client_id}/leads/{lead_id}
    /businesses/{client_id}/chats/{chat_id}
  NOT flat prefixed collections like fence_acme_leads.
- AI: Groq API, model "llama-3.3-70b-versatile"
- Auth: Firebase Auth
- Payments: Stripe Checkout (buying a template) + Stripe Connect (client's own
  customer payments route to the client's own account, not ours)
- Frontend: single-file HTML/CSS/JS per template, no framework, no build step
- Infra: Terraform under /infra/terraform — do not suggest manual gcloud
  commands for anything that belongs in Terraform
- CI/CD: GitHub Actions under /infra/.github/workflows
- Dev environment: Google Cloud Shell, Chromebook — this is fixed, do not
  suggest alternatives

DATA RULES:
- Every lead document has: pipeline_stage (new/contacted/quoted/won/lost),
  stage_updated_at (server timestamp), urgency (urgent/standard)
- Every template's config.schema.json carries a schema_version field
- Never fabricate or display projected business revenue numbers anywhere
  client-facing (marketplace listings, demo pages, dashboard) — this was a
  deliberate decision, do not reintroduce it

CONVENTIONS:
- Python file writing in terminal uses heredoc syntax: cat > file.py << 'PYEOF'
- Python string replacement preferred over sed for HTML edits with
  entities/multiline content
- venv activation: source ~/aiknights/api/venv/bin/activate (if reused from
  prior projects) — otherwise create a fresh venv per this repo
- gcloud project must be set at session start: gcloud config set project ai-knights-os

OUTPUT STANDARD:
- Complete working files, not fragments or placeholders like "# add logic here"
- If a secret/API key is needed, use a clearly labeled placeholder and tell me
  exactly where to replace it
- Test commands (curl, etc.) should be provided alongside any new endpoint
- After completing a working, tested piece of work, update PROGRESS.md with
  what was done, what was verified, and what should happen next
