// src/utils/metaPixel.js — Meta Pixel (facebook) helpers
// Uses VITE_META_PIXEL_ID. Safe to call even if Pixel not configured or blocked.

export function getPixelId() {
  return import.meta.env.VITE_META_PIXEL_ID?.trim() || "1806066283719414";
}

// fbq queue is created by the init snippet in MetaPixel.jsx
function fbq(...args) {
  if (typeof window === "undefined") return;
  if (typeof window.fbq === "function") {
    window.fbq(...args);
  } else if (window._fbq) {
    // queued before script loads (the snippet pushes onto _fbq)
    window._fbq.push(args);
  }
}

export function trackPageView() {
  fbq("track", "PageView");
}

export function trackEvent(eventName, params = {}) {
  if (!eventName) return;
  fbq("track", eventName, params);
}

export function trackCustomEvent(eventName, params = {}) {
  if (!eventName) return;
  fbq("trackCustom", eventName, params);
}

// Common standard events for this site
export const PixelEvents = {
  CONTACT: "Contact",
  LEAD: "Lead",
  VIEW_CONTENT: "ViewContent",
  INITIATE_CHECKOUT: "InitiateCheckout",
  COMPLETE_REGISTRATION: "CompleteRegistration",
};
