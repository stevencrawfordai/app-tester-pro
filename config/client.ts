import type { ClientConfig } from "@/types/client";

import business from "@/clients/surf-bros-hvac/business.json";
import branding from "@/clients/surf-bros-hvac/branding.json";
import services from "@/clients/surf-bros-hvac/services.json";
import locations from "@/clients/surf-bros-hvac/locations.json";
import offers from "@/clients/surf-bros-hvac/offers.json";
import integrations from "@/clients/surf-bros-hvac/integrations.json";

/**
 * Client registry. Adding a new HVAC client means adding a new entry here
 * (backed by clients/<slug>/*.json) rather than forking the application.
 * NEXT_PUBLIC_CLIENT_SLUG selects the active client at build/runtime.
 */
const clientRegistry: Record<string, ClientConfig> = {
  "surf-bros-hvac": {
    business,
    branding,
    services,
    locations,
    offers,
    integrations,
  } as ClientConfig,
};

const DEFAULT_CLIENT_SLUG = "surf-bros-hvac";

export function getActiveClientSlug(): string {
  return process.env.NEXT_PUBLIC_CLIENT_SLUG || DEFAULT_CLIENT_SLUG;
}

export function getClientConfig(slug?: string): ClientConfig {
  const activeSlug = slug || getActiveClientSlug();
  const config = clientRegistry[activeSlug];
  if (!config) {
    throw new Error(
      `Unknown client slug "${activeSlug}". Add clients/${activeSlug}/*.json and register it in config/client.ts.`
    );
  }
  return config;
}

export function getAllClientSlugs(): string[] {
  return Object.keys(clientRegistry);
}
