/**
 * STUB — designed_not_wired. Blocked by: no scheduler provisioned yet.
 * The metrics logic itself is implemented and shared with the live
 * dashboard — see lib/firebase/firestore.ts + app/dashboard for the same
 * aggregation used here. See lib/automation/workflows.ts:monthly-reporting.
 */
import { listLeads } from "@/lib/firebase/firestore";
import { computeReportingMetrics } from "@/lib/analytics/reporting";

export async function buildMonthlyReport(clientSlug: string) {
  const leads = await listLeads(clientSlug);
  return computeReportingMetrics(leads);
}
