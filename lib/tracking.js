// Sends events to Google Analytics and the X pixel. The IDs live in lib/config.js.
import { X_DEMO_EVENT_ID, X_LEAD_EVENT_ID } from "./config";

function ga(name) {
  if (typeof window !== "undefined" && window.gtag) window.gtag("event", name);
}
function x(eventId) {
  if (eventId && typeof window !== "undefined" && window.twq) window.twq("event", eventId, {});
}

// Someone clicked a "Book a demo" button.
export const trackDemoClick = () => ga("book_demo_click");

// Someone actually booked a call in Calendly.
export function trackDemoBooked() {
  ga("demo_booked");
  x(X_DEMO_EVENT_ID);
}

// The Get access form was sent. X gets it only once X_LEAD_EVENT_ID is filled in.
export function trackLead() {
  ga("generate_lead");
  x(X_LEAD_EVENT_ID);
}