"use client";

import { useState } from "react";

export function ContactForm() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email.trim() || !name.trim() || !message.trim()) return;
    setSubmitted(true);
    setEmail("");
    setName("");
    setMessage("");
  }

  return (
    <div className="mt-6 rounded-3xl border border-brand/10 bg-white p-6 shadow-[0_12px_40px_rgba(36,49,39,0.08)] sm:p-8">
      {submitted ? (
        <div className="rounded-2xl border border-dashed border-brand/30 bg-[#f4efe4] p-6 text-center">
          <p className="text-base font-semibold text-brand">
            Thank you for reaching out!
          </p>
          <p className="mt-2 text-sm text-muted">
            We&apos;ve received your message and will get back to you shortly.
          </p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="mt-5 rounded-full bg-brand px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#294231]"
          >
            Send Another Message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label
              htmlFor="contact-email"
              className="mb-2 block text-sm font-semibold text-foreground"
            >
              Email
            </label>
            <input
              id="contact-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              className="w-full rounded-full border border-dashed border-brand/30 bg-[#f4efe4] px-5 py-3 text-sm text-foreground placeholder:text-muted/70 focus:border-brand focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="contact-name"
              className="mb-2 block text-sm font-semibold text-foreground"
            >
              Name
            </label>
            <input
              id="contact-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Name"
              className="w-full rounded-full border border-dashed border-brand/30 bg-[#f4efe4] px-5 py-3 text-sm text-foreground placeholder:text-muted/70 focus:border-brand focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="mb-2 block text-sm font-semibold text-foreground"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Message"
              className="w-full resize-none rounded-2xl border border-dashed border-brand/30 bg-[#f4efe4] px-5 py-3.5 text-sm text-foreground placeholder:text-muted/70 focus:border-brand focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="rounded-full bg-accent px-8 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#b56a36]"
          >
            Submit Button
          </button>
        </form>
      )}
    </div>
  );
}
