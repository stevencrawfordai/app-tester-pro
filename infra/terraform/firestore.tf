# Firestore database, native mode. One database per GCP project — staging
# and production must be separate projects (see CLAUDE.md), not separate
# databases in the same project.
resource "google_firestore_database" "default" {
  project     = var.project_id
  name        = "(default)"
  location_id = var.region
  type        = "FIRESTORE_NATIVE"

  depends_on = [google_project_service.required]
}

# Security rules enforcing the subcollection multi-tenancy pattern:
# a client can only read/write documents under their own client_id.
# The backend service account (below) bypasses these rules entirely —
# it authenticates via IAM, not these rules — so this is the boundary
# for any future direct client SDK access, not the backend itself.
resource "google_firebaserules_ruleset" "firestore" {
  provider = google-beta
  project  = var.project_id

  source {
    files {
      name    = "firestore.rules"
      content = <<-RULES
        rules_version = '2';
        service cloud.firestore {
          match /databases/{database}/documents {
            match /businesses/{clientId} {
              allow read, write: if request.auth != null
                && request.auth.token.client_id == clientId;

              match /leads/{leadId} {
                allow read, write: if request.auth != null
                  && request.auth.token.client_id == clientId;
              }

              match /chats/{chatId} {
                allow read, write: if request.auth != null
                  && request.auth.token.client_id == clientId;
              }
            }

            match /templates/{templateId} {
              allow read: if true;
              allow write: if false;
            }
          }
        }
      RULES
    }
  }
}

resource "google_firebaserules_release" "firestore" {
  provider     = google-beta
  project      = var.project_id
  name         = "cloud.firestore"
  ruleset_name = google_firebaserules_ruleset.firestore.name
}
