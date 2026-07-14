import { getClientConfig } from "@/config/client";
import type { ClientLocationZip } from "@/types/client";

export function getLaunchZipCodes(): ClientLocationZip[] {
  return getClientConfig().locations.launchZipCodes;
}

export function isZipInServiceArea(zip: string): boolean {
  const normalized = zip.trim().slice(0, 5);
  return getLaunchZipCodes().some((z) => z.zip === normalized);
}

export function getRegionLabel(): string {
  const cfg = getClientConfig().locations;
  return `${cfg.region}, ${cfg.state}`;
}
