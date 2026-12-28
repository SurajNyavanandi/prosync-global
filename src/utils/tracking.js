/**
 * GA4 Analytics & Conversion Tracking Utility for Prosync Global.
 * Respects cookie consent preference before loading external gtag.js.
 */
const CONSENT_KEY = "prosync_global_cookie_consent";

export function getCookieConsent() {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(CONSENT_KEY);
}

export function setCookieConsent(value) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(CONSENT_KEY, value);
  if (value === "accepted") {
    initAnalytics();
  }
}

export function initAnalytics() {
  const gaId = import.meta.env.VITE_GA4_MEASUREMENT_ID;
  if (!gaId || typeof window === "undefined") return;
  if (getCookieConsent() === "declined") return;

  if (!window.dataLayer) {
    window.dataLayer = [];
  }
  if (!window.gtag) {
    window.gtag = function gtag() {
      window.dataLayer.push(arguments);
    };
  }

  if (!document.querySelector(`script[src*="googletagmanager.com/gtag/js?id=${gaId}"]`)) {
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`;
    document.head.appendChild(script);
    window.gtag("js", new Date());
    window.gtag("config", gaId, { anonymize_ip: true });
  }
}

export function trackEvent(eventName, params = {}) {
  if (typeof window === "undefined") return;
  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params);
  }
  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event: eventName, ...params });
  }
}

export function trackEnquirySubmit(service, country) {
  trackEvent("generate_lead", {
    event_category: "enquiry",
    service_requirement: service,
    country,
  });
}

export function trackSampleReportRequest(reportId) {
  trackEvent("sample_report_request", {
    event_category: "lead_generation",
    report_id: reportId,
  });
}

export function trackPdfDownload(reportTitle) {
  trackEvent("file_download", {
    event_category: "sample_report",
    file_name: reportTitle,
    file_extension: "pdf",
  });
}
