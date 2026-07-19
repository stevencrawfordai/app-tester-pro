variable "project_id" {
  description = "GCP project ID (e.g. ai-knights-os for dev, a separate project for prod)"
  type        = string
}

variable "region" {
  description = "GCP region for Cloud Run and Firestore"
  type        = string
  default     = "us-west1"
}

variable "environment" {
  description = "Deployment environment name, used to namespace resources"
  type        = string
  default     = "staging"

  validation {
    condition     = contains(["staging", "production"], var.environment)
    error_message = "environment must be either \"staging\" or \"production\"."
  }
}

variable "backend_image" {
  description = "Fully qualified container image for the FastAPI backend (e.g. us-west1-docker.pkg.dev/PROJECT/flowerpot/backend:TAG). Pushed by CI before this is applied."
  type        = string
}

variable "groq_api_key_secret_id" {
  description = "Name of the Secret Manager secret holding the Groq API key"
  type        = string
  default     = "groq-api-key"
}

variable "stripe_secret_key_secret_id" {
  description = "Name of the Secret Manager secret holding the Stripe secret key"
  type        = string
  default     = "stripe-secret-key"
}

variable "firebase_project_id" {
  description = "Firebase project ID used for Auth token verification (usually same as project_id)"
  type        = string
  default     = ""
}

variable "min_instances" {
  description = "Cloud Run minimum instance count"
  type        = number
  default     = 0
}

variable "max_instances" {
  description = "Cloud Run maximum instance count"
  type        = number
  default     = 5
}
