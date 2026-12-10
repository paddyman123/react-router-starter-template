import { useCallback, useRef } from "react";

declare global {
 interface Window { gtag?: (...args: unknown[]) => void; }
}

export type EnquiryForm = "match_wizard" | "quick_quote_check" | "check_my_quote" | "no_quote" | "home" | "kitchen_design_help";

type EnquiryEvent = {
 form: EnquiryForm;
 hasUpload: boolean;
 stage?: "contact";
};

const GA4_MEASUREMENT_ID = "G-044RPZF5DC";

// TODO: Google Ads conversion tag.
// No AW- ID exists yet. Leave this empty until the Ads account is created.
// Then set it to "AW-XXXXXXXXX/CONVERSION_LABEL" and the hook below will fire.
// Do not invent an AW- ID.
export const GOOGLE_ADS_SEND_TO = "";

export function trackGoogleAdsLeadConversion(): void {
 if (typeof window === "undefined" || !GOOGLE_ADS_SEND_TO) return;
 try {
  window.gtag?.("event", "conversion", { send_to: GOOGLE_ADS_SEND_TO });
 } catch { /* A blocked or unconfigured tag must not affect the success screen. */ }
}

// Call only after the lead API confirms receipt. Analytics must not interrupt enquiries.
export function trackAcceptedEnquiry({ form, hasUpload, stage }: EnquiryEvent): void {
 if (typeof window === "undefined") return;
 try {
  window.gtag?.("event", "generate_lead", {
   send_to: GA4_MEASUREMENT_ID,
   form_id: form,
   has_upload: hasUpload,
   ...(stage ? { stage } : {}),
  });
 } catch { /* A blocked or unavailable tag must not affect the success screen. */ }
}

export function trackFormComplete(form: EnquiryForm): void {
 if (typeof window === "undefined") return;
 try {
  window.gtag?.("event", "form_complete", {
   send_to: GA4_MEASUREMENT_ID,
   form_id: form,
   stage: "complete",
  });
 } catch { /* A blocked tag must not affect the success screen. */ }
}

export function trackCtaClick(location: string, label: string): void {
 if (typeof window === "undefined") return;
 try {
  window.gtag?.("event", "cta_click", {
   send_to: GA4_MEASUREMENT_ID,
   cta_location: location,
   cta_label: label,
  });
 } catch { /* A blocked tag must not stop the link. */ }
}

// First interaction with a form, once for this page view. A remount is a new page view.
export function useFormStart(form: EnquiryForm) {
 const sent = useRef(false);
 return useCallback(() => {
  if (sent.current || typeof window === "undefined") return;
  sent.current = true;
  try {
   window.gtag?.("event", "form_start", {
    send_to: GA4_MEASUREMENT_ID,
    form_id: form,
   });
  } catch { /* A blocked tag must not affect the form. */ }
 }, [form]);
}
