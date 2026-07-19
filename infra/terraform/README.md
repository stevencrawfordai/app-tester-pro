# Terraform — Flower Pot AI infra

Defines: Firestore (native mode) + security rules, the backend Cloud Run
service, and the two service accounts (`backend` for runtime, `deployer`
for CI/CD). This has **not** been applied — no GCP credentials exist in
the environment that generated it.

## First-time setup (run from Google Cloud Shell, per CLAUDE.md)

```bash
gcloud config set project ai-knights-os

# One-time: a GCS bucket to hold terraform state, created outside terraform
# to avoid a chicken-and-egg problem.
gsutil mb -l us-west1 gs://ai-knights-os-tfstate
gsutil versioning set on gs://ai-knights-os-tfstate

cd infra/terraform
terraform init -backend-config="bucket=ai-knights-os-tfstate"

cp terraform.tfvars.example terraform.tfvars
# edit terraform.tfvars with real values

terraform plan
terraform apply
```

## Secrets

`GROQ_API_KEY` and `STRIPE_SECRET_KEY` are read from Secret Manager at
deploy time, not set as Terraform variables — create them once, out of
band, so the values never pass through state or CI logs:

```bash
echo -n "gsk_your_real_key" | gcloud secrets create groq-api-key --data-file=-
echo -n "sk_live_your_real_key" | gcloud secrets create stripe-secret-key --data-file=-
```

## Staging vs production

Use separate GCP projects, not separate `environment` values in the same
project (CLAUDE.md: "staging vs production Firestore projects kept
separate"). Run `terraform init`/`apply` against each project's own state
bucket and `.tfvars` file.
