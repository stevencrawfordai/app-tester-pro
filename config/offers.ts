import { getClientConfig } from "@/config/client";

export function getPrimaryOffer() {
  return getClientConfig().offers.primaryOffer;
}
