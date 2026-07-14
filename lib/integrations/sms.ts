import { mockModeFlags } from "@/config/integrations";

export interface SendSmsInput {
  to: string;
  body: string;
}

export interface SendSmsResult {
  success: boolean;
  mocked: boolean;
  providerMessageId?: string;
  error?: string;
}

/**
 * Twilio SMS adapter. Real Twilio call is only attempted when
 * TWILIO_MOCK_MODE=false and credentials are present; otherwise this logs
 * the outgoing message and returns a simulated success so downstream
 * automation (missed-call text-back, notifications) can be fully exercised
 * without a live Twilio account.
 *
 * To go live: set TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_TRACKING_NUMBER,
 * and TWILIO_MOCK_MODE=false in the environment, then install the `twilio` npm
 * package and uncomment the live-send block below.
 */
export async function sendSms({ to, body }: SendSmsInput): Promise<SendSmsResult> {
  if (mockModeFlags.twilio) {
    console.log(`[MOCK][sms] -> ${to}: ${body}`);
    return { success: true, mocked: true, providerMessageId: `mock_${Date.now()}` };
  }

  const sid = process.env.TWILIO_ACCOUNT_SID;
  const token = process.env.TWILIO_AUTH_TOKEN;
  const from = process.env.TWILIO_TRACKING_NUMBER;

  if (!sid || !token || !from) {
    console.error("[sms] TWILIO_MOCK_MODE=false but Twilio credentials are missing.");
    return { success: false, mocked: false, error: "Missing Twilio credentials" };
  }

  try {
    // Live send (requires `npm install twilio`):
    // const twilioClient = require("twilio")(sid, token);
    // const message = await twilioClient.messages.create({ to, from, body });
    // return { success: true, mocked: false, providerMessageId: message.sid };
    console.warn("[sms] Live Twilio send path is not wired up yet — install `twilio` and uncomment lib/integrations/sms.ts.");
    return { success: false, mocked: false, error: "Live Twilio integration not yet implemented" };
  } catch (err) {
    return { success: false, mocked: false, error: (err as Error).message };
  }
}

export function buildMissedCallTextBack(businessName: string, requestServiceUrl: string): string {
  return `Hi, thanks for calling ${businessName}! Sorry we missed you. Reply here or request service now: ${requestServiceUrl}`;
}
