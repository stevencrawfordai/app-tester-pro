import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getServices, getServiceBySlug } from "@/config/services";
import { getClientConfig } from "@/config/client";
import { getRegionLabel } from "@/config/locations";
import { CommonProblems } from "@/components/marketing/CommonProblems";
import { FaqSection } from "@/components/marketing/FaqSection";
import { LinkButton } from "@/components/ui/Button";
import { ClickToCall } from "@/components/navigation/ClickToCall";

export function generateStaticParams() {
  return getServices().map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const service = getServiceBySlug(params.slug);
  const region = getRegionLabel();
  if (!service) return {};
  return {
    title: `${service.name} in ${region} | ${getClientConfig().business.displayName}`,
    description: service.summary,
  };
}

export default function ServicePage({ params }: { params: { slug: string } }) {
  const service = getServiceBySlug(params.slug);
  if (!service) notFound();

  const client = getClientConfig();
  const region = getRegionLabel();

  return (
    <>
      <section className="bg-brand-light py-16">
        <div className="container-page">
          {service.isEmergency && (
            <p className="mb-3 inline-block rounded bg-red-100 px-3 py-1 text-sm font-semibold text-red-700">
              Emergency Service
            </p>
          )}
          <h1 className="max-w-2xl text-4xl font-bold text-slate-900">
            {service.name} in {region}
          </h1>
          <p className="mt-4 max-w-xl text-lg text-slate-700">{service.summary}</p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <LinkButton href={`/request-service?service=${service.slug}`}>
              Request {service.shortName}
            </LinkButton>
            <ClickToCall
              phone={client.business.phone}
              className="inline-flex items-center justify-center rounded-lg border-2 border-brand px-5 py-3 text-base font-semibold text-brand hover:bg-white"
            />
          </div>
        </div>
      </section>
      <CommonProblems problems={service.commonProblems} />
      <FaqSection faqs={service.faqs} />
    </>
  );
}
