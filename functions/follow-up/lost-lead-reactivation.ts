/**
 * STUB — designed_not_wired. Blocked by: no scheduler provisioned yet.
 * See lib/automation/workflows.ts:lost-lead-reactivation for full spec.
 */
import { listLeads } from "@/lib/firebase/firestore";

const REACTIVATION_DAYS = 90;

export async function findReactivationCandidates(clientSlug: string) {
  const leads = await listLeads(clientSlug);
  const now = Date.now();

  return leads.filter((lead) => {
    if (lead.status !== "job_lost") return false;
    const daysSinceUpdate = (now - new Date(lead.updatedAt).getTime()) / (1000 * 60 * 60 * 24);
    return daysSinceUpdate >= REACTIVATION_DAYS;
  });
}
