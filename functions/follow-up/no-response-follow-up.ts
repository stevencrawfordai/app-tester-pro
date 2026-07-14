/**
 * STUB — designed_not_wired. Blocked by: no scheduler provisioned yet.
 * See lib/automation/workflows.ts:no-response-follow-up for full spec.
 */
import { listLeads, updateLeadStatus } from "@/lib/firebase/firestore";

const NO_RESPONSE_THRESHOLD_HOURS = 24;

export async function runNoResponseSweep(clientSlug: string) {
  const leads = await listLeads(clientSlug);
  const now = Date.now();
  const flagged = [];

  for (const lead of leads) {
    if (lead.status !== "contact_attempted") continue;
    const hoursSinceUpdate = (now - new Date(lead.updatedAt).getTime()) / (1000 * 60 * 60);
    if (hoursSinceUpdate >= NO_RESPONSE_THRESHOLD_HOURS) {
      const updated = await updateLeadStatus(lead.id, "follow_up_required");
      flagged.push(updated);
    }
  }

  return flagged;
}
