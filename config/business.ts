/**
 * AI Knights agency-level business constants (not client-specific).
 * Client-specific business data lives in config/client.ts / clients/<slug>/business.json.
 */
export const agency = {
  name: "AI Knights",
  email: "info@aiknights.work",
  phone: "(442) 375-8487",
  services: [
    "AI-powered marketing systems",
    "Website development",
    "Generative Engine Optimization (GEO)",
    "Search engine optimization (SEO)",
    "Paid advertising support",
    "Lead generation",
    "CRM implementation",
    "Marketing automation",
    "AI agents",
    "Customer follow-up systems",
    "Analytics and reporting",
  ],
} as const;

export const pilot = {
  clientSlug: "surf-bros-hvac",
  clientName: "Surf Bros HVAC",
  market: "San Diego County, California",
  primaryService: "AC repair",
  secondaryService: "AC replacement estimates",
  trafficSource: "Google Search",
  leadType: "Exclusive",
  adSpendPayer: "client",
  billedBy: "AI Knights (installation + monthly management)",
} as const;

export const pricing = {
  installationFeeRange: { min: 5000, max: 7500, recommended: 6000, currency: "USD" },
  monthlyManagementRange: { min: 3000, max: 5000, recommended: 4000, currency: "USD" },
  engagementTermDays: 90,
  note: "Client funds advertising spend directly (ad platform billing or a dedicated ad budget account). Optional qualified-lead or booked-appointment fee available as an add-on — see docs/business/offer-and-pricing.md.",
} as const;

export const revenueTarget = {
  monthlyAgencyRevenueGoal: 50000,
  currency: "USD",
} as const;
