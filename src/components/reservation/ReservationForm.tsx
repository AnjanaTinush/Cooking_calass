"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Field, Input, Textarea } from "@/components/ui/FormFields";

export function ReservationForm() {
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(
      "This starter form is not connected to a booking service yet. Your request was not sent.",
    );
  }

  return (
    <form
      className="space-y-5 rounded-3xl border border-brand/10 bg-white p-6 shadow-sm sm:p-8"
      onSubmit={handleSubmit}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Your name">
          <Input autoComplete="name" id="name" name="name" required />
        </Field>
        <Field id="email" label="Email address">
          <Input
            autoComplete="email"
            id="email"
            name="email"
            required
            type="email"
          />
        </Field>
        <Field id="class" label="Class you’re interested in">
          <Input id="class" name="class" required />
        </Field>
        <Field id="preferred-date" label="Preferred date">
          <Input id="preferred-date" name="preferred-date" type="date" />
        </Field>
        <div className="sm:col-span-2">
          <Field id="message" label="Anything else we should know?">
            <Textarea id="message" name="message" rows={4} />
          </Field>
        </div>
      </div>
      <Button type="submit">Send reservation request</Button>
      {message && (
        <p aria-live="polite" className="text-sm text-accent" role="status">
          {message}
        </p>
      )}
    </form>
  );
}
