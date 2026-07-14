import { mockModeFlags } from "@/config/integrations";

export interface SendEmailInput {
  to: string | string[];
  subject: string;
  html: string;
  text?: string;
}

export interface SendEmailResult {
  success: boolean;
  mocked: boolean;
  providerMessageId?: string;
  error?: string;
}

/**
 * Email adapter (SendGrid by default, Resend as an alternative). Mocked by
 * default so lead-confirmation and contractor-notification emails can be
 * tested without a live API key. To go live: set SENDGRID_API_KEY (or
 * RESEND_API_KEY) and EMAIL_MOCK_MODE=false, then install the relevant SDK
 * and uncomment the live-send block below.
 */
export async function sendEmail({ to, subject, html, text }: SendEmailInput): Promise<SendEmailResult> {
  const recipients = Array.isArray(to) ? to : [to];

  if (mockModeFlags.email) {
    console.log(`[MOCK][email] -> ${recipients.join(", ")} | Subject: ${subject}`);
    return { success: true, mocked: true, providerMessageId: `mock_${Date.now()}` };
  }

  const apiKey = process.env.SENDGRID_API_KEY || process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM_ADDRESS || "info@aiknights.work";

  if (!apiKey) {
    console.error("[email] EMAIL_MOCK_MODE=false but no provider API key is configured.");
    return { success: false, mocked: false, error: "Missing email provider API key" };
  }

  try {
    // Live send (requires `npm install @sendgrid/mail` or `resend`):
    // const sgMail = require("@sendgrid/mail");
    // sgMail.setApiKey(apiKey);
    // await sgMail.send({ to: recipients, from, subject, html, text });
    // return { success: true, mocked: false };
    console.warn("[email] Live email send path is not wired up yet — install the provider SDK and uncomment lib/integrations/email.ts.");
    return { success: false, mocked: false, error: "Live email integration not yet implemented" };
  } catch (err) {
    return { success: false, mocked: false, error: (err as Error).message };
  }
}
