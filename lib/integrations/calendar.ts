import { mockModeFlags } from "@/config/integrations";

export interface CreateAppointmentInput {
  title: string;
  description: string;
  startIso: string;
  durationMinutes: number;
  attendeeEmail?: string;
}

export interface CreateAppointmentResult {
  success: boolean;
  mocked: boolean;
  eventId?: string;
  error?: string;
}

/**
 * Google Calendar adapter for appointment/estimate scheduling. Mocked by
 * default. To go live: complete Google OAuth for the calendar account, set
 * GOOGLE_CALENDAR_* env vars and CALENDAR_MOCK_MODE=false, then install
 * `googleapis` and uncomment the live-call block below.
 */
export async function createAppointment(input: CreateAppointmentInput): Promise<CreateAppointmentResult> {
  if (mockModeFlags.calendar) {
    console.log(`[MOCK][calendar] Created event "${input.title}" at ${input.startIso}`);
    return { success: true, mocked: true, eventId: `mock_event_${Date.now()}` };
  }

  const clientId = process.env.GOOGLE_CALENDAR_CLIENT_ID;
  const refreshToken = process.env.GOOGLE_CALENDAR_REFRESH_TOKEN;

  if (!clientId || !refreshToken) {
    return { success: false, mocked: false, error: "Missing Google Calendar credentials" };
  }

  // Live call (requires `npm install googleapis`):
  // const { google } = require("googleapis");
  // ... OAuth2 client setup, calendar.events.insert(...) ...
  console.warn("[calendar] Live Google Calendar path is not wired up yet.");
  return { success: false, mocked: false, error: "Live calendar integration not yet implemented" };
}
