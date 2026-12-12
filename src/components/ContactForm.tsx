"use client";

import { useState } from "react";
import { LINKS } from "@/data/site";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [tried, setTried] = useState(false);
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [sentTo, setSentTo] = useState("");

  const nameErr = tried && !name.trim();
  const emailErr = tried && !EMAIL_RE.test(email.trim());
  const msgErr = tried && !message.trim();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setTried(true);
    if (!name.trim() || !EMAIL_RE.test(email.trim()) || !message.trim()) {
      const first = !name.trim() ? "cf-name" : !EMAIL_RE.test(email.trim()) ? "cf-email" : "cf-msg";
      document.getElementById(first)?.focus();
      return;
    }
    setState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), email: email.trim(), message: message.trim() }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setSentTo(email.trim());
      setState("sent");
    } catch {
      setState("error");
    }
  }

  if (state === "sent") {
    return (
      <div role="status" style={{ minHeight: 360, border: "1.5px solid #3a3a3e", borderRadius: 20, padding: 32, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#7bd88f" strokeWidth="2" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="M7.5 12.5l3 3 6-6.5" /></svg>
        <p style={{ margin: 0, font: "800 26px var(--display)" }}>Message sent.</p>
        <p style={{ margin: 0, font: "400 16px/1.55 var(--body)", color: "#c9c9c4" }}>
          Thanks, {name.trim().split(" ")[0]}. I&apos;ll reply to {sentTo} soon.
        </p>
        <button
          type="button"
          className="btn btn-ghost-light btn-sm"
          style={{ alignSelf: "flex-start", marginTop: 8 }}
          onClick={() => { setName(""); setEmail(""); setMessage(""); setTried(false); setState("idle"); }}
        >
          Send another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 18 }}>
        <div style={{ flex: "1 1 180px", display: "flex", flexDirection: "column", gap: 8 }}>
          <label htmlFor="cf-name" className="flabel">Name</label>
          <input id="cf-name" className={`field${nameErr ? " err" : ""}`} type="text" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Ada Obi" aria-invalid={nameErr} aria-describedby={nameErr ? "cf-name-e" : undefined} />
          {nameErr && <span id="cf-name-e" className="ferr">Add your name.</span>}
        </div>
        <div style={{ flex: "1 1 220px", display: "flex", flexDirection: "column", gap: 8 }}>
          <label htmlFor="cf-email" className="flabel">Email</label>
          <input id="cf-email" className={`field${emailErr ? " err" : ""}`} type="email" autoComplete="email" inputMode="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" aria-invalid={emailErr} aria-describedby={emailErr ? "cf-email-e" : undefined} />
          {emailErr && <span id="cf-email-e" className="ferr">Enter a valid email, like name@company.com.</span>}
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <label htmlFor="cf-msg" className="flabel">Message</label>
        <textarea id="cf-msg" className={`field${msgErr ? " err" : ""}`} rows={5} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Role, team and timeline, or just say hi." style={{ resize: "vertical" }} aria-invalid={msgErr} aria-describedby={msgErr ? "cf-msg-e" : undefined} />
        {msgErr && <span id="cf-msg-e" className="ferr">Write a short message.</span>}
      </div>
      {state === "error" && (
        <p role="alert" className="ferr" style={{ margin: 0, fontSize: 15 }}>
          That didn&apos;t send. Your message is still here; try again, or email me at <a href={`mailto:${LINKS.email}`}>{LINKS.email}</a>.
        </p>
      )}
      <button type="submit" className="btn btn-light" style={{ alignSelf: "flex-start" }} disabled={state === "sending"}>
        {state === "sending" ? "Sending…" : "Send message"}
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
      </button>
    </form>
  );
}
