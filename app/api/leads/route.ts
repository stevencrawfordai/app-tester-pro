import { NextResponse } from "next/server";
import { runLeadIntake } from "@/functions/lead-intake";
import { getActiveClientSlug } from "@/config/client";
import type { LeadFormInput } from "@/types/lead";

export async function POST(request: Request) {
  let body: LeadFormInput;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "Invalid JSON body" }, { status: 400 });
  }

  const clientSlug = getActiveClientSlug();
  const result = await runLeadIntake(body, clientSlug);

  if (!result.success) {
    return NextResponse.json(
      { message: "Validation failed", errors: result.errors ?? {} },
      { status: 400 }
    );
  }

  return NextResponse.json({ leadId: result.lead?.id ?? null }, { status: 201 });
}
