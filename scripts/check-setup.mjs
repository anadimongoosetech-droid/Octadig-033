// Run:  npm run check
// Tells you in plain words what is set up and what is missing (mail, Strapi news, site address).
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

console.log("\nNews bar (Strapi)");
if (!e.STRAPI_URL) {
  note("STRAPI_URL is empty, so the site shows the labelled Sample headlines");
} else {
  const url = e.STRAPI_URL.replace(/\/$/, "") + "/api/news-items?pagination[pageSize]=3&sort=publishedOn:desc&filters[visible][$eq]=true";
  try {
    const res = await fetch(url, { headers: e.STRAPI_API_TOKEN ? { Authorization: "Bearer " + e.STRAPI_API_TOKEN } : {}, signal: AbortSignal.timeout(6000) });
    if (res.status === 401 || res.status === 403) miss(`Strapi answered ${res.status}: check STRAPI_API_TOKEN, and that the token (or Public role) may "find" News item`);
    else if (res.status === 404) miss("Strapi answered 404: the News item content type is not created yet (copy strapi/src/api/news-item into your Strapi project and restart it)");
    else if (!res.ok) miss("Strapi answered " + res.status);
    else {
      const n = ((await res.json()).data || []).length;
      n ? ok(`Strapi connected, ${n}+ published headline(s) found`) : note("Strapi connected, but no published headline with Visible on yet (sample headlines are shown)");
    }
  } catch (err) {
    miss("Could not reach " + e.STRAPI_URL + " (" + err.message + ")");
  }
  e.REVALIDATE_SECRET ? ok("REVALIDATE_SECRET set: Strapi webhook can refresh the bar instantly") : note("REVALIDATE_SECRET not set: the bar refreshes every 5 minutes (optional)");
}
console.log("\nRemember: values are read at build time for the page, so run `npm run build` again after changing .env.local.\n");
