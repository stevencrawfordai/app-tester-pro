# Dedicated service account for the backend Cloud Run service. Nothing
# else is granted Firestore access — "nothing talks to the database
# except the backend" (ARCHITECTURE.md) is enforced here, not just by convention.
resource "google_service_account" "backend" {
  project      = var.project_id
  account_id   = "${local.name_prefix}-backend"
  display_name = "Flower Pot AI backend (${var.environment})"
}

resource "google_project_iam_member" "backend_firestore" {
  project = var.project_id
  role    = "roles/datastore.user"
  member  = "serviceAccount:${google_service_account.backend.email}"
}

resource "google_project_iam_member" "backend_secret_access" {
  project = var.project_id
  role    = "roles/secretmanager.secretAccessor"
  member  = "serviceAccount:${google_service_account.backend.email}"
}

# CI/CD deploy identity — scoped to just what `gcloud run deploy` needs.
resource "google_service_account" "deployer" {
  project      = var.project_id
  account_id   = "${local.name_prefix}-deployer"
  display_name = "Flower Pot AI CI/CD deployer (${var.environment})"
}

resource "google_project_iam_member" "deployer_run_admin" {
  project = var.project_id
  role    = "roles/run.admin"
  member  = "serviceAccount:${google_service_account.deployer.email}"
}

resource "google_service_account_iam_member" "deployer_act_as_backend" {
  service_account_id = google_service_account.backend.name
  role                = "roles/iam.serviceAccountUser"
  member              = "serviceAccount:${google_service_account.deployer.email}"
}
