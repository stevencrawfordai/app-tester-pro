/**
 * STUB — designed_not_wired. Blocked by: no scheduler provisioned yet, and
 * no verified review-platform link (Google Business Profile URL) provided.
 * See lib/automation/workflows.ts:review-requests for full spec.
 */
import { listLeads } from "@/lib/firebase/firestore";

const REVIEW_REQUEST_DELAY_HOURS = 24;

export async function findReviewRequestCandidates(clientSlug: string) {
  const leads = await listLeads(clientSlug);
  const now = Date.now();

  return leads.filter((lead) => {
    if (lead.status !== "job_won") return false;
    const hoursSinceUpdate = (now - new Date(lead.updatedAt).getTime()) / (1000 * 60 * 60);
    return hoursSinceUpdate >= REVIEW_REQUEST_DELAY_HOURS;
  });
}
