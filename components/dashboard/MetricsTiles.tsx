import type { ReportingMetrics } from "@/lib/analytics/reporting";

function Tile({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-xl border border-slate-200 p-4">
      <p className="text-xs uppercase tracking-wide text-slate-500">{label}</p>
      <p className="mt-1 text-2xl font-bold text-slate-900">{value}</p>
    </div>
  );
}

export function MetricsTiles({ metrics }: { metrics: ReportingMetrics }) {
  const pct = (n: number) => `${Math.round(n * 100)}%`;

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
      <Tile label="Total Leads" value={metrics.totalLeads} />
      <Tile label="Qualified Leads" value={metrics.qualifiedLeads} />
      <Tile label="Invalid Leads" value={metrics.invalidLeads} />
      <Tile label="Appointments Booked" value={metrics.appointmentsBooked} />
      <Tile label="Jobs Won" value={metrics.jobsWon} />
      <Tile label="Jobs Lost" value={metrics.jobsLost} />
      <Tile label="Lead → Appointment Rate" value={pct(metrics.leadToAppointmentRate)} />
      <Tile label="Appointment → Sale Rate" value={pct(metrics.appointmentToSaleRate)} />
      <Tile label="Total Job Value" value={`$${metrics.totalJobValue.toLocaleString()}`} />
      <Tile
        label="Cost Per Lead"
        value={metrics.costPerLead != null ? `$${metrics.costPerLead.toFixed(2)}` : "— (no ad spend connected)"}
      />
      <Tile
        label="Return on Ad Spend"
        value={metrics.returnOnAdSpend != null ? `${metrics.returnOnAdSpend.toFixed(2)}x` : "— (no ad spend connected)"}
      />
      <Tile label="Missed-Call Text-Backs" value={metrics.missedCallCount} />
    </div>
  );
}
