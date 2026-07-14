export type LeadStatus =
  | "new"
  | "validation_pending"
  | "qualified"
  | "invalid"
  | "contact_attempted"
  | "contacted"
  | "appointment_scheduled"
  | "estimate_scheduled"
  | "estimate_completed"
  | "job_won"
  | "job_lost"
  | "follow_up_required"
  | "review_requested"
  | "closed";

export const LEAD_STATUSES: LeadStatus[] = [
  "new",
  "validation_pending",
  "qualified",
  "invalid",
  "contact_attempted",
  "contacted",
  "appointment_scheduled",
  "estimate_scheduled",
  "estimate_completed",
  "job_won",
  "job_lost",
  "follow_up_required",
  "review_requested",
  "closed",
];

export type LeadSource = "form" | "phone_call" | "missed_call_text_back" | "manual";

export type PropertyType = "single_family" | "condo" | "apartment" | "commercial" | "other";

export type Urgency = "emergency_today" | "this_week" | "this_month" | "just_researching";

export type DecisionMakerStatus = "homeowner" | "landlord" | "property_manager" | "tenant_not_authorized" | "other";

export type PreferredContactTime = "morning" | "afternoon" | "evening" | "anytime";

export type InvalidLeadReason =
  | "outside_service_area"
  | "job_applicant"
  | "vendor_solicitation"
  | "spam_or_bot"
  | "duplicate"
  | "unauthorized_contact"
  | "missing_consent"
  | "unreachable_invalid_contact_info"
  | "other";

export type LostReason =
  | "price"
  | "chose_competitor"
  | "timing_not_right"
  | "unresponsive"
  | "diy_or_no_longer_needed"
  | "other";

/**
 * Core lead record. Mirrors section 5.C of the master build spec.
 * Stored in Firestore collection `leads` (see lib/firebase/firestore.ts).
 */
export interface Lead {
  id: string;
  clientSlug: string;

  // Contact
  name: string;
  phone: string;
  email?: string;

  // Service details
  serviceAddress?: string;
  zip: string;
  serviceRequested: string; // service slug, e.g. "ac-repair"
  problemDescription: string;
  propertyType: PropertyType;
  decisionMakerStatus: DecisionMakerStatus;
  systemAgeYears?: number | null;
  urgency: Urgency;
  preferredContactTime: PreferredContactTime;

  // Attribution
  source: LeadSource;
  campaign?: string;
  keyword?: string;
  landingPage?: string;
  gclid?: string;

  // Consent / compliance
  consentGiven: boolean;
  consentTimestamp: string; // ISO 8601
  consentText: string;

  // Pipeline
  status: LeadStatus;
  assignedRepresentative?: string;
  notes: LeadNote[];

  // Outcomes
  appointmentDate?: string | null;
  estimateValue?: number | null;
  jobValue?: number | null;
  lostReason?: LostReason | null;
  invalidReason?: InvalidLeadReason | null;

  // Timestamps
  createdAt: string;
  updatedAt: string;
}

export interface LeadNote {
  id: string;
  authorLabel: string;
  text: string;
  createdAt: string;
}

/** Shape submitted from the public lead form, before server-side enrichment. */
export interface LeadFormInput {
  name: string;
  phone: string;
  email?: string;
  serviceAddress?: string;
  zip: string;
  serviceRequested: string;
  problemDescription: string;
  propertyType: PropertyType;
  decisionMakerStatus: DecisionMakerStatus;
  systemAgeYears?: number | null;
  urgency: Urgency;
  preferredContactTime: PreferredContactTime;
  consentGiven: boolean;
  campaign?: string;
  keyword?: string;
  landingPage?: string;
  gclid?: string;
  /** Honeypot field - must stay empty. Bots that fill hidden fields are rejected. */
  website?: string;
}
