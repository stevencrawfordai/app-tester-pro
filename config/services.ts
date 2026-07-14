import { getClientConfig } from "@/config/client";
import type { ClientService } from "@/types/client";

export function getServices(): ClientService[] {
  return getClientConfig().services.services;
}

export function getServiceBySlug(slug: string): ClientService | undefined {
  return getServices().find((s) => s.slug === slug);
}

export function getPrimaryService(): ClientService | undefined {
  const cfg = getClientConfig();
  return getServiceBySlug(cfg.services.primary);
}

export function getSecondaryService(): ClientService | undefined {
  const cfg = getClientConfig();
  return getServiceBySlug(cfg.services.secondary);
}
