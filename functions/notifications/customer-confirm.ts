import { sendEmail } from "@/lib/integrations/email";
import type { Lead } from "@/types/lead";
import type { ClientConfig } from "@/types/client";

export async function sendCustomerConfirmation(lead: Lead, client: ClientConfig) {
  if (!lead.email) {
    console.log(`[customer-confirm] Lead ${lead.id} has no email; skipping confirmation email.`);
    return { success: true, skipped: true };
  }

  const subject = `We received your request - ${client.business.displayName}`;
  const html = `
    <p>Hi ${lead.name},</p>
    <p>Thanks for contacting ${client.business.displayName}. We received your request for
    <strong>${lead.serviceRequested}</strong> and a team member will follow up shortly to confirm details.</p>
    <p>If this is urgent, call us directly at ${client.business.phone}.</p>
    <p>— ${client.business.displayName}</p>
  `;

  return sendEmail({ to: lead.email, subject, html });
}
