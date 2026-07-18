"use client";

import { useState } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");

    const formData = new FormData(e.currentTarget);
    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message"),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Failed");
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return <p style={{ color: "var(--color-teal)" }}>Message sent — I&apos;ll get back to you soon.</p>;
  }

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: "500px" }}>
      <div style={{ marginBottom: "1.25rem" }}>
        <label className="contact-label" htmlFor="name">Name</label>
        <input id="name" name="name" placeholder="Your name" required className="contact-input" />
      </div>

      <div style={{ marginBottom: "1.25rem" }}>
        <label className="contact-label" htmlFor="email">Email</label>
        <input id="email" name="email" type="email" placeholder="you@example.com" required className="contact-input" />
      </div>

      <div style={{ marginBottom: "1.5rem" }}>
        <label className="contact-label" htmlFor="message">Message</label>
        <textarea id="message" name="message" placeholder="What's on your mind?" required rows={5} className="contact-input" />
      </div>

      <div className={`border-beam ${status === "sending" ? "sending" : ""}`}>
        <button
          type="submit"
          disabled={status === "sending"}
          className="border-beam-inner"
          style={{
            padding: "0.9rem 1.75rem",
            border: "none",
            color: "var(--color-bone)",
            fontWeight: 600,
            cursor: status === "sending" ? "default" : "pointer",
          }}
        >
          {status === "sending" ? "Sending..." : "Send message"}
        </button>
      </div>

      {status === "error" && (
        <p style={{ color: "var(--color-coral)", marginTop: "1rem" }}>
          Something went wrong — try again in a moment.
        </p>
      )}
    </form>
  );
}