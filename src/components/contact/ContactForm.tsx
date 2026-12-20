"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { sendContactMessage } from "@/lib/emailjs";
import { businessInfo } from "@/data/business";

export function ContactForm() {
  const [isSending, setIsSending] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  function readContactDetails(form: HTMLFormElement) {
    const details = new FormData(form);
    return {
      name: String(details.get("name") ?? "").trim(),
      email: String(details.get("email") ?? "").trim(),
      whatsappNumber: String(details.get("whatsapp") ?? "").trim(),
      message: String(details.get("message") ?? "").trim(),
    };
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const details = readContactDetails(form);

    setStatusMessage("");
    setErrorMessage("");

    if (!details.name || !details.email || !details.whatsappNumber || !details.message) {
      setErrorMessage("Please complete your name, email, WhatsApp number, and message.");
      return;
    }

    if (!window.confirm("Send this contact message now?")) return;

    setIsSending(true);
    try {
      await sendContactMessage(details);
      setStatusMessage("Your message has been sent. We will get back to you soon.");
      form.reset();
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "We could not send your message.",
      );
    } finally {
      setIsSending(false);
    }
  }

  function handleWhatsApp(event: React.MouseEvent<HTMLButtonElement>) {
    const form = event.currentTarget.form;
    if (!form) return;

    const details = readContactDetails(form);
    setStatusMessage("");
    setErrorMessage("");

    if (!details.name || !details.whatsappNumber || !details.message) {
      setErrorMessage("Please complete your name, WhatsApp number, and message first.");
      return;
    }

    if (!window.confirm("Continue to WhatsApp with this message?")) return;

    const whatsappMessage = [
      "Hello Negombo Cooking Class,",
      "",
      `Name: ${details.name}`,
      `Email: ${details.email || "Not provided"}`,
      `WhatsApp: ${details.whatsappNumber}`,
      "",
      details.message,
    ].join("\n");

    const whatsappUrl = `https://wa.me/${businessInfo.whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }

  return (
    <form
      className="mt-6 space-y-5 rounded-3xl border border-brand/10 bg-white p-6 shadow-[0_12px_40px_rgba(36,49,39,0.08)] sm:p-8"
      onSubmit={handleSubmit}
    >
      <div>
        <label className="mb-2 block text-sm font-semibold text-foreground" htmlFor="contact-name">
          Name
        </label>
        <input
          autoComplete="name"
          className="motion-field w-full rounded-full border border-dashed border-brand/30 bg-[#f4efe4] px-5 py-3 text-sm text-foreground focus:border-brand focus:outline-none"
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
          className="motion-field w-full rounded-full border border-dashed border-brand/30 bg-[#f4efe4] px-5 py-3 text-sm text-foreground focus:border-brand focus:outline-none"
          id="contact-email"
          name="email"
          placeholder="you@example.com"
          type="email"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-semibold text-foreground" htmlFor="contact-whatsapp">
          WhatsApp number
        </label>
        <input
          autoComplete="tel"
          className="motion-field w-full rounded-full border border-dashed border-brand/30 bg-[#f4efe4] px-5 py-3 text-sm text-foreground focus:border-brand focus:outline-none"
          id="contact-whatsapp"
          name="whatsapp"
          placeholder="+94 77 123 4567"
          type="tel"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-semibold text-foreground" htmlFor="contact-message">
          Message
        </label>
        <textarea
          className="motion-field w-full rounded-2xl border border-dashed border-brand/30 bg-[#f4efe4] px-5 py-3.5 text-sm text-foreground focus:border-brand focus:outline-none"
          id="contact-message"
          name="message"
          placeholder="Tell us how we can help..."
          rows={4}
        />
      </div>

      {statusMessage && (
        <p aria-live="polite" className="motion-entrance text-sm font-medium text-brand" role="status">
          {statusMessage}
        </p>
      )}
      {errorMessage && (
        <p aria-live="assertive" className="motion-entrance text-sm font-medium text-red-700" role="alert">
          {errorMessage}
        </p>
      )}

      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <Button className="w-full gap-2 sm:w-auto" disabled={isSending} type="submit">
          {isSending && <span aria-hidden="true" className="size-4 rounded-full border-2 border-white/40 border-t-white motion-safe:animate-spin" />}
          {isSending ? "Sending message..." : "Send Message"}
        </Button>
        <Button
          className="w-full border-transparent bg-[#087f3d] text-white hover:bg-[#076632] sm:w-auto"
          disabled={isSending}
          onClick={handleWhatsApp}
          type="button"
        >
          Message on WhatsApp
        </Button>
      </div>
    </form>
  );
}
