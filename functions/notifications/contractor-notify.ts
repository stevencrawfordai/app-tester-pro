import { sendEmail } from "@/lib/integrations/email";
import { sendSms } from "@/lib/integrations/sms";
import type { Lead } from "@/types/lead";
import type { ClientConfig } from "@/types/client";

export async function notifyContractor(lead: Lead, client: ClientConfig) {
  const { emails, smsNumbers } = client.business.notificationRecipients;

  const subject = `New ${lead.status === "qualified" ? "qualified" : ""} lead: ${lead.serviceRequested} - ${lead.name}`;
  const html = `
    <p><strong>New lead</strong> (${lead.status})</p>
    <ul>
      <li>Name: ${lead.name}</li>
      <li>Phone: ${lead.phone}</li>
      <li>ZIP: ${lead.zip}</li>
      <li>Service: ${lead.serviceRequested}</li>
      <li>Urgency: ${lead.urgency}</li>
      <li>Problem: ${lead.problemDescription}</li>
      <li>Source: ${lead.source}${lead.campaign ? ` / ${lead.campaign}` : ""}</li>
    </ul>
    <p>View in dashboard: /dashboard</p>
  `;

  const emailResult = emails.length
    ? await sendEmail({ to: emails, subject, html })
    : { success: true, mocked: true };

  const smsBody = `New lead: ${lead.name} - ${lead.serviceRequested} - ${lead.phone} (${lead.zip})`;
  const smsResults = await Promise.all(smsNumbers.map((to) => sendSms({ to, body: smsBody })));

  return { emailResult, smsResults };
}
