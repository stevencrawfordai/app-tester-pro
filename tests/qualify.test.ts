import { describe, it, expect } from "vitest";
import { qualifyLead, isWithinDuplicateWindow } from "@/lib/lead-routing/qualify";

const base = {
  zip: "92101",
  serviceRequested: "ac-repair",
  decisionMakerStatus: "homeowner" as const,
  problemDescription: "AC is blowing warm air and not cooling the living room.",
  consentGiven: true,
  phone: "+18585551234",
  email: "test@example.com",
};

describe("qualifyLead", () => {
  it("qualifies a valid in-area lead", () => {
    const result = qualifyLead(base);
    expect(result.qualified).toBe(true);
  });

  it("rejects a lead outside the service area", () => {
    const result = qualifyLead({ ...base, zip: "10001" });
    expect(result.qualified).toBe(false);
    expect(result.reason).toBe("outside_service_area");
  });

  it("rejects a lead without consent", () => {
    const result = qualifyLead({ ...base, consentGiven: false });
    expect(result.qualified).toBe(false);
    expect(result.reason).toBe("missing_consent");
  });

  it("rejects an unauthorized tenant", () => {
    const result = qualifyLead({ ...base, decisionMakerStatus: "tenant_not_authorized" });
    expect(result.qualified).toBe(false);
    expect(result.reason).toBe("unauthorized_contact");
  });

  it("rejects an unknown service", () => {
    const result = qualifyLead({ ...base, serviceRequested: "duct-cleaning" });
    expect(result.qualified).toBe(false);
  });

  it("rejects spam-like submissions", () => {
    const result = qualifyLead({ ...base, problemDescription: "I offer SEO services and backlinks" });
    expect(result.qualified).toBe(false);
    expect(result.reason).toBe("spam_or_bot");
  });
});

describe("isWithinDuplicateWindow", () => {
  it("treats a lead from 2 days ago as a duplicate", () => {
    const twoDaysAgo = new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString();
    expect(isWithinDuplicateWindow(twoDaysAgo, new Date().toISOString())).toBe(true);
  });

  it("does not treat a lead from 10 days ago as a duplicate", () => {
    const tenDaysAgo = new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString();
    expect(isWithinDuplicateWindow(tenDaysAgo, new Date().toISOString())).toBe(false);
  });
});
