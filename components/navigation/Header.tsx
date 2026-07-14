import Link from "next/link";
import { getClientConfig } from "@/config/client";
import { Container } from "@/components/ui/Container";
import { ClickToCall } from "@/components/navigation/ClickToCall";
import { LinkButton } from "@/components/ui/Button";

export function Header() {
  const client = getClientConfig();
  return (
    <header className="border-b border-slate-200 bg-white">
      <Container className="flex items-center justify-between py-4">
        <Link href="/" className="text-xl font-bold text-brand-dark">
          {client.business.displayName}
        </Link>
        <nav className="hidden gap-6 text-sm font-medium text-slate-700 md:flex">
          <Link href="/services/ac-repair">AC Repair</Link>
          <Link href="/services/ac-replacement-estimate">AC Replacement</Link>
          <Link href="/locations">Service Area</Link>
        </nav>
        <div className="flex items-center gap-4">
          <ClickToCall
            phone={client.business.phone}
            className="hidden text-sm font-semibold text-brand-dark sm:block"
          />
          <LinkButton href="/request-service" className="text-sm px-4 py-2">
            Request Service
          </LinkButton>
        </div>
      </Container>
    </header>
  );
}
