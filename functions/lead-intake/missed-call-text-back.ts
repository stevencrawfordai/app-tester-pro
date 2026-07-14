import { sendSms, buildMissedCallTextBack } from "@/lib/integrations/sms";
import type { InboundCallEvent } from "@/lib/integrations/call-tracking";
import type { ClientConfig } from "@/types/client";

export async function handleMissedCall(call: InboundCallEvent, client: ClientConfig) {
  if (!call.missed) return { success: true, skipped: true };

  const requestServiceUrl = `https://${client.business.websiteDomain}/request-service`;
  const body = buildMissedCallTextBack(client.business.displayName, requestServiceUrl);

  return sendSms({ to: call.from, body });
}
