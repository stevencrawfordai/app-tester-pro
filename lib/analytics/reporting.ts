import type { Lead } from "@/types/lead";

export interface ReportingMetrics {
  totalLeads: number;
  qualifiedLeads: number;
  invalidLeads: number;
  appointmentsBooked: number;
  estimatesCompleted: number;
  jobsWon: number;
  jobsLost: number;
  totalJobValue: number;
  totalEstimateValue: number;
  leadToAppointmentRate: number;
  appointmentToSaleRate: number;
  revenueByService: Record<string, number>;
  revenueBySource: Record<string, number>;
  missedCallCount: number;
  /**
   * Ad spend, cost-per-lead, cost-per-qualified-lead, cost-per-appointment,
   * cost-per-acquired-customer, and ROAS all require an ad-spend figure
   * that only exists once a Google Ads account is connected. These fields
   * are computed as null in the pilot and become real once spend data is
   * available (see docs/marketing/analytics-and-conversion-tracking-plan.md).
   */
  adSpend: number | null;
  costPerLead: number | null;
  costPerQualifiedLead: number | null;
  costPerAppointment: number | null;
  costPerAcquiredCustomer: number | null;
  returnOnAdSpend: number | null;
}

export function computeReportingMetrics(leads: Lead[], adSpend: number | null = null): ReportingMetrics {
  const totalLeads = leads.length;
  const qualifiedLeads = leads.filter((l) => l.status !== "invalid").length;
  const invalidLeads = leads.filter((l) => l.status === "invalid").length;
  const appointmentsBooked = leads.filter((l) => Boolean(l.appointmentDate)).length;
  const estimatesCompleted = leads.filter((l) => l.status === "estimate_completed").length;
  const jobsWon = leads.filter((l) => l.status === "job_won").length;
  const jobsLost = leads.filter((l) => l.status === "job_lost").length;

  const totalJobValue = leads.reduce((sum, l) => sum + (l.jobValue ?? 0), 0);
  const totalEstimateValue = leads.reduce((sum, l) => sum + (l.estimateValue ?? 0), 0);

  const revenueByService: Record<string, number> = {};
  const revenueBySource: Record<string, number> = {};
  for (const lead of leads) {
    if (!lead.jobValue) continue;
    revenueByService[lead.serviceRequested] = (revenueByService[lead.serviceRequested] ?? 0) + lead.jobValue;
    revenueBySource[lead.source] = (revenueBySource[lead.source] ?? 0) + lead.jobValue;
  }

  const leadToAppointmentRate = totalLeads > 0 ? appointmentsBooked / totalLeads : 0;
  const appointmentToSaleRate = appointmentsBooked > 0 ? jobsWon / appointmentsBooked : 0;
  const missedCallCount = leads.filter((l) => l.source === "missed_call_text_back").length;

  return {
    totalLeads,
    qualifiedLeads,
    invalidLeads,
    appointmentsBooked,
    estimatesCompleted,
    jobsWon,
    jobsLost,
    totalJobValue,
    totalEstimateValue,
    leadToAppointmentRate,
    appointmentToSaleRate,
    revenueByService,
    revenueBySource,
    missedCallCount,
    adSpend,
    costPerLead: adSpend && totalLeads > 0 ? adSpend / totalLeads : null,
    costPerQualifiedLead: adSpend && qualifiedLeads > 0 ? adSpend / qualifiedLeads : null,
    costPerAppointment: adSpend && appointmentsBooked > 0 ? adSpend / appointmentsBooked : null,
    costPerAcquiredCustomer: adSpend && jobsWon > 0 ? adSpend / jobsWon : null,
    returnOnAdSpend: adSpend && adSpend > 0 ? totalJobValue / adSpend : null,
  };
}
