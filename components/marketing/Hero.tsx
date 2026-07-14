import { getClientConfig } from "@/config/client";
import { getPrimaryOffer } from "@/config/offers";
import { getRegionLabel } from "@/config/locations";
import { LinkButton } from "@/components/ui/Button";
import { ClickToCall } from "@/components/navigation/ClickToCall";

export function Hero({ eyebrow }: { eyebrow?: string }) {
  const client = getClientConfig();
  const offer = getPrimaryOffer();

  return (
    <section className="bg-brand-light">
      <div className="container-page py-16 sm:py-20">
        {eyebrow && (
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-brand-dark">
            {eyebrow}
          </p>
        )}
        <h1 className="max-w-2xl text-4xl font-bold text-slate-900 sm:text-5xl">
          {offer.headline}
        </h1>
        <p className="mt-4 max-w-xl text-lg text-slate-700">{offer.subheadline}</p>
        <p className="mt-2 text-sm text-slate-500">Proudly serving {getRegionLabel()}</p>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <LinkButton href="/request-service">{offer.cta}</LinkButton>
          <ClickToCall
            phone={client.business.phone}
            className="inline-flex items-center justify-center rounded-lg border-2 border-brand px-5 py-3 text-base font-semibold text-brand hover:bg-white"
          />
        </div>

        {offer.trustPoints.length > 0 && (
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600">
            {offer.trustPoints.map((point) => (
              <li key={point}>✓ {point}</li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
