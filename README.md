# Octadig website (Next.js)

Marketing site for Octadig, converted from the static build to Next.js (App Router, React 19) with a Node API route for the contact form.

## Run it

For the backend setup (Strapi, email, booking), read **BACKEND-GUIDE.md**.

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```

Needs Node 20.9 or newer.

## Structure

```
app/
  layout.jsx            fonts, metadata
  page.jsx              page = the sections below, in order
  globals.css           all site styles
  api/contact/route.js  POST /api/contact (Node runtime, nodemailer)
components/
  Header, RegulationsHero, HeroMain, TrustedBy   hero area
  Workflow, LiveDemo, Investigations, Visibility  main sections
  safety-guide/page.jsx                           the separate /safety-guide page
  Regulations                                     the Regulations view (#regulations)
  Access + AccessForm                             "Get access" section and its form
  Footer
  Behaviors.jsx         starts the animations and scaling (client component)
lib/
  legacy-behaviors.js   the scroll demos, workflow animation, hero scaling
  config.js             Calendly URL and fallback email
  safety-guide-data.js  all Safety guide content: brief, timeline, countries, documents and links
public/assets, public/fonts
```

## Contact form

The form posts to `/api/contact`, which validates the input, drops honeypot hits, limits each IP to 5 requests per 10 minutes and emails `CONTACT_TO` over SMTP. Replies go straight to the sender (`Reply-To`).

Set `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `CONTACT_TO` (and optionally `CONTACT_FROM`). Without them the route answers 503 and the form shows the fallback email address. The rate limit is in memory, per server instance; behind several instances use your host's rate limiting.

## Calendly

Set `NEXT_PUBLIC_CALENDLY_URL`. Every "Book a demo" button uses it.

## Deploy

- **Vercel / any Node host:** push the repo, set the env vars above, deploy. The page is static; only `/api/contact` runs on the server.
- **Docker / VPS:** `npm run build && npm start` behind Nginx, with the env vars set.
- A pure static host (GitHub Pages, S3) will not run the API route. Use the earlier static build there with FormSubmit instead.

## Notes

- The animations are imperative scripts kept from the static build. `reactStrictMode` is off in `next.config.mjs` so they attach once in development.
- Page sections are server components, so the markup is in the HTML before any JavaScript runs.

## Editing the Safety guide

All text and links live in `lib/safety-guide-data.js`. Add a document by adding an object to an organisation's `docs` list (`title`, `kind`, `year`, `desc`, `page`, optional `pdf`). Only link to the publisher's own website, and re-check links when you update the page. The last full check was December 2026.

### Organisation logos

Official logos are trademarks of each organisation, so they are not bundled. To show one, save the file from the organisation's own press or brand page into `public/logos/` and add `logo: "/logos/nsa.svg"` to that organisation in `lib/safety-guide-data.js`. Country flags (from the MIT-licensed flag-icons set) are already in `public/flags/`.

## News ticker (Strapi)

See **BACKEND-GUIDE.md** for the short setup (Strapi, email, booking link, deploy). Run `npm run check` to see what is connected.
