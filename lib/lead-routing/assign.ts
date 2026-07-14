import { getClientConfig } from "@/config/client";
import type { ClientService } from "@/types/client";

/**
 * Minimal assignment rule for the pilot: a single client has one dispatch
 * recipient list. When a client has multiple technicians/territories, extend
 * this with a round-robin or ZIP-based table — the Lead.assignedRepresentative
 * field already supports it.
 */
export function getDefaultAssignee(): string {
  const recipients = getClientConfig().business.notificationRecipients.emails;
  return recipients[0] ?? "unassigned";
}

export function isEmergencyService(service: ClientService | undefined): boolean {
  return Boolean(service?.isEmergency);
}
