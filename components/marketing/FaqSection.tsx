import type { ServiceFaq } from "@/types/client";

export function FaqSection({ faqs }: { faqs: ServiceFaq[] }) {
  if (!faqs.length) return null;
  return (
    <section className="container-page py-12">
      <h2 className="text-2xl font-bold text-slate-900">Frequently Asked Questions</h2>
      <dl className="mt-6 space-y-6">
        {faqs.map((faq) => (
          <div key={faq.q}>
            <dt className="font-semibold text-slate-900">{faq.q}</dt>
            <dd className="mt-1 text-slate-600">{faq.a}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
