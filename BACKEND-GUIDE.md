# Backend guide: connect email, booking and social links in about 10 minutes

Everything here is optional. The site runs without any of it.

## 0. Run the site

```bash
npm install
cp .env.example .env.local     # fill in as below
npm run check                  # says what is OK / MISSING
npm run build && npm start     # http://localhost:3000
```

Node 20.9 or newer. After changing `.env.local`, build again (`npm run build`).

## 1. Emails from the Get access form

Set `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `CONTACT_TO` (and `CONTACT_FROM`). Works with Google Workspace, Zoho, SendGrid, Resend SMTP, SES. The form posts to `/api/contact` (validation, spam trap, 5 requests per IP per 10 minutes). Replies go straight to the sender.

## 2. Booking link and addresses

- `NEXT_PUBLIC_CALENDLY_URL`: used by every "Book a demo" button.
- `NEXT_PUBLIC_CONTACT_EMAIL`: shown if the form cannot send.
- `NEXT_PUBLIC_SITE_URL`: the live address, so link previews show the image.

- `NEXT_PUBLIC_X_URL`, `NEXT_PUBLIC_LINKEDIN_URL`, `NEXT_PUBLIC_INSTAGRAM_URL`: footer social icons. Defaults are the Octadig profiles; set one only to override it (https addresses only).

## 3. Deploy

- **Vercel / any Node host:** set the variables above, deploy. Only `/api/contact` runs on the server.
- **VPS / Docker:** `npm run build && npm start` behind Nginx.
- Not for static-only hosts (the form needs the API route).

## Do not rename
`/api/contact` and the env variable names.
