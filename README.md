# Flower Pot AI

Turnkey AI business template platform. Current scope: one vertical
(fence-lead-gen). See `CLAUDE.md` for standing conventions and
`ARCHITECTURE.md` for the full system design before making structural
changes. `PROGRESS.md` has the session-by-session build log.

## Layout

```
platform/backend/        FastAPI hub — the only thing that touches Firestore
platform/dashboard/      Client dashboard (Kanban lead pipeline)
platform/business-generator/   Template factory (not started — Step 7)
templates/fence-lead-gen/site/ Fence Co template site (single HTML/CSS/JS file)
infra/terraform/         Firestore, Cloud Run, IAM (not applied — see infra/terraform/README.md)
infra/.github/workflows/ CI/CD (not started — Step 6)
docs/sops/                Standard operating procedures
```

## Try it locally

Three static processes, no build step:

```bash
# 1. Backend (in-memory store, no GCP credentials needed)
cd platform/backend && python3 -m venv venv && source venv/bin/activate \
  && pip install -r requirements-dev.txt && uvicorn app.main:app --port 8099

# 2. Fence Co demo site
cd templates/fence-lead-gen/site && python3 -m http.server 8101

# 3. Client dashboard
cd platform/dashboard && python3 -m http.server 8100
```

Then open http://localhost:8101 for the public site (form + chat widget)
and http://localhost:8100 for the dashboard (debug sign-in with
`client_id = demo-fence-co`).
