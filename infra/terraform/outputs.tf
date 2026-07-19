output "backend_url" {
  description = "Public URL of the deployed FastAPI backend"
  value       = google_cloud_run_v2_service.backend.uri
}

output "backend_service_account_email" {
  value = google_service_account.backend.email
}

output "deployer_service_account_email" {
  description = "Service account for GitHub Actions to impersonate when deploying"
  value       = google_service_account.deployer.email
}
