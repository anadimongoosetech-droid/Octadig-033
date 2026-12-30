"use client";
import { useState } from "react";
import { CONTACT_FALLBACK_EMAIL } from "../lib/config";
import { trackLead } from "../lib/tracking";

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export default function AccessForm() {
  const [status, setStatus] = useState({ kind: "", text: "" });
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [bad, setBad] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = Object.fromEntries(new FormData(form).entries());
    setBad("");
    if (d._honey) return; // bots fill the hidden field
    if (!d.name || !String(d.name).trim()) {
      setBad("name");
      setStatus({ kind: "err", text: "Please add your name." });
      return;
    }
    if (!EMAIL_RE.test(String(d.email || ""))) {
      setBad("email");
      setStatus({ kind: "err", text: "Please add a valid work email." });
      return;
    }
    setBusy(true);
    setStatus({ kind: "", text: "" });
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: d.name, email: d.email, company: d.company || "", message: d.message || "", _honey: d._honey || "" }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.ok) throw new Error(j.error || "failed");
      trackLead();
      form.reset();
      setDone(true);
      setStatus({ kind: "ok", text: "Thank you. We have your note and will reply personally." });
    } catch {
      setStatus({ kind: "err", text: `Could not send just now. Please email ${CONTACT_FALLBACK_EMAIL} directly.` });
    } finally {
      setBusy(false);
    }
  }

  return (
    <form id="ac-form" className="ac-card" noValidate onSubmit={onSubmit}>
      <label className="ac-f">
        <span>Name</span>
        <input name="name" type="text" autoComplete="name" required placeholder="Your name" className={bad === "name" ? "bad" : ""} />
      </label>
      <label className="ac-f">
        <span>Work email</span>
        <input
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="you@company.com"
          className={bad === "email" ? "bad" : ""}
        />
      </label>
      <label className="ac-f">
        <span>Company</span>
        <input name="company" type="text" autoComplete="organization" placeholder="Company name" />
      </label>
      <label className="ac-f">
        <span>Message</span>
        <textarea name="message" rows={4} placeholder="What would you like Octadig to look at?" />
      </label>
      <input
        type="text"
        name="_honey"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{ position: "absolute", left: "-9999px", opacity: 0, height: 0, width: 0 }}
      />
      <button type="submit" className="cta-blue ac-submit" id="ac-btn" disabled={busy}>
        {busy ? "Sending..." : done ? "Request sent" : "Request access"}
      </button>
      <p id="ac-msg" className={"ac-msg " + status.kind} role="status" aria-live="polite">
        {status.text}
      </p>
    </form>
  );
}
