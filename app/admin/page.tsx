import Link from "next/link";
import { getClientConfig, getAllClientSlugs, getActiveClientSlug } from "@/config/client";
import { mockModeFlags } from "@/config/integrations";
import { isUsingMockLeadStore } from "@/lib/firebase/firestore";

export const dynamic = "force-dynamic";

const integrationLabels: Record<keyof typeof mockModeFlags, string> = {
  twilio: "Twilio (SMS / missed-call text-back)",
  email: "Email (SendGrid/Resend)",
  callTracking: "Call tracking",
  calendar: "Google Calendar",
  stripe: "Stripe (agency billing)",
  automationWebhook: "Zapier/Make/n8n webhook",
};

export default function AdminPage() {
  const clientSlug = getActiveClientSlug();
  const client = getClientConfig(clientSlug);
  const allClients = getAllClientSlugs();

  return (
    <section className="container-page py-12">
      <h1 className="text-2xl font-bold text-slate-900">Agency Admin</h1>
      <p className="mt-2 text-slate-600">
        Internal AI Knights view of system configuration and integration status. Lead
        pipeline management lives on the{" "}
        <Link href="/dashboard" className="underline">
          Dashboard
        </Link>
        .
      </p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 p-6">
          <h2 className="font-semibold text-slate-900">Active Client</h2>
          <p className="mt-2 text-sm text-slate-600">
            {client.business.displayName} ({clientSlug})
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Configured clients: {allClients.join(", ")}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 p-6">
          <h2 className="font-semibold text-slate-900">Lead Store</h2>
          <p className="mt-2 text-sm text-slate-600">
            {isUsingMockLeadStore()
              ? "Mock in-memory store (no FIREBASE_SERVICE_ACCOUNT_JSON configured)"
              : "Firestore (live)"}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 p-6 sm:col-span-2">
          <h2 className="font-semibold text-slate-900">Integration Status</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {(Object.keys(mockModeFlags) as Array<keyof typeof mockModeFlags>).map((key) => (
              <li key={key} className="flex items-center justify-between border-b border-slate-100 py-1">
                <span>{integrationLabels[key]}</span>
                <span
                  className={
                    mockModeFlags[key]
                      ? "rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-800"
                      : "rounded-full bg-green-100 px-2 py-0.5 text-xs font-semibold text-green-800"
                  }
                >
                  {mockModeFlags[key] ? "MOCK MODE" : "LIVE"}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
