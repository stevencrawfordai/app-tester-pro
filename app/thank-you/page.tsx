import type { Metadata } from "next";
import { getClientConfig } from "@/config/client";
import { ClickToCall } from "@/components/navigation/ClickToCall";

export const metadata: Metadata = {
  title: "Thank You",
  robots: { index: false },
};

export default function ThankYouPage() {
  const client = getClientConfig();
  return (
    <section className="container-page py-24 text-center">
      <h1 className="text-3xl font-bold text-slate-900">Thanks — we received your request.</h1>
      <p className="mx-auto mt-4 max-w-lg text-slate-600">
        A team member from {client.business.displayName} will follow up shortly to confirm your
        appointment details. If this is urgent, call us now at{" "}
        <ClickToCall phone={client.business.phone} className="font-semibold text-brand-dark underline" />.
      </p>
    </section>
  );
}
