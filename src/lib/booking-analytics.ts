"use client";

import { sendGAEvent, sendGTMEvent } from "@next/third-parties/google";
import { PRICE_PER_GUEST, type SessionId } from "@/data/timetable";

export function trackBookingEvent(method: "email" | "whatsapp", guests: number, session: SessionId) {
  const event = method === "email" ? "booking_success" : "booking_whatsapp_click";
  const parameters = {
    currency: "USD",
    value: guests * PRICE_PER_GUEST,
    guest_count: guests,
    class_session: session,
    booking_method: method,
  };

  if (process.env.NEXT_PUBLIC_GTM_ID) {
    sendGTMEvent({ event, ...parameters });
  } else if (process.env.NEXT_PUBLIC_GA_ID) {
    sendGAEvent("event", method === "email" ? "generate_lead" : event, parameters);
  }
}
