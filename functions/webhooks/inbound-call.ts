import { handleMissedCall } from "@/functions/lead-intake/missed-call-text-back";
import type { InboundCallEvent } from "@/lib/integrations/call-tracking";
import type { ClientConfig } from "@/types/client";

/**
 * Shared handler for the inbound-call webhook (called from
 * app/api/webhooks/call/route.ts). Kept separate from the route so it can
 * also be invoked directly by tests/scripts without an HTTP round-trip.
 */
export async function processInboundCallWebhook(call: InboundCallEvent, client: ClientConfig) {
  console.log(`[webhook][inbound-call] ${call.callId} from ${call.from} missed=${call.missed}`);

  if (call.missed) {
    return handleMissedCall(call, client);
  }

  return { success: true, skipped: true };
}
