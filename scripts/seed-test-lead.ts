/**
 * End-to-end smoke test for the MVP lead journey described in master spec
 * section 9: visitor submits -> validated -> stored -> notified -> visible
 * in dashboard data -> status can be updated -> reporting reflects it.
 *
 * Run with: npm run seed:lead
 * Uses the mock lead store and mocked integrations by default (no
 * credentials required).
 */
import { runLeadIntake } from "@/functions/lead-intake";
import { listLeads, updateLeadStatus } from "@/lib/firebase/firestore";
import { computeReportingMetrics } from "@/lib/analytics/reporting";
import type { LeadFormInput } from "@/types/lead";

const CLIENT_SLUG = "surf-bros-hvac";

async function main() {
  console.log("1) Visitor submits the request-service form...");
  const input: LeadFormInput = {
    name: "Test Lead (seed script)",
    phone: "+18585550199",
    email: "seed-test@example.com",
    serviceAddress: "123 Test St",
    zip: "92101",
    serviceRequested: "ac-repair",
    problemDescription: "AC is running constantly but not cooling the house.",
    propertyType: "single_family",
    decisionMakerStatus: "homeowner",
    systemAgeYears: 12,
    urgency: "this_week",
    preferredContactTime: "afternoon",
    consentGiven: true,
    campaign: "seed-script-test",
  };

  const result = await runLeadIntake(input, CLIENT_SLUG);
  if (!result.success || !result.lead) {
    console.error("FAILED at intake:", result.errors);
    process.exit(1);
  }
  console.log(`   -> Lead created: ${result.lead.id} (status: ${result.lead.status})`);

  console.log("2) Lead should now be visible in dashboard data...");
  const leads = await listLeads(CLIENT_SLUG);
  const found = leads.find((l) => l.id === result.lead!.id);
  if (!found) {
    console.error("FAILED: lead not found in listLeads()");
    process.exit(1);
  }
  console.log(`   -> Found ${leads.length} lead(s) for ${CLIENT_SLUG}`);

  console.log("3) Dispatcher moves lead through the pipeline...");
  await updateLeadStatus(found.id, "contacted");
  await updateLeadStatus(found.id, "appointment_scheduled", {
    appointmentDate: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
  });
  await updateLeadStatus(found.id, "job_won", { jobValue: 425 });
  console.log("   -> Status updated: contacted -> appointment_scheduled -> job_won");

  console.log("4) Reporting reflects the outcome...");
  const finalLeads = await listLeads(CLIENT_SLUG);
  const metrics = computeReportingMetrics(finalLeads);
  console.log("   -> Metrics:", {
    totalLeads: metrics.totalLeads,
    appointmentsBooked: metrics.appointmentsBooked,
    jobsWon: metrics.jobsWon,
    totalJobValue: metrics.totalJobValue,
  });

  console.log("\nEnd-to-end lead workflow completed successfully.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
