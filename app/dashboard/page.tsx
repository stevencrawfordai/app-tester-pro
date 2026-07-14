import { listLeads, isUsingMockLeadStore } from "@/lib/firebase/firestore";
import { computeReportingMetrics } from "@/lib/analytics/reporting";
import { getActiveClientSlug, getClientConfig } from "@/config/client";
import { MetricsTiles } from "@/components/dashboard/MetricsTiles";
import { LeadTable } from "@/components/dashboard/LeadTable";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const clientSlug = getActiveClientSlug();
  const client = getClientConfig(clientSlug);
  const leads = await listLeads(clientSlug);
  const metrics = computeReportingMetrics(leads);
  const usingMock = isUsingMockLeadStore();

  return (
    <section className="container-page py-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-slate-900">
          {client.business.displayName} — Lead Dashboard
        </h1>
        {usingMock && (
          <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
            Running on in-memory mock lead store — set FIREBASE_SERVICE_ACCOUNT_JSON to persist to Firestore
          </span>
        )}
      </div>

      <div className="mt-6">
        <MetricsTiles metrics={metrics} />
      </div>

      <LeadTable leads={leads} />
    </section>
  );
}
