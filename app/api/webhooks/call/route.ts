import { NextResponse } from "next/server";
import { processInboundCallWebhook } from "@/functions/webhooks/inbound-call";
import { getClientConfig, getActiveClientSlug } from "@/config/client";
import type { InboundCallEvent } from "@/lib/integrations/call-tracking";

/**
 * Inbound call-tracking webhook (CallRail/Twilio-compatible shape).
 * Production hardening TODO: verify the provider's webhook signature before
 * processing — see docs/technical/deployment-and-integration-guide.md.
 */
export async function POST(request: Request) {
  const body = (await request.json()) as Partial<InboundCallEvent>;

  if (!body.callId || !body.from || !body.to) {
    return NextResponse.json({ message: "Missing required call fields" }, { status: 400 });
  }

  const call: InboundCallEvent = {
    callId: body.callId,
    from: body.from,
    to: body.to,
    durationSeconds: body.durationSeconds ?? 0,
    recordingUrl: body.recordingUrl,
    missed: Boolean(body.missed),
    campaign: body.campaign,
    keyword: body.keyword,
  };

  const client = getClientConfig(getActiveClientSlug());
  const result = await processInboundCallWebhook(call, client);

  return NextResponse.json({ result });
}
