import type { Metadata } from "next";
import { getLaunchZipCodes, getRegionLabel } from "@/config/locations";
import { ServiceAreaList } from "@/components/marketing/ServiceAreaList";

export const metadata: Metadata = {
  title: "Service Area | AC Repair & HVAC Service",
  description: "ZIP codes and neighborhoods currently served for AC repair and HVAC service.",
};

export default function LocationsPage() {
  const zips = getLaunchZipCodes();
  return (
    <>
      <section className="bg-brand-light py-16">
        <div className="container-page">
          <h1 className="text-4xl font-bold text-slate-900">Service Area — {getRegionLabel()}</h1>
        </div>
      </section>
      <ServiceAreaList zips={zips} />
    </>
  );
}
