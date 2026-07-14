import type { Metadata } from "next";
import { getClientConfig } from "@/config/client";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPage() {
  const client = getClientConfig();
  return (
    <section className="container-page max-w-3xl py-16 text-slate-700">
      <h1 className="text-3xl font-bold text-slate-900">Privacy Policy</h1>
      <p className="mt-2 text-sm text-slate-400">
        [PLACEHOLDER — this page requires review by a qualified attorney before public launch. It
        is a reasonable working draft, not verified legal advice.]
      </p>

      <div className="mt-8 space-y-6">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">Information We Collect</h2>
          <p className="mt-2">
            When you submit a service request or call {client.business.displayName}, we collect
            your name, phone number, email address (if provided), service address or ZIP code,
            a description of the service you are requesting, and details about how you found us
            (such as the search term or ad that led to this site).
          </p>
        </div>
        <div>
          <h2 className="text-xl font-semibold text-slate-900">How We Use Your Information</h2>
          <p className="mt-2">
            We use this information to contact you about your service request, schedule
            appointments, provide estimates, and follow up regarding completed work. We may also
            use it to send maintenance reminders or request a review after a completed job.
          </p>
        </div>
        <div>
          <h2 className="text-xl font-semibold text-slate-900">Consent to Contact</h2>
          <p className="mt-2">
            By submitting the service request form or calling our tracking number, you consent to
            be contacted by phone, SMS text message, and email regarding your request. Message and
            data rates may apply. Reply STOP to any SMS to opt out at any time.
          </p>
        </div>
        <div>
          <h2 className="text-xl font-semibold text-slate-900">How We Share Information</h2>
          <p className="mt-2">
            Your information is shared only with {client.business.displayName} and its marketing
            technology provider ({client.business.agency.name}) for the purpose of fulfilling your
            service request. We do not sell your information to third parties.
          </p>
        </div>
        <div>
          <h2 className="text-xl font-semibold text-slate-900">Data Retention</h2>
          <p className="mt-2">
            [PLACEHOLDER — recommended default: lead records are retained for the duration of the
            client relationship plus 24 months for warranty and reporting purposes, then archived
            or deleted upon request. Confirm final retention period with the client and legal
            counsel.]
          </p>
        </div>
        <div>
          <h2 className="text-xl font-semibold text-slate-900">Your Choices</h2>
          <p className="mt-2">
            You may request access to, correction of, or deletion of your information at any time
            by contacting {client.business.email}.
          </p>
        </div>
        <div>
          <h2 className="text-xl font-semibold text-slate-900">Contact</h2>
          <p className="mt-2">
            {client.business.displayName} — {client.business.email} — {client.business.phone}
          </p>
        </div>
      </div>
    </section>
  );
}
