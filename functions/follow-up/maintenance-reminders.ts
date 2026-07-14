/**
 * STUB — designed_not_wired. Blocked by: no scheduler provisioned yet.
 * See lib/automation/workflows.ts:maintenance-reminders for full spec.
 */
import { listLeads } from "@/lib/firebase/firestore";

const MAINTENANCE_REMINDER_MONTHS = 12;

export async function findMaintenanceReminderCandidates(clientSlug: string) {
  const leads = await listLeads(clientSlug);
  const now = Date.now();

  return leads.filter((lead) => {
    if (lead.status !== "job_won") return false;
    const monthsSinceUpdate =
      (now - new Date(lead.updatedAt).getTime()) / (1000 * 60 * 60 * 24 * 30);
    return monthsSinceUpdate >= MAINTENANCE_REMINDER_MONTHS;
  });
}
