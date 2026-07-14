import { NextResponse } from "next/server";
import { getLead, updateLeadStatus, addLeadNote } from "@/lib/firebase/firestore";
import { LEAD_STATUSES, type LeadStatus } from "@/types/lead";

export async function GET(_request: Request, { params }: { params: { id: string } }) {
  const lead = await getLead(params.id);
  if (!lead) return NextResponse.json({ message: "Not found" }, { status: 404 });
  return NextResponse.json({ lead });
}

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  const body = await request.json();
  const { status, note, ...patch } = body as {
    status?: LeadStatus;
    note?: string;
    [key: string]: unknown;
  };

  if (status && !LEAD_STATUSES.includes(status)) {
    return NextResponse.json({ message: `Invalid status "${status}"` }, { status: 400 });
  }

  const existing = await getLead(params.id);
  if (!existing) return NextResponse.json({ message: "Not found" }, { status: 404 });

  let updated = await updateLeadStatus(params.id, status ?? existing.status, patch);

  if (note && updated) {
    updated = await addLeadNote(params.id, {
      id: `note_${Date.now()}`,
      authorLabel: "Dashboard user",
      text: note,
      createdAt: new Date().toISOString(),
    });
  }

  return NextResponse.json({ lead: updated });
}
