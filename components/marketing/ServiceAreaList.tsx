import type { ClientLocationZip } from "@/types/client";

export function ServiceAreaList({ zips }: { zips: ClientLocationZip[] }) {
  return (
    <section className="container-page py-12">
      <h2 className="text-2xl font-bold text-slate-900">Service Area</h2>
      <p className="mt-2 text-slate-600">
        We currently serve the following San Diego County ZIP codes. Don&apos;t see yours? Call
        us — we may still be able to help or point you to expansion timing.
      </p>
      <div className="mt-6 overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead>
            <tr className="text-left text-slate-500">
              <th className="py-2 pr-4">ZIP</th>
              <th className="py-2 pr-4">City</th>
              <th className="py-2">Area</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {zips.map((z) => (
              <tr key={z.zip}>
                <td className="py-2 pr-4 font-medium text-slate-800">{z.zip}</td>
                <td className="py-2 pr-4">{z.city}</td>
                <td className="py-2">{z.neighborhood}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
