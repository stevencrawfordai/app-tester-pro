"use client";

import { trackClickToCall } from "@/lib/analytics/events";

export function ClickToCall({ phone, className }: { phone: string; className?: string }) {
  const telHref = `tel:${phone.replace(/[^\d+]/g, "")}`;
  return (
    <a href={telHref} onClick={() => trackClickToCall()} className={className}>
      {phone}
    </a>
  );
}
