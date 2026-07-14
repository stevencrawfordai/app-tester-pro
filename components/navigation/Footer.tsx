import Link from "next/link";
import { getClientConfig } from "@/config/client";
import { Container } from "@/components/ui/Container";

export function Footer() {
  const client = getClientConfig();
  return (
    <footer className="mt-16 border-t border-slate-200 bg-slate-50 py-10 text-sm text-slate-600">
      <Container className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="font-semibold text-slate-800">{client.business.displayName}</p>
          <p>{client.business.phone}</p>
          <p>{client.business.email}</p>
          <p className="mt-2 max-w-md text-xs text-slate-400">
            Service area, hours, and licensing details shown on this site are placeholders pending
            client verification. See docs/legal-review for outstanding items.
          </p>
        </div>
        <div className="flex flex-col gap-1">
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/request-service">Request Service</Link>
          <p className="mt-2 text-xs text-slate-400">
            Marketing system by {client.business.agency.name} — {client.business.agency.email}
          </p>
        </div>
      </Container>
    </footer>
  );
}
