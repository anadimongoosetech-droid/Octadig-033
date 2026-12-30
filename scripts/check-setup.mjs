// Run:  npm run check
// Tells you in plain words what is set up and what is missing (mail, booking link, site address).
import { readFileSync, existsSync } from "node:fs";

for (const f of [".env.local", ".env"]) {
  if (!existsSync(f)) continue;
  for (const line of readFileSync(f, "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
    if (m && !(m[1] in process.env)) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
}
const e = process.env;
const ok = (t) => console.log("  OK       " + t);
const miss = (t) => console.log("  MISSING  " + t);
const note = (t) => console.log("  NOTE     " + t);

console.log("\nMail (Get access form)");
const smtp = ["SMTP_HOST", "SMTP_USER", "SMTP_PASS", "CONTACT_TO"].filter((k) => !e[k]);
smtp.length ? miss("set " + smtp.join(", ") + " (the form shows the fallback email until then)") : ok("SMTP and CONTACT_TO are set");

console.log("\nBooking and contact");
e.NEXT_PUBLIC_CALENDLY_URL && !/calendly\.com\/?$/.test(e.NEXT_PUBLIC_CALENDLY_URL) ? ok("Calendly: " + e.NEXT_PUBLIC_CALENDLY_URL) : miss("NEXT_PUBLIC_CALENDLY_URL (the Book a demo buttons need the real link)");
e.NEXT_PUBLIC_CONTACT_EMAIL ? ok("Fallback email: " + e.NEXT_PUBLIC_CONTACT_EMAIL) : note("NEXT_PUBLIC_CONTACT_EMAIL not set, the default in lib/config.js is used");
e.NEXT_PUBLIC_SITE_URL ? ok("Site address: " + e.NEXT_PUBLIC_SITE_URL) : miss("NEXT_PUBLIC_SITE_URL (link previews need the live address)");

console.log("\nRemember: values are read at build time for the page, so run `npm run build` again after changing .env.local.\n");
