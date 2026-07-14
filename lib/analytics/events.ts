/**
 * Client-side analytics event helpers (GA4 via gtag.js + Google Ads
 * conversion tracking). Safe no-ops when gtag is not loaded (e.g. no
 * NEXT_PUBLIC_GA4_MEASUREMENT_ID configured), so the site works before
 * analytics credentials exist.
 */
declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

function hasGtag(): boolean {
  return typeof window !== "undefined" && typeof window.gtag === "function";
}

export function trackPageView(url: string) {
  if (!hasGtag()) return;
  const measurementId = process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID;
  if (!measurementId) return;
  window.gtag?.("config", measurementId, { page_path: url });
}

export function trackFormSubmit(serviceSlug: string) {
  if (!hasGtag()) return;
  window.gtag?.("event", "generate_lead", { service: serviceSlug });

  const conversionId = process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_ID;
  const label = process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_CONVERSION_LABEL;
  if (conversionId && label) {
    window.gtag?.("event", "conversion", { send_to: `${conversionId}/${label}` });
  }
}

export function trackClickToCall() {
  if (!hasGtag()) return;
  window.gtag?.("event", "click_to_call");

  const conversionId = process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_ID;
  const label = process.env.NEXT_PUBLIC_GOOGLE_ADS_CALL_CONVERSION_LABEL;
  if (conversionId && label) {
    window.gtag?.("event", "conversion", { send_to: `${conversionId}/${label}` });
  }
}
