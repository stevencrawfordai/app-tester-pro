import { z } from "zod";

/**
 * Validation for public lead-form submissions. Kept intentionally strict:
 * this is the boundary between untrusted visitor input and the lead pipeline.
 */
export const leadFormSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name").max(120),
  phone: z
    .string()
    .trim()
    .regex(/^[\d\s()+.-]{7,20}$/, "Enter a valid phone number"),
  email: z.string().trim().email("Enter a valid email").optional().or(z.literal("")),
  serviceAddress: z.string().trim().max(200).optional().or(z.literal("")),
  zip: z
    .string()
    .trim()
    .regex(/^\d{5}$/, "Enter a valid 5-digit ZIP code"),
  serviceRequested: z.string().trim().min(1, "Select a service"),
  problemDescription: z.string().trim().min(5, "Briefly describe the issue").max(2000),
  propertyType: z.enum(["single_family", "condo", "apartment", "commercial", "other"]),
  decisionMakerStatus: z.enum([
    "homeowner",
    "landlord",
    "property_manager",
    "tenant_not_authorized",
    "other",
  ]),
  systemAgeYears: z.coerce.number().int().min(0).max(60).nullable().optional(),
  urgency: z.enum(["emergency_today", "this_week", "this_month", "just_researching"]),
  preferredContactTime: z.enum(["morning", "afternoon", "evening", "anytime"]),
  consentGiven: z.literal(true, {
    errorMap: () => ({ message: "Consent is required to submit this form" }),
  }),
  campaign: z.string().trim().max(200).optional().or(z.literal("")),
  keyword: z.string().trim().max(200).optional().or(z.literal("")),
  landingPage: z.string().trim().max(300).optional().or(z.literal("")),
  gclid: z.string().trim().max(300).optional().or(z.literal("")),
  // Honeypot: must be empty if a human filled out the visible form.
  website: z.string().max(0).optional().or(z.literal("")),
});

export type LeadFormValidated = z.infer<typeof leadFormSchema>;

export function validateLeadForm(input: unknown) {
  return leadFormSchema.safeParse(input);
}
