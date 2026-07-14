/**
 * STUB — designed_not_wired (see lib/automation/workflows.ts:appointment-reminders).
 *
 * Blocked by: no scheduler (Cloud Scheduler / cron) is provisioned yet, and
 * no live SMS/email credentials exist to safely test timed sends. The logic
 * below is complete and ready to run once a scheduled trigger calls it every
 * 15-30 minutes.
 *
 * To unblock: (1) deploy as a Cloud Function with a Cloud Scheduler trigger,
 * or (2) call runAppointmentReminderSweep() from any external cron.
 */
import { listLeads } from "@/lib/firebase/firestore";
import { sendSms } from "@/lib/integrations/sms";

const REMINDER_WINDOWS_HOURS = [24, 2];

export async function runAppointmentReminderSweep(clientSlug: string) {
  const leads = await listLeads(clientSlug);
  const now = Date.now();
  const results = [];

  for (const lead of leads) {
    if (!lead.appointmentDate || lead.status !== "appointment_scheduled") continue;
    const hoursUntil = (new Date(lead.appointmentDate).getTime() - now) / (1000 * 60 * 60);

    for (const windowHours of REMINDER_WINDOWS_HOURS) {
      if (hoursUntil > 0 && Math.abs(hoursUntil - windowHours) < 0.5) {
        const result = await sendSms({
          to: lead.phone,
          body: `Reminder: your appointment is coming up in about ${windowHours} hours.`,
        });
        results.push({ leadId: lead.id, windowHours, result });
      }
    }
  }

  return results;
}
