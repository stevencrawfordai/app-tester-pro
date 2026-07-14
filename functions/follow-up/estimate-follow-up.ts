/**
 * STUB — designed_not_wired. Blocked by: no scheduler provisioned yet.
 * See lib/automation/workflows.ts:estimate-follow-up for full spec.
 */
import { listLeads } from "@/lib/firebase/firestore";

const ESTIMATE_FOLLOWUP_DAYS = 3;

export async function findStaleEstimates(clientSlug: string) {
  const leads = await listLeads(clientSlug);
  const now = Date.now();

  return leads.filter((lead) => {
    if (lead.status !== "estimate_completed") return false;
    const daysSinceUpdate = (now - new Date(lead.updatedAt).getTime()) / (1000 * 60 * 60 * 24);
    return daysSinceUpdate >= ESTIMATE_FOLLOWUP_DAYS;
  });
}
