import type { Metadata } from "next";
import { Suspense } from "react";
import { LeadForm } from "@/components/forms/LeadForm";
import { getServices } from "@/config/services";
import { getClientConfig } from "@/config/client";
import { ClickToCall } from "@/components/navigation/ClickToCall";

export const metadata: Metadata = {
  title: "Request Service",
  description: "Request AC repair, replacement, or HVAC service — a technician will follow up to confirm your appointment.",
};

export default function RequestServicePage({
  searchParams,
}: {
  searchParams: { service?: string };
}) {
  const services = getServices();
  const client = getClientConfig();

  return (
    <section className="container-page py-16">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-3xl font-bold text-slate-900">Request Service</h1>
        <p className="mt-2 text-slate-600">
          Tell us what&apos;s going on and we&apos;ll follow up to confirm your appointment. Prefer
          to talk now? Call{" "}
          <ClickToCall phone={client.business.phone} className="font-semibold text-brand-dark underline" />.
        </p>
        <div className="mt-8 rounded-xl border border-slate-200 p-6">
          <Suspense fallback={<p>Loading form…</p>}>
            <LeadForm services={services} defaultServiceSlug={searchParams.service} />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
