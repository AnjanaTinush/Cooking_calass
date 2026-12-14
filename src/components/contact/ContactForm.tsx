"use client";

import type { FormEvent } from "react";

export function ContactForm({ emailAddress }: { emailAddress: string }) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const details = new FormData(event.currentTarget);
    const name = String(details.get("name") ?? "").trim();
    const email = String(details.get("email") ?? "").trim();
    const message = String(details.get("message") ?? "").trim();

    if (!name || !email || !message) return;

    const subject = encodeURIComponent("Negombo Cooking Class inquiry");
    const body = encodeURIComponent(
      `Name: ${name}\r\nEmail: ${email}\r\n\r\n${message.replace(/\r?\n/g, "\r\n")}`,
    );
    window.location.href = `mailto:${emailAddress}?subject=${subject}&body=${body}`;
  }

  return (
    <form
      action={`mailto:${emailAddress}`}
      className="mt-6 space-y-5 rounded-3xl border border-brand/10 bg-white p-6 shadow-[0_12px_40px_rgba(36,49,39,0.08)] sm:p-8"
      encType="text/plain"
      method="post"
      onSubmit={handleSubmit}
    >
      <div>
        <label className="mb-2 block text-sm font-semibold text-foreground" htmlFor="contact-name">
          Name
        </label>
        <input
          autoComplete="name"
          className="w-full rounded-full border border-dashed border-brand/30 bg-[#f4efe4] px-5 py-3 text-sm text-foreground focus:border-brand focus:outline-none"
          id="contact-name"
          name="name"
          placeholder="e.g. Anjana Tinush"
          required
          type="text"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-semibold text-foreground" htmlFor="contact-email">
          Email
        </label>
        <input
          autoComplete="email"
          className="w-full rounded-full border border-dashed border-brand/30 bg-[#f4efe4] px-5 py-3 text-sm text-foreground focus:border-brand focus:outline-none"
          id="contact-email"
          name="email"
          placeholder="you@example.com"
          required
          type="email"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-semibold text-foreground" htmlFor="contact-message">
          Message
        </label>
        <textarea
          className="w-full rounded-2xl border border-dashed border-brand/30 bg-[#f4efe4] px-5 py-3.5 text-sm text-foreground focus:border-brand focus:outline-none"
          id="contact-message"
          name="message"
          placeholder="Tell us how we can help..."
          required
          rows={4}
        />
      </div>

      <button
        className="rounded-full bg-accent px-8 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#b56a36]"
        type="submit"
      >
        Open Email Draft
      </button>
    </form>
  );
}
