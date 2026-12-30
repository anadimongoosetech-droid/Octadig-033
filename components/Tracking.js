"use client";
import { useEffect } from "react";
import { GA_ID, X_PIXEL_ID } from "../lib/config";
import { trackDemoBooked, trackDemoClick } from "../lib/tracking";

const CALENDLY = "https://assets.calendly.com/assets/external/widget";
const DEMO_LINK = 'a[href^="https://calendly.com/"]';

function load(tag, attrs) {
  const el = Object.assign(document.createElement(tag), attrs);
  document.head.appendChild(el);
  return el;
}

// Google Analytics and the X pixel, once per page.
function startAnalytics() {
  const w = window;
  if (w.trackingLoaded) return;
  w.trackingLoaded = true;

  if (!w.twq) {
    const q = (w.twq = (...args) => (q.exe ? q.exe(...args) : q.queue.push(args)));
    q.version = "1.1";
    q.queue = [];
    load("script", { src: "https://static.ads-twitter.com/uwt.js", async: true });
    q("config", X_PIXEL_ID);
  }

  w.dataLayer = w.dataLayer || [];
  w.gtag = function () {
    w.dataLayer.push(arguments);
  };
  w.gtag("js", new Date());
  w.gtag("config", GA_ID);
  load("script", { src: "https://www.googletagmanager.com/gtag/js?id=" + GA_ID, async: true });
}

// Calendly's popup is fetched only when a visitor reaches for a demo button.
let calendly;
function loadCalendly() {
  calendly ||= new Promise((resolve, reject) => {
    load("link", { rel: "stylesheet", href: CALENDLY + ".css" });
    load("script", { src: CALENDLY + ".js", onload: resolve, onerror: reject });
    setTimeout(reject, 6000);
  });
  return calendly;
}

const demoLink = (e) => {
  const a = e.target.closest?.(DEMO_LINK);
  // Without a real booking link (only https://calendly.com/) there is nothing to show in a popup.
  return a && new URL(a.href).pathname.length > 1 ? a : null;
};

export default function Tracking() {
  useEffect(() => {
    startAnalytics();

    const onReach = (e) => {
      if (demoLink(e)) loadCalendly().catch(() => {});
    };
    const onClick = (e) => {
      if (!e.target.closest?.(DEMO_LINK)) return;
      trackDemoClick();
      const a = demoLink(e);
      if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return; // normal link, opens in a new tab
      e.preventDefault();
      loadCalendly()
        .then(() => window.Calendly.initPopupWidget({ url: a.href }))
        .catch(() => window.location.assign(a.href)); // popup blocked: go to the booking page
    };
    const onMessage = (e) => {
      if (e.origin === "https://calendly.com" && e.data?.event === "calendly.event_scheduled") trackDemoBooked();
    };

    document.addEventListener("pointerover", onReach);
    document.addEventListener("focusin", onReach);
    document.addEventListener("click", onClick);
    window.addEventListener("message", onMessage);
    return () => {
      document.removeEventListener("pointerover", onReach);
      document.removeEventListener("focusin", onReach);
      document.removeEventListener("click", onClick);
      window.removeEventListener("message", onMessage);
    };
  }, []);

  return null;
}
