import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/navigation/Header";
import { Footer } from "@/components/navigation/Footer";
import { getClientConfig } from "@/config/client";

export function generateMetadata(): Metadata {
  const client = getClientConfig();
  return {
    title: `${client.business.displayName} | ${client.business.tagline}`,
    description: `${client.business.displayName} provides AC repair, replacement, and HVAC maintenance in ${client.locations.region}.`,
    metadataBase: new URL(`https://${client.business.websiteDomain.replace(/^www\./, "")}`),
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const client = getClientConfig();
  const ga4Id = process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID;

  return (
    <html lang="en">
      <body>
        {ga4Id && (
          <>
            {/* eslint-disable-next-line @next/next/next-script-for-ga */}
            <script async src={`https://www.googletagmanager.com/gtag/js?id=${ga4Id}`} />
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${ga4Id}');
                `,
              }}
            />
          </>
        )}
        <Header />
        <main>{children}</main>
        <Footer />
        <p className="sr-only">{client.business.legalName}</p>
      </body>
    </html>
  );
}
