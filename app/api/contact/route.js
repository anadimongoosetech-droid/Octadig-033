import nodemailer from 'nodemailer';

export const runtime = 'nodejs';

// Very small in-memory limiter: 5 requests per IP per 10 minutes.
// (Per server instance. Use Redis or your host's rate limiting if you run several.)
const hits = new Map();
function limited(ip) {
  const now = Date.now(), win = 10 * 60 * 1000;
  const list = (hits.get(ip) || []).filter((t) => now - t < win);
  list.push(now); hits.set(ip, list);
  return list.length > 5;
}

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const clean = (v, max) => String(v ?? '').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').trim().slice(0, max);
const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export async function POST(req) {
  let body;
  try { body = await req.json(); } catch { return Response.json({ ok: false, error: 'Bad request' }, { status: 400 }); }

  if (body._honey) return Response.json({ ok: true }); // pretend success to bots

  const ip = (req.headers.get('x-forwarded-for') || 'local').split(',')[0].trim();
  if (limited(ip)) return Response.json({ ok: false, error: 'Too many requests' }, { status: 429 });

  const name = clean(body.name, 120), email = clean(body.email, 200), company = clean(body.company, 160), message = clean(body.message, 4000);
  if (!name) return Response.json({ ok: false, error: 'Name is required' }, { status: 400 });
  if (!EMAIL_RE.test(email)) return Response.json({ ok: false, error: 'Valid email is required' }, { status: 400 });

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO, CONTACT_FROM } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !CONTACT_TO) {
    console.error('[contact] SMTP is not configured. Set SMTP_HOST, SMTP_USER, SMTP_PASS and CONTACT_TO.');
    return Response.json({ ok: false, error: 'Mail is not configured' }, { status: 503 });
  }

  const port = Number(SMTP_PORT || 587);
  const transport = nodemailer.createTransport({ host: SMTP_HOST, port, secure: port === 465, auth: { user: SMTP_USER, pass: SMTP_PASS } });
  try {
    await transport.sendMail({
      from: CONTACT_FROM || SMTP_USER,
      to: CONTACT_TO,
      replyTo: `${name.replace(/[<>"\r\n]/g, '')} <${email}>`,
      subject: `Octadig: access request from ${name.replace(/[\r\n]/g, ' ')}`,
      text: `Name: ${name}\nEmail: ${email}\nCompany: ${company || '-'}\n\n${message || '(no message)'}`,
      html: `<table cellpadding="6"><tr><td><b>Name</b></td><td>${esc(name)}</td></tr><tr><td><b>Email</b></td><td>${esc(email)}</td></tr><tr><td><b>Company</b></td><td>${esc(company || '-')}</td></tr><tr><td><b>Message</b></td><td>${esc(message || '(no message)').replace(/\n/g, '<br>')}</td></tr></table>`,
    });
    return Response.json({ ok: true });
  } catch (err) {
    console.error('[contact] send failed:', err && err.message);
    return Response.json({ ok: false, error: 'Could not send' }, { status: 502 });
  }
}
