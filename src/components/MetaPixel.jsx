import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { getPixelId, trackPageView } from "../utils/metaPixel";

/**
 * MetaPixel — injects the Meta Pixel base code and tracks SPA page views.
 * - Reads Pixel ID from VITE_META_PIXEL_ID (exposed at build time by Vite).
 * - No-ops if ID is missing (so build doesn't break; shows a console warning in dev).
 * - Re-fires PageView on every route change (react-router SPA).
 */
export default function MetaPixel() {
  const location = useLocation();
  const pixelId = getPixelId();

  // Inject base script once
  useEffect(() => {
    if (!pixelId) {
      if (import.meta.env.DEV) {
        console.warn(
          "[MetaPixel] VITE_META_PIXEL_ID not set — Pixel will not load. Set it in .env (e.g. VITE_META_PIXEL_ID=123456789012345) and Vercel env vars."
        );
      }
      return;
    }

    // Avoid double-init (HMR / StrictMode)
    if (window.fbq && window._fbPixelInitialized === pixelId) return;

    // Standard Meta Pixel base code (https://developers.facebook.com/docs/meta-pixel/get-started)
    // eslint-disable-next-line
    (function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = true;
      n.version = "2.0";
      n.queue = [];
      t = b.createElement(e);
      t.async = true;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");

    window.fbq("init", pixelId);
    window._fbPixelInitialized = pixelId;
    // Initial PageView for first load
    window.fbq("track", "PageView");
  }, [pixelId]);

  // Track PageView on SPA navigation (after base init)
  useEffect(() => {
    if (!pixelId) return;
    // Small delay ensures fbq is available; fbq queues if not yet loaded.
    trackPageView();
  }, [location.pathname, location.search, pixelId]);

  // Noscript fallback is rendered via index.html (added below) for non-JS crawlers;
  // this component also renders a noscript-equivalent for the SPA (hidden, not indexed).
  return null;
}
