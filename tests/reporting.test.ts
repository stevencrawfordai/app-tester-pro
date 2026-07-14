import { describe, it, expect } from "vitest";
import { computeReportingMetrics } from "@/lib/analytics/reporting";
import type { Lead } from "@/types/lead";

function makeLead(overrides: Partial<Lead>): Lead {
  const now = new Date().toISOString();
  return {
    id: "lead_1",
    clientSlug: "surf-bros-hvac",
    name: "Test Lead",
    phone: "+18585551234",
    zip: "92101",
    serviceRequested: "ac-repair",
    problemDescription: "test",
    propertyType: "single_family",
    decisionMakerStatus: "homeowner",
    urgency: "this_week",
    preferredContactTime: "anytime",
    source: "form",
    consentGiven: true,
    consentTimestamp: now,
    consentText: "consent",
    status: "qualified",
    notes: [],
    appointmentDate: null,
    estimateValue: null,
    jobValue: null,
    lostReason: null,
    invalidReason: null,
    createdAt: now,
    updatedAt: now,
    ...overrides,
  };
}

describe("computeReportingMetrics", () => {
  it("computes basic funnel counts", () => {
    const leads = [
      makeLead({ id: "1", status: "invalid", invalidReason: "spam_or_bot" }),
      makeLead({ id: "2", status: "qualified", appointmentDate: new Date().toISOString() }),
      makeLead({ id: "3", status: "job_won", appointmentDate: new Date().toISOString(), jobValue: 500 }),
    ];

    const metrics = computeReportingMetrics(leads);
    expect(metrics.totalLeads).toBe(3);
    expect(metrics.invalidLeads).toBe(1);
    expect(metrics.qualifiedLeads).toBe(2);
    expect(metrics.appointmentsBooked).toBe(2);
    expect(metrics.jobsWon).toBe(1);
    expect(metrics.totalJobValue).toBe(500);
  });

  it("returns null cost metrics with no ad spend connected", () => {
    const metrics = computeReportingMetrics([makeLead({ id: "1" })]);
    expect(metrics.costPerLead).toBeNull();
    expect(metrics.returnOnAdSpend).toBeNull();
  });

  it("computes cost metrics once ad spend is provided", () => {
    const metrics = computeReportingMetrics(
      [makeLead({ id: "1" }), makeLead({ id: "2" })],
      100
    );
    expect(metrics.costPerLead).toBe(50);
  });
});
