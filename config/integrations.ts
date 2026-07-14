import { getClientConfig } from "@/config/client";

export function getIntegrationsConfig() {
  return getClientConfig().integrations;
}

/**
 * Central place to answer "is integration X live or mocked". Adapters in
 * lib/integrations/* call this instead of duplicating env-var checks.
 */
export const mockModeFlags = {
  twilio: (process.env.TWILIO_MOCK_MODE ?? "true") !== "false",
  email: (process.env.EMAIL_MOCK_MODE ?? "true") !== "false",
  callTracking: (process.env.CALL_TRACKING_MOCK_MODE ?? "true") !== "false",
  calendar: (process.env.CALENDAR_MOCK_MODE ?? "true") !== "false",
  stripe: (process.env.STRIPE_MOCK_MODE ?? "true") !== "false",
  automationWebhook: (process.env.AUTOMATION_MOCK_MODE ?? "true") !== "false",
};
