/**
 * STUB — designed_not_wired. Blocked by: no scheduler provisioned yet.
 * See lib/automation/workflows.ts:invalid-lead-review for full spec.
 */
import { listLeads } from "@/lib/firebase/firestore";

export async function summarizeInvalidLeads(clientSlug: string, sinceIso: string) {
  const leads = await listLeads(clientSlug);
  const invalid = leads.filter((l) => l.status === "invalid" && l.createdAt >= sinceIso);

  const byReason: Record<string, number> = {};
  for (const lead of invalid) {
    const reason = lead.invalidReason ?? "other";
    byReason[reason] = (byReason[reason] ?? 0) + 1;
  }

  return { total: invalid.length, byReason, leads: invalid };
}
