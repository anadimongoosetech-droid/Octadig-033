// Set NEXT_PUBLIC_CALENDLY_URL in .env.local to your real booking link.
export const CALENDLY_URL = process.env.NEXT_PUBLIC_CALENDLY_URL || "https://calendly.com/";
export const CONTACT_FALLBACK_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "coffee@coachfortomorrow.com";
// Social profiles shown in the footer. An icon appears only when its address is set (https only).
// Social profiles shown in the footer. The addresses below are the defaults; set the NEXT_PUBLIC_*_URL variable to override one.
const https = (v) => (typeof v === "string" && /^https:\/\//i.test(v.trim()) ? v.trim() : "");
export const SOCIAL_LINKS = [
  { id: "x", label: "Octadig on X", url: https(process.env.NEXT_PUBLIC_X_URL || "https://x.com/octadigofficial") },
  { id: "linkedin", label: "Octadig on LinkedIn", url: https(process.env.NEXT_PUBLIC_LINKEDIN_URL || "https://www.linkedin.com/company/octadig") },
  { id: "instagram", label: "Octadig on Instagram", url: https(process.env.NEXT_PUBLIC_INSTAGRAM_URL || "https://www.instagram.com/octadigofficial") },
].filter((s) => s.url);
