import { describe, it, expect } from "vitest";
import { validateLeadForm } from "@/lib/validation/lead";

const validInput = {
  name: "Jane Homeowner",
  phone: "(858) 555-1234",
  email: "jane@example.com",
  serviceAddress: "123 Main St",
  zip: "92101",
  serviceRequested: "ac-repair",
  problemDescription: "AC is running but not cooling the house.",
  propertyType: "single_family",
  decisionMakerStatus: "homeowner",
  systemAgeYears: 10,
  urgency: "this_week",
  preferredContactTime: "afternoon",
  consentGiven: true,
};

describe("validateLeadForm", () => {
  it("accepts a fully valid submission", () => {
    const result = validateLeadForm(validInput);
    expect(result.success).toBe(true);
  });

  it("rejects a missing name", () => {
    const result = validateLeadForm({ ...validInput, name: "" });
    expect(result.success).toBe(false);
  });

  it("rejects an invalid ZIP", () => {
    const result = validateLeadForm({ ...validInput, zip: "abc" });
    expect(result.success).toBe(false);
  });

  it("rejects submission without consent", () => {
    const result = validateLeadForm({ ...validInput, consentGiven: false });
    expect(result.success).toBe(false);
  });

  it("rejects a filled honeypot field", () => {
    const result = validateLeadForm({ ...validInput, website: "http://spam.example" });
    expect(result.success).toBe(false);
  });
});
