import type { Lead, InvalidLeadReason } from "@/types/lead";
import { isZipInServiceArea } from "@/config/locations";
import { getServiceBySlug } from "@/config/services";

export interface QualificationResult {
  qualified: boolean;
  reason?: InvalidLeadReason;
  detail?: string;
}

const SPAM_KEYWORDS = ["seo services", "backlink", "crypto", "loan offer", "casino"];
const VENDOR_KEYWORDS = ["wholesale", "partnership opportunity", "supplier", "distributor inquiry"];
const JOB_APPLICANT_KEYWORDS = ["applying for a job", "job application", "hiring", "resume attached", "looking for employment"];

/**
 * Rule-based qualification per master spec section 10. This intentionally
 * never makes an HVAC diagnosis — it only screens for service-area fit,
 * authorization, spam/vendor/applicant signals, and consent.
 */
export function qualifyLead(
  lead: Pick<
    Lead,
    "zip" | "serviceRequested" | "decisionMakerStatus" | "problemDescription" | "consentGiven" | "phone" | "email"
  >
): QualificationResult {
  if (!lead.consentGiven) {
    return { qualified: false, reason: "missing_consent", detail: "No consent recorded." };
  }

  if (!isZipInServiceArea(lead.zip)) {
    return {
      qualified: false,
      reason: "outside_service_area",
      detail: `ZIP ${lead.zip} is outside the configured launch service area.`,
    };
  }

  const service = getServiceBySlug(lead.serviceRequested);
  if (!service) {
    return {
      qualified: false,
      reason: "other",
      detail: `Requested service "${lead.serviceRequested}" is not an offered service.`,
    };
  }

  if (lead.decisionMakerStatus === "tenant_not_authorized") {
    return {
      qualified: false,
      reason: "unauthorized_contact",
      detail: "Submitter is a tenant without authorization to approve service.",
    };
  }

  const text = lead.problemDescription.toLowerCase();
  if (JOB_APPLICANT_KEYWORDS.some((k) => text.includes(k))) {
    return { qualified: false, reason: "job_applicant", detail: "Message resembles a job application." };
  }
  if (VENDOR_KEYWORDS.some((k) => text.includes(k))) {
    return { qualified: false, reason: "vendor_solicitation", detail: "Message resembles a vendor/supplier pitch." };
  }
  if (SPAM_KEYWORDS.some((k) => text.includes(k))) {
    return { qualified: false, reason: "spam_or_bot", detail: "Message matches known spam patterns." };
  }

  if (!lead.phone && !lead.email) {
    return {
      qualified: false,
      reason: "unreachable_invalid_contact_info",
      detail: "No usable contact method provided.",
    };
  }

  return { qualified: true };
}

/**
 * Duplicate window per master spec: same phone + same service within 7 days
 * is treated as a duplicate unless a human overrides it.
 */
export const DUPLICATE_WINDOW_DAYS = 7;

export function isWithinDuplicateWindow(existingCreatedAt: string, nowIso: string): boolean {
  const existing = new Date(existingCreatedAt).getTime();
  const now = new Date(nowIso).getTime();
  const diffDays = (now - existing) / (1000 * 60 * 60 * 24);
  return diffDays >= 0 && diffDays <= DUPLICATE_WINDOW_DAYS;
}
