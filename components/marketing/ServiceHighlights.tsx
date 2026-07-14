import Link from "next/link";
import type { ClientService } from "@/types/client";

export function ServiceHighlights({ services }: { services: ClientService[] }) {
  return (
    <section className="container-page py-12">
      <h2 className="text-2xl font-bold text-slate-900">Our Services</h2>
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <Link
            key={service.slug}
            href={`/services/${service.slug}`}
            className="rounded-xl border border-slate-200 p-6 transition-shadow hover:shadow-md"
          >
            <h3 className="font-semibold text-brand-dark">{service.name}</h3>
            <p className="mt-2 text-sm text-slate-600">{service.summary}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
