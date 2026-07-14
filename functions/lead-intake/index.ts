import { validateLeadForm } from "@/lib/validation/lead";
import { qualifyLead, isWithinDuplicateWindow } from "@/lib/lead-routing/qualify";
import { getDefaultAssignee } from "@/lib/lead-routing/assign";
import { createLead, findRecentLeadsByPhone } from "@/lib/firebase/firestore";
import { sendCustomerConfirmation } from "@/functions/notifications/customer-confirm";
import { notifyContractor } from "@/functions/notifications/contractor-notify";
import { getClientConfig } from "@/config/client";
import type { Lead, LeadFormInput } from "@/types/lead";

export interface LeadIntakeResult {
  success: boolean;
  lead?: Lead;
  errors?: Record<string, string[]>;
}

/**
 * The "new form submission" workflow end-to-end:
 * validate -> qualify -> duplicate check -> store -> notify.
 * This is the spine of the MVP lead journey described in master spec
 * section 9 (visitor arrives -> ... -> reporting reflects the result).
 */
export async function runLeadIntake(
  input: LeadFormInput,
  clientSlug: string
): Promise<LeadIntakeResult> {
  // Honeypot: silently accept-and-drop bot submissions rather than erroring,
  // so bots get no signal about what tripped detection.
  if (input.website) {
    console.warn("[lead-intake] Honeypot field populated; dropping submission silently.");
    return { success: true };
  }

  const parsed = validateLeadForm(input);
  if (!parsed.success) {
    return { success: false, errors: parsed.error.flatten().fieldErrors as Record<string, string[]> };
  }

  const client = getClientConfig(clientSlug);
  const nowIso = new Date().toISOString();

  const qualification = qualifyLead({
    zip: parsed.data.zip,
    serviceRequested: parsed.data.serviceRequested,
    decisionMakerStatus: parsed.data.decisionMakerStatus,
    problemDescription: parsed.data.problemDescription,
    consentGiven: parsed.data.consentGiven,
    phone: parsed.data.phone,
    email: parsed.data.email,
  });

  const recentByPhone = await findRecentLeadsByPhone(parsed.data.phone, clientSlug);
  const duplicate = recentByPhone.find(
    (existing) =>
      existing.serviceRequested === parsed.data.serviceRequested &&
      isWithinDuplicateWindow(existing.createdAt, nowIso)
  );

  const initialLead: Omit<Lead, "id"> = {
    clientSlug,
    name: parsed.data.name,
    phone: parsed.data.phone,
    email: parsed.data.email || undefined,
    serviceAddress: parsed.data.serviceAddress || undefined,
    zip: parsed.data.zip,
    serviceRequested: parsed.data.serviceRequested,
    problemDescription: parsed.data.problemDescription,
    propertyType: parsed.data.propertyType,
    decisionMakerStatus: parsed.data.decisionMakerStatus,
    systemAgeYears: parsed.data.systemAgeYears ?? null,
    urgency: parsed.data.urgency,
    preferredContactTime: parsed.data.preferredContactTime,
    source: "form",
    campaign: parsed.data.campaign || undefined,
    keyword: parsed.data.keyword || undefined,
    landingPage: parsed.data.landingPage || undefined,
    gclid: parsed.data.gclid || undefined,
    consentGiven: parsed.data.consentGiven,
    consentTimestamp: nowIso,
    consentText:
      "By submitting this form, you consent to be contacted by phone, SMS, and email regarding your service request. See our Privacy Policy.",
    status: duplicate ? "invalid" : qualification.qualified ? "qualified" : "invalid",
    assignedRepresentative: qualification.qualified && !duplicate ? getDefaultAssignee() : undefined,
    notes: [],
    appointmentDate: null,
    estimateValue: null,
    jobValue: null,
    lostReason: null,
    invalidReason: duplicate ? "duplicate" : qualification.qualified ? null : qualification.reason,
    createdAt: nowIso,
    updatedAt: nowIso,
  };

  const lead = await createLead(initialLead);

  // Notifications fire regardless of qualification outcome so nothing silently
  // disappears; contractor sees invalid leads too (with reason) for auditability.
  await Promise.all([
    sendCustomerConfirmation(lead, client),
    notifyContractor(lead, client),
  ]);

  return { success: true, lead };
}
