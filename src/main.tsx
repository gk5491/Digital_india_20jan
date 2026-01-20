import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
// import { loadGA, trackPageView } from './utils/gtag.ts';
import posthog from 'posthog-js';
// Clean URL tracking parameters from Google 



// Initialize PostHog only if API key is provided
if (import.meta.env.VITE_POSTHOG_API_KEY) {
  posthog.init(import.meta.env.VITE_POSTHOG_API_KEY, {
    api_host: import.meta.env.VITE_POSTHOG_HOST || 'https://app.posthog.com',
    autocapture: true,
    disable_session_recording: false,
    person_profiles: 'always',
    debug: import.meta.env.DEV,
  });
  posthog.capture('page_view', { path: window.location.pathname });
}

// ✅ Initialize Meta Pixel
const FB_PIXEL_ID = import.meta.env.VITE_FB_PIXEL_ID;
if (FB_PIXEL_ID) {
  (function (f, b, e, v, n, t, s) {
    if (f.fbq) return;
    n = f.fbq = function () {
      n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
    };
    if (!f._fbq) f._fbq = n;
    n.push = n;
    n.loaded = !0;
    n.version = '2.0';
    n.queue = [];
    t = b.createElement(e);
    t.async = !0;
    t.src = v;
    s = b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t, s);
  })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');

  window.fbq('init', FB_PIXEL_ID);
  window.fbq('track', 'PageView');
}

// ✅ Initialize Google Analytics
const GA_ID_1 = import.meta.env.VITE_GA_ID_1;
const GA_ID_2 = import.meta.env.VITE_GA_ID_2;

if (GA_ID_1 || GA_ID_2) {
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID_1 || GA_ID_2}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());

  if (GA_ID_1) window.gtag('config', GA_ID_1, { send_page_view: true });
  if (GA_ID_2) window.gtag('config', GA_ID_2, { send_page_view: true });
}

if (window.location.search) {
  const params = new URLSearchParams(window.location.search);
  const trackingParams = ['_gl', '_gcl_au', '_ga', '_gid', '_gac'];
  let hasTracking = false;

  trackingParams.forEach(param => {
    if (params.has(param) || Array.from(params.keys()).some(k => k.startsWith('_ga_'))) {
      hasTracking = true;
    }
  });

  if (hasTracking) {
    // Remove tracking parameters
    trackingParams.forEach(param => params.delete(param));
    Array.from(params.keys()).forEach(key => {
      if (key.startsWith('_ga_') || key.startsWith('_gcl')) {
        params.delete(key);
      }
    });

    // Update URL without reload
    const cleanUrl = params.toString()
      ? `${window.location.pathname}?${params.toString()}`
      : window.location.pathname;
    window.history.replaceState({}, '', cleanUrl);
  }
}

createRoot(document.getElementById("root")!).render(<App />);
