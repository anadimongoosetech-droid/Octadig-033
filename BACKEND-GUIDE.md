# Backend guide: connect Strapi, email and booking in about 15 minutes

Everything here is optional. Without it the site still runs and shows sample headlines.

## 0. Run the site

```bash
npm install
cp .env.example .env.local     # fill in as below
npm run check                  # says what is OK / MISSING
npm run build && npm start     # http://localhost:3000
```

Node 20.9 or newer. After changing `.env.local`, build again (`npm run build`).

## 1. News bar from Strapi (v5)

1. Copy the folder `strapi/src/api/news-item` into your Strapi project at `src/api/news-item`. Restart Strapi. A "News item" collection appears (fields: title, url, source, publishedOn, visible).
2. Strapi > Settings > API Tokens > Create: type **Read-only** (or Custom with News item > find). Copy the token.
3. In `.env.local`:
   ```
   STRAPI_URL=https://your-strapi-host
   STRAPI_API_TOKEN=the-token
   ```
4. Add headlines in Strapi and click **Publish**. They show on the site within 5 minutes.
5. `npm run check` should print `OK  Strapi connected`.

No token? Strapi > Settings > Users & Permissions > Roles > Public > News item > tick **find**, and leave `STRAPI_API_TOKEN` empty.

### Instant refresh (optional)
Set `REVALIDATE_SECRET=any-long-random-text`. In Strapi > Settings > Webhooks > Create:
- URL: `https://your-site/api/revalidate`
- Header: `x-revalidate-secret` = the same text
- Events: Entry publish, unpublish, update, delete

Now a published headline appears on the site straight away.

### What the site expects
`GET {STRAPI_URL}/api/news-items?sort=publishedOn:desc&filters[visible][$eq]=true&pagination[pageSize]=12`. A link is shown only if `url` starts with http or https. If Strapi is down, the site keeps working with sample headlines.

## 2. Emails from the Get access form

Set `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `CONTACT_TO` (and `CONTACT_FROM`). Works with Google Workspace, Zoho, SendGrid, Resend SMTP, SES. The form posts to `/api/contact` (validation, spam trap, 5 requests per IP per 10 minutes). Replies go straight to the sender.

## 3. Booking link and addresses

- `NEXT_PUBLIC_CALENDLY_URL`: used by every "Book a demo" button.
- `NEXT_PUBLIC_CONTACT_EMAIL`: shown if the form cannot send.
- `NEXT_PUBLIC_SITE_URL`: the live address, so link previews show the image.

## 4. Deploy

- **Vercel / any Node host:** set the variables above, deploy. Only `/api/contact` and `/api/revalidate` run on the server.
- **VPS / Docker:** `npm run build && npm start` behind Nginx.
- Not for static-only hosts (the form needs the API route).

## Do not rename
`/api/contact`, `/api/revalidate`, the env variable names, and the Strapi content type `news-item`.
