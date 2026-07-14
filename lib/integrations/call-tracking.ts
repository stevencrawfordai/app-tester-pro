import { mockModeFlags } from "@/config/integrations";

export interface InboundCallEvent {
  callId: string;
  from: string;
  to: string;
  durationSeconds: number;
  recordingUrl?: string;
  missed: boolean;
  campaign?: string;
  keyword?: string;
}

/**
 * Call-tracking adapter (CallRail-compatible webhook shape by default).
 * In mock mode, `simulateInboundCall` lets the seed script and tests drive
 * the missed-call text-back workflow without a real tracking number.
 */
export function isCallTrackingMocked(): boolean {
  return mockModeFlags.callTracking;
}

export function simulateInboundCall(overrides: Partial<InboundCallEvent> = {}): InboundCallEvent {
  return {
    callId: `mock_call_${Date.now()}`,
    from: "+18585551234",
    to: process.env.TWILIO_TRACKING_NUMBER || "+18585550100",
    durationSeconds: 0,
    missed: true,
    ...overrides,
  };
}
