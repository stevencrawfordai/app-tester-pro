"use client";

import { useState, useTransition } from "react";
import { LEAD_STATUSES, type Lead, type LeadStatus } from "@/types/lead";

export function LeadTable({ leads: initialLeads }: { leads: Lead[] }) {
  const [leads, setLeads] = useState(initialLeads);
  const [isPending, startTransition] = useTransition();

  function handleStatusChange(leadId: string, status: LeadStatus) {
    startTransition(async () => {
      const res = await fetch(`/api/leads/${leadId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        const { lead } = await res.json();
        setLeads((prev) => prev.map((l) => (l.id === leadId ? lead : l)));
      }
    });
  }

  if (leads.length === 0) {
    return (
      <p className="mt-8 rounded-lg border border-dashed border-slate-300 p-8 text-center text-slate-500">
        No leads yet. Submit the request-service form (or run `npm run seed:lead`) to see one
        appear here.
      </p>
    );
  }

  return (
    <div className="mt-8 overflow-x-auto rounded-xl border border-slate-200">
      <table className="min-w-full divide-y divide-slate-200 text-sm">
        <thead className="bg-slate-50 text-left text-slate-500">
          <tr>
            <th className="px-4 py-3">Name</th>
            <th className="px-4 py-3">Phone</th>
            <th className="px-4 py-3">Service</th>
            <th className="px-4 py-3">ZIP</th>
            <th className="px-4 py-3">Source</th>
            <th className="px-4 py-3">Created</th>
            <th className="px-4 py-3">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {leads.map((lead) => (
            <tr key={lead.id}>
              <td className="px-4 py-3 font-medium text-slate-900">{lead.name}</td>
              <td className="px-4 py-3">{lead.phone}</td>
              <td className="px-4 py-3">{lead.serviceRequested}</td>
              <td className="px-4 py-3">{lead.zip}</td>
              <td className="px-4 py-3">
                {lead.source}
                {lead.invalidReason ? ` (${lead.invalidReason})` : ""}
              </td>
              <td className="px-4 py-3 text-slate-500">
                {new Date(lead.createdAt).toLocaleString()}
              </td>
              <td className="px-4 py-3">
                <select
                  className="rounded border border-slate-300 px-2 py-1 text-sm"
                  value={lead.status}
                  disabled={isPending}
                  onChange={(e) => handleStatusChange(lead.id, e.target.value as LeadStatus)}
                >
                  {LEAD_STATUSES.map((status) => (
                    <option key={status} value={status}>
                      {status.replace(/_/g, " ")}
                    </option>
                  ))}
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
